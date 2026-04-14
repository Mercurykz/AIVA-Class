import request from 'supertest';
describe('Auth (e2e)', () => {
  it('POST /auth/login should return token or error', async () => {
    const res = await request('http://localhost:3000')
      .post('/auth/login')
      .send({ email: 'admin@admin.com', password: 'admin' });
    expect(res.body).toHaveProperty('access_token');
  });
});
