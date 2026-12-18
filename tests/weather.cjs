const assert = require('node:assert/strict');
const fs = require('node:fs');

(async () => {
  const source = fs.readFileSync('weather.js', 'utf8');
  const { createWeather, WEATHER_DAYS } = await import('data:text/javascript;base64,' + Buffer.from(source).toString('base64'));
  const dates = Array.from({ length: 6 }, (_, i) => `2027-01-${String(8 + i).padStart(2, '0')}`);
  let now = new Date('2026-12-24T04:00:00Z');
  let calls = [];
  let failHanoi = true;
  const fetcher = async url => {
    const params = new URL(url).searchParams;
    calls.push(params);
    if (params.get('latitude') === '21.0285' && failHanoi) return { ok: false };
    return { ok: true, json: async () => ({
      daily: { time: dates, temperature_2m_max: [1, 2, 3, 4, 5, 6], temperature_2m_min: [-1, -2, -3, -4, -5, -6] }
    }) };
  };
  const weather = createWeather({ fetcher, now: () => now });
  const settle = () => new Promise(resolve => setImmediate(resolve));
  assert.deepEqual(WEATHER_DAYS[0], ['hanoi', 'chengdu', 'harbin']);
  assert.deepEqual(WEATHER_DAYS[5], ['harbin', 'chengdu', 'hanoi']);
  assert.equal(weather.status('harbin', '2027-01-08').state, 'loading');
  assert.equal(weather.status('harbin', '2027-01-09').state, 'future');
  weather.ensure(dates);
  await settle();
  assert.equal(calls.length, 3);
  assert.deepEqual(weather.status('harbin', dates[0]), { state: 'ready', hi: 1, lo: -1 });
  assert.equal(weather.status('hanoi', dates[0]).state, 'error');
  assert.equal(calls.find(p => p.get('latitude') === '21.0285').get('timezone'), 'Asia/Bangkok');
  assert.equal(calls.find(p => p.get('latitude') === '45.8038').get('timezone'), 'Asia/Shanghai');
  assert.equal(calls[0].get('forecast_days'), '16');
  weather.ensure(dates);
  await settle();
  assert.equal(calls.length, 3);
  failHanoi = false;
  weather.retry(dates);
  await settle();
  assert.equal(calls.length, 4);
  assert.equal(weather.status('hanoi', dates[0]).state, 'ready');
  now = new Date('2027-01-08T16:30:00Z');
  assert.equal(weather.status('harbin', dates[0]).state, 'past');
  assert.equal(weather.status('hanoi', dates[0]).state, 'ready');
  weather.ensure(dates);
  await settle();
  assert.equal(calls.length, 9);
  const invalid = createWeather({ now: () => new Date('2027-01-08T04:00:00Z'), fetcher: async () => ({
    ok: true, json: async () => ({ daily: { time: [dates[0]], temperature_2m_max: [null], temperature_2m_min: [-1] } })
  }) });
  invalid.ensure(dates);
  await settle();
  assert.equal(invalid.status('harbin', dates[0]).state, 'error');
  console.log('Weather tests passed.');
})().catch(error => { console.error(error); process.exitCode = 1; });
