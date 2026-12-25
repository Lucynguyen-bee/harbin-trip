const assert = require('node:assert/strict');
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true, ...(process.env.BROWSER_PATH ? { executablePath: process.env.BROWSER_PATH } : {}) });
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  try {
    const siteUrl = process.env.SITE_URL || 'http://127.0.0.1:5000/?emulator=1';
    await page.route('**/__/firebase/init.json', route => route.fulfill({ json: { apiKey: 'demo-key', projectId: 'demo-harbin-trip' } }));
    await page.route('**/app.js?*', async route => {
      const response = await route.fetch();
      const source = await response.text();
      assert.ok(source.includes('g:["wm-noibai-01"]'));
      await route.fulfill({ response, body: source.replace('g:["wm-noibai-01"]', 'g:["wm-noibai-01","xe-ngua"]') });
    });
    await page.goto(siteUrl);
    const galleryImages = page.locator('.collage [data-lb]');
    await galleryImages.first().focus();
    await page.keyboard.press('Enter');
    assert.equal(await page.locator('#lb').isVisible(), true);
    assert.equal(await page.locator('#lbThumbs button').count(), 3);
    assert.equal(await page.locator('#lbImg').getAttribute('src'), await galleryImages.first().getAttribute('data-lb'));
    assert.match(await page.locator('#lbCap').textContent(), /EditQ.*CC0.*Wikimedia Commons.*đã thu nhỏ/);
    assert.match(await page.locator('#lbCap a').first().getAttribute('href'), /commons\.wikimedia\.org/);
    assert.equal(await page.locator('#lbCap a').last().getAttribute('href'), 'https://creativecommons.org/publicdomain/zero/1.0/');
    await page.locator('#lbCap a').first().focus();
    await page.keyboard.press('Tab');
    assert.equal(await page.locator('#lbCap a').last().evaluate(element => document.activeElement === element), true);
    assert.equal(await page.locator('#lbCap a').first().evaluate(element => getComputedStyle(element).pointerEvents), 'auto');
    await page.keyboard.press('ArrowLeft');
    assert.equal(await page.locator('#lbImg').getAttribute('src'), await galleryImages.last().getAttribute('data-lb'));
    assert.equal(await page.locator('#lbThumbs button').last().getAttribute('aria-pressed'), 'true');
    const stage = await page.locator('#lbStage').boundingBox();
    await page.mouse.move(stage.x + stage.width / 2, stage.y + stage.height / 2);
    await page.keyboard.down('Control');
    await page.mouse.wheel(0, -200);
    await page.keyboard.up('Control');
    await page.waitForFunction(() => document.querySelector('#lbZoom').textContent !== '100%');
    await page.locator('#lbThumbs button').nth(1).click();
    assert.equal(await page.locator('#lbImg').getAttribute('src'), await galleryImages.nth(1).getAttribute('data-lb'));
    assert.equal(await page.locator('#lbZoom').textContent(), '100%');
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('#lb').isHidden(), true);
    assert.equal(await galleryImages.first().evaluate(element => document.activeElement === element), true);
    const askGptUrl = new URL(await page.locator('#askGpt').getAttribute('href'));
    assert.equal(askGptUrl.origin, 'https://chatgpt.com');
    assert.ok(askGptUrl.searchParams.get('q').includes(new URL('llm.txt', page.url()).href));
    const snow = page.locator('.snowfall');
    const snowToggle = page.locator('#snow-toggle');
    assert.equal(await snow.getAttribute('aria-hidden'), 'true');
    assert.equal(await snow.isVisible(), true);
    assert.equal(await snow.evaluate(element => getComputedStyle(element).pointerEvents), 'none');
    assert.equal(await snow.evaluate(element => getComputedStyle(element).position), 'fixed');
    assert.deepEqual(await page.evaluate(() => {
      const body = getComputedStyle(document.body);
      const hero = getComputedStyle(document.querySelector('.hero'));
      const main = getComputedStyle(document.querySelector('main'));
      const snowStyle = getComputedStyle(document.querySelector('.snowfall'));
      return {
        bodyColor: body.backgroundColor,
        gradientCount: (body.backgroundImage.match(/radial-gradient/g) || []).length,
        hasLinearGradient: body.backgroundImage.includes('linear-gradient'),
        attachment: body.backgroundAttachment,
        heroColor: hero.backgroundColor,
        contentAboveSnow: Number(main.zIndex) > Number(snowStyle.zIndex)
      };
    }), {
      bodyColor: 'rgb(11, 26, 46)',
      gradientCount: 3,
      hasLinearGradient: true,
      attachment: 'fixed',
      heroColor: 'rgba(0, 0, 0, 0)',
      contentAboveSnow: true
    });
    assert.deepEqual(await snow.evaluate(element => {
      const rect = element.getBoundingClientRect();
      return [rect.left, rect.top, rect.width, rect.height];
    }), [0, 0, page.viewportSize().width, page.viewportSize().height]);
    assert.equal(await snow.evaluate(element => getComputedStyle(element, '::before').animationName), 'snowfall');
    const snowBackground = decodeURIComponent(await snow.evaluate(element => getComputedStyle(element, '::before').backgroundImage));
    assert.match(snowBackground, /<svg/);
    assert.match(snowBackground, /id='branches'/);
    assert.match(snowBackground, /scale\(\.5\)/);
    assert.match(snowBackground, /scale\(1\.3\)/);
    await page.locator('label[for="snow-toggle"]').click();
    assert.equal(await snowToggle.isChecked(), false);
    assert.equal(await snow.isVisible(), false);
    await page.locator('label[for="snow-toggle"]').click();
    assert.equal(await snowToggle.isChecked(), true);
    assert.equal(await snow.isVisible(), true);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    assert.equal(await snow.isVisible(), false);
    assert.equal(await snowToggle.isVisible(), false);
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    assert.equal(await snow.isVisible(), true);
    await page.waitForFunction(() => document.querySelector('#sync').textContent.includes('✓'));
    const timesByDay = await page.locator('.day').evaluateAll(days => days.map(day =>
      [...day.querySelectorAll('.stop .tm')].map(time => time.textContent.trim())
    ));
    for (const times of timesByDay) {
      assert.ok(times.every(time => /^~?(?:[01]\d|2[0-3]):[0-5]\d$/.test(time)));
      const minutes = times.map(time => {
        const [hours, mins] = time.replace('~', '').split(':').map(Number);
        return hours * 60 + mins;
      });
      assert.deepEqual(minutes, [...minutes].sort((a, b) => a - b));
    }
    assert.match(await page.locator('.time-note').textContent(), /ước tính/);
    assert.equal(await page.locator('.stop[data-stop="d3-datu"] .tm').textContent(), '~10:30');
    assert.match(await page.locator('.stop[data-stop="d3-datu"] .tag').textContent(), /Tự túc/);
    const departure = page.locator('.stop[data-stop="d1-bay"]');
    const transfer = page.locator('.stop[data-stop="d1-ctu"]');
    assert.equal(await departure.locator('.tm').textContent(), '09:00');
    assert.equal(await transfer.locator('.tm').textContent(), '12:10');
    assert.match(await departure.locator('h4').textContent(), /Nội Bài/);
    assert.match(await departure.textContent(), /3U3906.*09:00–12:10/);
    assert.match(await transfer.locator('h4').textContent(), /Thành Đô/);
    assert.match(await transfer.textContent(), /3U6805.*14:25–18:15.*Hành lý chuyển thẳng/);
    assert.match(await departure.locator('.gal img').first().getAttribute('src'), /wm-noibai-01/);
    assert.match(await transfer.locator('.gal img').getAttribute('src'), /wm-chengdu-02/);
    assert.match(new URL(await departure.locator('a.place-link').last().getAttribute('href')).searchParams.get('query'), /Noi Bai International Airport/);
    assert.match(new URL(await transfer.locator('a.place-link').last().getAttribute('href')).searchParams.get('query'), /Chengdu airport/);
    const uncredited = departure.locator('.gal img').last();
    assert.equal(await uncredited.getAttribute('alt'), await departure.locator('h4').textContent());
    await uncredited.click();
    assert.equal(await page.locator('#lbImg').getAttribute('src'), 'img/xe-ngua.jpg');
    assert.equal(await page.locator('#lbCap').textContent(), 'Chưa có thông tin nguồn ảnh');
    await page.keyboard.press('Escape');
    const corridor = page.locator('.stop[data-stop="d3-hl"]');
    const snowmobile = page.locator('.stop[data-stop="d3-datu"]');
    assert.equal(await corridor.locator('.gal img').count(), 2);
    assert.equal(await snowmobile.locator('.gal img').count(), 1);
    assert.match(await corridor.locator('figcaption').first().textContent(), /không phải Ga Yaxue/);
    assert.match(await corridor.locator('figcaption').last().textContent(), /Tân Cương; không phải Ga Yaxue/);
    assert.match(await snowmobile.locator('figcaption').textContent(), /Yellowstone, Mỹ; không phải Đại Đồ Đỉnh Tử/);
    assert.equal(await page.locator('main .cr, footer.credits').count(), 0);
    assert.doesNotMatch(await corridor.locator('figcaption').last().textContent(), /Wikimedia|CC BY|罗布泊/);
    const example = page.locator('.stop[data-stop="d2-yab"] .vga');
    assert.equal(await example.locator('figcaption').textContent(), 'Ảnh thật làm ví dụ');
    await corridor.locator('.gal img').last().click();
    assert.match(await page.locator('#lbCap').textContent(), /罗布泊.*CC BY 3.0/);
    assert.equal(await page.locator('#lbCap a').last().getAttribute('href'), 'https://creativecommons.org/licenses/by/3.0/');
    await page.keyboard.press('Escape');
    await snowmobile.locator('.gal img').click();
    assert.match(await page.locator('#lbCap').textContent(), /Yellowstone, Mỹ; không phải Đại Đồ Đỉnh Tử.*Neal Herbert/);
    assert.match(await page.locator('#lbCap a').first().getAttribute('href'), /commons\.wikimedia\.org/);
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('#importLocal').count(), 0);
    assert.equal(await page.evaluate(() => 'importLocal' in window.tripStorage), false);
    await page.evaluate(async () => {
      const store = window.tripStorage.open(console.error);
      await store.db.doc('settings/main').set({ start: '2027-01-15', rate: 4000 });
    });
    const otherContext = await browser.newContext();
    const otherPage = await otherContext.newPage();
    await otherPage.route('**/__/firebase/init.json', route => route.fulfill({ json: { apiKey: 'demo-key', projectId: 'demo-harbin-trip' } }));
    await otherPage.goto(siteUrl);
    await otherPage.waitForFunction(() => document.querySelector('#sync').textContent.includes('✓'));
    assert.equal(await page.locator('.day').count(), 6);
    assert.equal(await page.locator('h1 .place-link, h2 .place-link, h3 .place-link, h4 .place-link, h5 .place-link, h6 .place-link, .date .place-link, .wx .place-link, .wx-forecast .place-link').count(), 0);
    assert.equal(await page.locator('.wx-forecast .wx-source a').count(), 6);
    assert.equal(await page.locator('a.gm').count(), 0);
    const address = page.locator('[data-stop="d1-tap"].stop a.place-link').first();
    assert.match(await address.textContent(), /Số 3 Hai Bà Trưng/);
    assert.match(new URL(await address.getAttribute('href')).searchParams.get('query'), /3 Hai Bà Trưng, Cửa Nam, Hà Nội/);
    assert.equal(await page.locator('[data-stop="d4-bang"].stop p a.place-link').count() > 0, true);
    assert.equal(await page.locator('#startSel').count(), 0);
    assert.match(await page.locator('.datepick').textContent(), /08\/01\/2027/);
    assert.match(await page.locator('#startNote').textContent(), /30\.900\.000/);
    assert.match(await page.locator('#dayNav button').first().textContent(), /08\/01/);
    await page.locator('[data-v="d1-den"]').click();
    await page.locator('details[data-n="d1-den"] summary').click();
    await page.locator('textarea[data-stop="d1-den"]').fill('Kỷ niệm chuyến đi');
    await page.waitForTimeout(1200);
    assert.match(await otherPage.locator('.datepick').textContent(), /08\/01\/2027/);
    assert.match(await otherPage.locator('#dayNav button').first().textContent(), /08\/01/);
    await otherPage.waitForFunction(() => document.querySelector('[data-v="d1-den"]').textContent.includes('Đã đến'));
    await otherPage.waitForFunction(() => document.querySelector('textarea[data-stop="d1-den"]').value === 'Kỷ niệm chuyến đi');
    await page.locator('a[href="#chuan-bi"]').click();
    await page.locator('input[data-ck="todo-0"]').check();
    await page.locator('a[href="#chi-phi"]').click();
    await page.locator('#exItem').fill('Kem');
    await page.locator('#exAmt').fill('20');
    await page.locator('#exSubmit').click();
    await page.locator('#exList').getByText('Kem').waitFor();
    await page.locator('a[href="#trang-phuc"]').click();
    await page.locator('#oAddTop').click();
    await page.locator('#oUrl').fill('https://example.com/outfit');
    await page.locator('#oNote').fill('Áo ấm');
    await page.locator('#oSave').click();
    await page.getByText('Áo ấm', { exact: true }).waitFor();
    await page.locator('#oAddTop').click();
    await page.locator('#oFile').setInputFiles({ name: 'outfit.png', mimeType: 'image/png', buffer: Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/lS8AAAAASUVORK5CYII=', 'base64') });
    await page.locator('#oSave').click();
    await page.locator('.oc img').waitFor();
    await page.reload();
    await page.waitForFunction(() => document.querySelector('#sync').textContent.includes('✓'));
    assert.equal(await page.locator('.oc img').count(), 1);
    assert.equal(await page.locator('.oc img').first().evaluate(image => image.src.startsWith('data:image/')), true);
    await otherPage.locator('a[href="#trang-phuc"]').click();
    await otherPage.locator('.oc img').first().waitFor();
    assert.equal(await otherPage.locator('.oc img').count(), 1);
    assert.equal(await otherPage.locator('.oc img').first().evaluate(image => image.src.startsWith('data:image/')), true);
    assert.equal(await page.getByText('Áo ấm', { exact: true }).count(), 1);
    await page.locator('a[href="#chi-phi"]').click();
    assert.equal(await page.locator('#exList').getByText('Kem').count(), 1);
    await page.locator('a[href="#chuan-bi"]').click();
    assert.equal(await page.locator('input[data-ck="todo-0"]').isChecked(), true);
    await page.locator('a[href="#lich-trinh"]').first().click();
    assert.match(await page.locator('.datepick').textContent(), /08\/01\/2027/);
    assert.match(await page.locator('#startNote').textContent(), /30\.900\.000/);
    assert.match(await page.locator('#dayNav button').first().textContent(), /08\/01/);
    assert.match(await page.locator('[data-v="d1-den"]').textContent(), /Đã đến/);
    assert.equal(await page.locator('textarea[data-stop="d1-den"]').inputValue(), 'Kỷ niệm chuyến đi');
    await page.locator('a[href="#ban-do"]').click();
    await page.locator('[data-p="d3-hl"]').first().click();
    assert.match(await page.locator('#mDetail').textContent(), /~09:00/);
    assert.equal(await snow.isVisible(), true);
    await page.locator('label[for="snow-toggle"]').click();
    assert.equal(await snow.isVisible(), false);
    await page.locator('label[for="snow-toggle"]').click();
    assert.equal(await snow.isVisible(), true);
    await page.locator('[data-p="d1-den"]').click();
    assert.match(await page.locator('#mDetail').textContent(), /sân bay/i);
    await page.locator('a[href="#cam-nang"]').click();
    assert.ok(await page.locator('#phrases tr').count() > 0);
    assert.deepEqual(errors, []);
    console.log('Browser smoke test passed.');
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
