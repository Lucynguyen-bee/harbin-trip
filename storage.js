import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getFirestore, connectFirestoreEmulator, collection, doc, setDoc, deleteDoc, onSnapshot, runTransaction, writeBatch } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const tripStorage = (() => {
  let firestore;
  const images = new Map();
  const imageListeners = new Set();
  const imagePattern = /^data:image\/(jpeg|png|webp|gif);base64,[A-Za-z0-9+/=]+$/;

  async function initialize() {
    let config;
    try {
      const response = await fetch("/__/firebase/init.json");
      if (response.ok) config = await response.json();
    } catch (error) { config = null; }
    if (!config?.apiKey || !config?.projectId) config = window.CLOUDPREP_FIREBASE_CONFIG;
    if (!config?.apiKey || !config?.projectId || config.apiKey.startsWith("REPLACE_")) throw new Error("Firebase configuration unavailable");
    firestore = getFirestore(initializeApp(config));
    if (['localhost', '127.0.0.1'].includes(location.hostname) && new URLSearchParams(location.search).get('emulator') === '1') {
      connectFirestoreEmulator(firestore, '127.0.0.1', 8080);
    }
  }

  function root() { return "trips/shared"; }
  function document(path) { return doc(firestore, `${root()}/${path}`); }
  function snapshot(value) { return { exists: value.exists(), data: () => value.data(), metadata: value.metadata }; }
  function listen(reference, callback, error) {
    return onSnapshot(reference, { includeMetadataChanges: true }, value => {
      if (value.docs) callback({ docs: value.docs.map(item => ({ id: item.id, ...snapshot(item) })), metadata: value.metadata });
      else callback(snapshot(value));
    }, error);
  }

  function blobAsDataURL(image) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(image);
    });
  }

  async function imageData(image) {
    let data = await blobAsDataURL(image);
    if (imagePattern.test(data) && data.length <= 800000) return data;
    const bitmap = await createImageBitmap(image);
    try {
      for (const size of [1200, 900, 650, 450]) {
        const scale = Math.min(1, size / Math.max(bitmap.width, bitmap.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(bitmap.width * scale));
        canvas.height = Math.max(1, Math.round(bitmap.height * scale));
        canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
        data = canvas.toDataURL("image/jpeg", 0.7);
        if (data.length <= 800000) return data;
      }
    } finally { bitmap.close(); }
    throw new Error("Ảnh quá lớn để lưu");
  }

  function open(onError) {
    let imagesReady = false;
    const unsubscribe = listen(collection(firestore, `${root()}/images`), result => {
      images.clear();
      result.docs.forEach(item => {
        const data = item.data()?.data;
        if (typeof data === "string" && data.length <= 800000 && imagePattern.test(data)) images.set(item.id, data);
      });
      if (!result.metadata.fromCache) imagesReady = true;
      imageListeners.forEach(callback => callback(imagesReady));
    }, onError);
    return {
      db: {
        doc(path) {
          const reference = document(path);
          return {
            set(value) { return setDoc(reference, value, { merge: true }); },
            delete() { return deleteDoc(reference); },
            onSnapshot(callback, error) { return listen(reference, callback, error); }
          };
        },
        collection(name) { return { onSnapshot(callback, error) { return listen(collection(firestore, `${root()}/${name}`), callback, error); } }; }
      },
      assets: {
        async saveOutfit(image, outfitId, outfit) {
          const id = crypto.randomUUID();
          const data = await imageData(image);
          const batch = writeBatch(firestore);
          batch.set(document(`images/${id}`), { data });
          batch.set(document(`outfits/${outfitId}`), { ...outfit, asset: id });
          await batch.commit();
        },
        async deleteOutfit(outfitId, imageId) {
          const batch = writeBatch(firestore);
          batch.delete(document(`outfits/${outfitId}`));
          if (imageId) batch.delete(document(`images/${imageId}`));
          await batch.commit();
        }
      },
      imageUrl(id) { return images.get(id) || ""; },
      onImages(callback) { imageListeners.add(callback); return () => imageListeners.delete(callback); },
      close() { unsubscribe(); imageListeners.clear(); images.clear(); }
    };
  }

  async function importLocal() {
    const database = await new Promise((resolve, reject) => {
      const request = indexedDB.open("harbin-trip", 1);
      request.onupgradeneeded = () => {
        if (!request.result.objectStoreNames.contains("documents")) request.result.createObjectStore("documents");
        if (!request.result.objectStoreNames.contains("images")) request.result.createObjectStore("images");
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    const read = name => new Promise((resolve, reject) => {
      const transaction = database.transaction(name, "readonly");
      const store = transaction.objectStore(name);
      const keys = store.getAllKeys(), values = store.getAll();
      transaction.oncomplete = () => resolve(new Map(keys.result.map((key, index) => [key, values.result[index]])));
      transaction.onerror = () => reject(transaction.error);
    });
    try {
      const [documents, localImages] = await Promise.all([read("documents"), read("images")]);
      let imported = 0, skipped = 0;
      for (const [path, value] of documents) {
        if (!/^(notes|outfits|exps|checks|items|settings)\/[^/]+$/.test(path)) continue;
        const reference = document(path);
        let picture, importedValue = value;
        if (path.startsWith("outfits/") && value.asset) {
          const image = localImages.get(value.asset);
          if (!image) { skipped++; continue; }
          const newImageId = crypto.randomUUID();
          picture = { reference: document(`images/${newImageId}`), data: await imageData(image) };
          importedValue = { ...value, asset: newImageId };
        }
        const created = await runTransaction(firestore, async transaction => {
          const existing = await transaction.get(reference);
          if (existing.exists()) return false;
          if (picture) transaction.set(picture.reference, { data: picture.data });
          transaction.set(reference, importedValue);
          return true;
        });
        if (created) imported++; else skipped++;
      }
      return { imported, skipped };
    } finally { database.close(); }
  }

  return { initialize, open, importLocal };
})();

window.tripStorage = tripStorage;
