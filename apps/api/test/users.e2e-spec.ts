import request from 'supertest';
describe('Users (e2e)', () => {
  it('GET /users should return array', async () => {
    const res = await request('http://localhost:3000').get('/users');
    expect(Array.isArray(res.body)).toBe(true);
  });
});
