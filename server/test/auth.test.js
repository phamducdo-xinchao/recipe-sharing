// Kiểm thử không cần MongoDB: kiểm tra xác thực, phân quyền, dữ liệu sai và mã lỗi.
// Chạy: npm test
const { test, before, after } = require('node:test');
const assert = require('node:assert');
const jwt = require('jsonwebtoken');

process.env.JWT_SECRET = 'test-secret';
const app = require('../src/app');

let server, base;
before(() => new Promise((resolve) => {
  server = app.listen(0, () => { base = `http://127.0.0.1:${server.address().port}`; resolve(); });
}));
after(() => server.close());

const call = (method, path, body, token) =>
  fetch(base + path, {
    method,
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: body && method !== 'GET' ? JSON.stringify(body) : undefined,
  });

test('health trả 200', async () => assert.strictEqual((await call('GET', '/api/health')).status, 200));
test('đăng ký thiếu dữ liệu trả 400', async () => assert.strictEqual((await call('POST', '/api/auth/register', { email: 'a@b.c' })).status, 400));
test('đăng nhập thiếu dữ liệu trả 400', async () => assert.strictEqual((await call('POST', '/api/auth/login', {})).status, 400));
test('/auth/me không token trả 401', async () => assert.strictEqual((await call('GET', '/api/auth/me')).status, 401));
test('token sai trả 401', async () => assert.strictEqual((await call('GET', '/api/auth/me', null, 'abc')).status, 401));
test('token ký bằng khóa khác trả 401', async () => {
  const bad = jwt.sign({ id: '1' }, 'sai-khoa');
  assert.strictEqual((await call('PUT', '/api/users/me', { name: 'x' }, bad)).status, 401);
});
test('admin API không token trả 401', async () => assert.strictEqual((await call('GET', '/api/admin/users')).status, 401));
test('đường dẫn lạ trả 404 dạng JSON', async () => {
  const res = await call('GET', '/api/khong-co');
  assert.strictEqual(res.status, 404);
  assert.ok((await res.json()).message);
});
