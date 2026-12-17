# Cáp Nhĩ Tân mùa băng

Trang lịch trình chuyến đi Hà Nội → Thành Đô → Cáp Nhĩ Tân → Yabuli → Làng Tuyết → Volga Manor, 6 ngày 5 đêm (tour Vietravel NNHAN3803).

Gồm: lịch trình từng ngày có ảnh và giới thiệu địa điểm, bản đồ thật (OpenStreetMap), gợi ý quay vlog, góc phối đồ, checklist hành lý và quay vlog, sổ chi tiêu, cẩm nang.

## Chạy trang

Trang dùng HTML, CSS và JavaScript thuần, không cần bước build. Chạy từ thư mục dự án:

```sh
python -m http.server 8000
```

Mở `http://localhost:8000`. Bản đồ đọc `maptiles/` bằng `fetch`, nên không mở trang trực tiếp bằng `file://`. Leaflet và font tải từ CDN và cần kết nối mạng.

Ngày khởi hành, outfit (kể cả ảnh), checklist, chi phí, điểm đã đến và cảm nghĩ lưu trong Cloud Firestore và đồng bộ giữa mọi thiết bị. Không cần tài khoản. Ảnh được thu nhỏ và lưu trong Firestore (tối đa 800.000 ký tự dữ liệu ảnh mỗi ảnh); việc đọc/ghi và lưu ảnh có thể phát sinh chi phí Firebase. Khi không kết nối được Firestore, trang ở chế độ chỉ xem.

**Dữ liệu hoàn toàn công khai:** bất kỳ ai cũng có thể đọc, sửa hoặc xoá dữ liệu chung trực tiếp qua Firestore, kể cả ngoài website, và có thể tạo chi phí hoặc làm mất dữ liệu. Không lưu thông tin riêng tư, hộ chiếu hoặc dữ liệu nhạy cảm. Thiết lập ngân sách/cảnh báo và cân nhắc bảo vệ bổ sung nếu xuất bản công khai.

Dữ liệu IndexedDB từ bản cũ vẫn ở trình duyệt cũ. Trên thiết bị đó, sau khi kết nối Firestore, bấm **Nhập dữ liệu cũ** và xác nhận. Mục đã tồn tại trên Firestore sẽ được bỏ qua, không ghi đè; ảnh cục bộ được nhập cùng outfit. Chỉ cần nhập một lần cho mỗi trình duyệt cũ; dữ liệu cục bộ không bị xoá.

## Triển khai Firebase Hosting

1. Tạo dự án Firebase, đăng ký ứng dụng web và liên kết web app với site Firebase Hosting. Tạo Cloud Firestore database mặc định `(default)` và chọn vị trí phù hợp. Firebase Hosting cung cấp cấu hình web app qua `/__/firebase/init.json`; không cần lưu khoá service account trong mã nguồn.
2. Trong GitHub repository, tạo repository variable `FIREBASE_PROJECT_ID` với project ID của Firebase (không phải tên hiển thị).
3. Tạo service account cho triển khai, cấp quyền Firebase Hosting Admin, Cloud Datastore Owner (để cập nhật Firestore rules) và Service Account User; lưu toàn bộ JSON key vào repository secret `FIREBASE_SERVICE_ACCOUNT`. Không commit key vào repository.
4. Commit và push thay đổi lên `main`. Workflow `.github/workflows/firebase-hosting.yml` kiểm tra cú pháp, triển khai Firestore rules rồi triển khai Hosting live. Có thể chạy thủ công từ tab Actions. Rules cho phép mọi người đọc và chỉnh sửa dữ liệu chung; triển khai rules có thể thay thế rules đang có của database, vì vậy chỉ dùng database dành cho ứng dụng này.

Để phát triển cục bộ bằng `python -m http.server`, dùng `firebase-config.js` với cấu hình web app Firebase (xem `firebase-config.example.js`); Firebase Hosting ưu tiên cấu hình từ endpoint dành riêng. Cẩn thận: chạy cục bộ mặc định kết nối database thật. Dữ liệu trình duyệt cũ thuộc từng origin (gồm hostname và port): nhập trên cùng địa chỉ đã dùng trước đây; IndexedDB trên `localhost` không tự chuyển sang domain Firebase mới.

## Kiểm thử

Smoke test `tests/smoke.cjs` cần Node.js, Playwright, Chromium, Java và Firebase CLI 14. Sau khi cài Playwright, chạy:

```sh
npx --yes firebase-tools@14 emulators:exec --only firestore,hosting --project demo-harbin-trip "node tests/smoke.cjs"
```

Hai browser context độc lập kiểm tra đồng bộ, ảnh và nhập dữ liệu cũ. Test dùng Firestore emulator tại cổng 8080; `?emulator=1` chỉ có hiệu lực trên `localhost` hoặc `127.0.0.1`. Có thể đặt `SITE_URL` hoặc `BROWSER_PATH`.

## Nguồn

- Lịch trình và các ảnh `img/` không có tiền tố `wm-`: tài liệu tour của Vietravel.
- Bản đồ: © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors, hiển thị bằng [Leaflet](https://leafletjs.com).
- Ảnh `img/wm-*.jpg` từ Wikimedia Commons, đã thu nhỏ, dùng theo giấy phép ghi dưới đây:

- [201907 Saint Sophia Cathedral, Harbin under renovation](https://commons.wikimedia.org/wiki/File:201907_Saint_Sophia_Cathedral,_Harbin_under_renovation.jpg) · Jonashtand · CC BY-SA 4.0
- [Saint Sophia Cathedral, Harbin 6](https://commons.wikimedia.org/wiki/File:Saint_Sophia_Cathedral,_Harbin_6.jpg) · 闫恩铭 / Enming Yan · CC BY-SA 4.0
- [Harbin Saint Sophia Cathedral 2017 summer](https://commons.wikimedia.org/wiki/File:Harbin_Saint_Sophia_Cathedral_2017_summer.jpg) · Amarespeco · CC BY-SA 4.0
- [Zhongyang Street, Central Street, Harbin 06.01.2026](https://commons.wikimedia.org/wiki/File:Zhongyang_Street,_Central_Street,_Harbin_06.01.2026.jpg) · SmallSonMarex · CC BY-SA 4.0
- [Central Street (Zhongyang Dajie), Harbin 15 Road sign](https://commons.wikimedia.org/wiki/File:Central_Street_(Zhongyang_Dajie),_Harbin_15_Road_sign.jpg) · 闫恩铭 / Enming Yan · CC BY-SA 4.0
- [Central Street (Zhongyang Dajie), Harbin 12 Ice (snow) sculpture](https://commons.wikimedia.org/wiki/File:Central_Street_(Zhongyang_Dajie),_Harbin_12_Ice_(snow)_sculpture.jpg) · 闫恩铭 / Enming Yan · CC BY-SA 4.0
- [Central Street (Zhongyang Dajie), Harbin 13 Ice (snow) sculpture](https://commons.wikimedia.org/wiki/File:Central_Street_(Zhongyang_Dajie),_Harbin_13_Ice_(snow)_sculpture.jpg) · 闫恩铭 / Enming Yan · CC BY-SA 4.0
- [Harbin Grand Icy World 2014-02 10](https://commons.wikimedia.org/wiki/File:Harbin_Grand_Icy_World_2014-02_10.jpg) · Tomskyhaha · CC BY-SA 4.0
- [Harbin Grand Icy World 2014-02 16](https://commons.wikimedia.org/wiki/File:Harbin_Grand_Icy_World_2014-02_16.jpg) · Tomskyhaha · CC BY-SA 4.0
- [Harbin Grand Icy World 2014-02 11](https://commons.wikimedia.org/wiki/File:Harbin_Grand_Icy_World_2014-02_11.jpg) · Tomskyhaha · CC BY-SA 4.0
- [Harbin Grand Icy World 2014-02 20](https://commons.wikimedia.org/wiki/File:Harbin_Grand_Icy_World_2014-02_20.jpg) · Tomskyhaha · CC BY-SA 4.0
- [Xuexiang 3](https://commons.wikimedia.org/wiki/File:Xuexiang_3.jpg) · EditQ · CC0
- [Xuexiang 14](https://commons.wikimedia.org/wiki/File:Xuexiang_14.jpg) · EditQ · CC0
- [Xuexiang 19](https://commons.wikimedia.org/wiki/File:Xuexiang_19.jpg) · EditQ · CC0
- [Xuexiang 2](https://commons.wikimedia.org/wiki/File:Xuexiang_2.jpg) · EditQ · CC0
- [Xuexiang 13](https://commons.wikimedia.org/wiki/File:Xuexiang_13.jpg) · EditQ · CC0
- [Yabuli Ski Resort](https://commons.wikimedia.org/wiki/File:Yabuli_Ski_Resort.jpg) · Cameraton Cleric · CC BY-SA 3.0
- [亚布力风光 - panoramio - 江上清风1961 (6)](https://commons.wikimedia.org/wiki/File:%E4%BA%9A%E5%B8%83%E5%8A%9B%E9%A3%8E%E5%85%89_-_panoramio_-_%E6%B1%9F%E4%B8%8A%E6%B8%85%E9%A3%8E1961_(6).jpg) · 江上清风1961 · CC BY 3.0
- [亚布力风光 - panoramio - 江上清风1961 (16)](https://commons.wikimedia.org/wiki/File:%E4%BA%9A%E5%B8%83%E5%8A%9B%E9%A3%8E%E5%85%89_-_panoramio_-_%E6%B1%9F%E4%B8%8A%E6%B8%85%E9%A3%8E1961_(16).jpg) · 江上清风1961 · CC BY 3.0
- [Chinese Baroque Street Harbin](https://commons.wikimedia.org/wiki/File:Chinese_Baroque_Street_Harbin.jpg) · Mmuayy13 · CC BY 4.0
- [Harbin Grand Theatre 8](https://commons.wikimedia.org/wiki/File:Harbin_Grand_Theatre_8.jpg) · EditQ · CC BY-SA 4.0
- [Harbin Grand Theatre 2](https://commons.wikimedia.org/wiki/File:Harbin_Grand_Theatre_2.jpg) · EditQ · CC BY-SA 4.0
- [Harbin Grand Theatre 7](https://commons.wikimedia.org/wiki/File:Harbin_Grand_Theatre_7.jpg) · EditQ · CC BY-SA 4.0
- [Songhua River Railway Bridge 1](https://commons.wikimedia.org/wiki/File:Songhua_River_Railway_Bridge_1.jpg) · EditQ · CC BY-SA 4.0
- [滨洲线松花江铁路桥 20120704](https://commons.wikimedia.org/wiki/File:%E6%BB%A8%E6%B4%B2%E7%BA%BF%E6%9D%BE%E8%8A%B1%E6%B1%9F%E9%93%81%E8%B7%AF%E6%A1%A5_20120704.jpg) · xue siyang (df45086) · CC BY-SA 3.0
- [Frozen Songhua River](https://commons.wikimedia.org/wiki/File:Frozen_Songhua_River.jpg) · ChiralJon · CC BY 2.0
