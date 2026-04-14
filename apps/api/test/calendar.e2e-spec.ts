import request from 'supertest';
describe('Calendar (e2e)', () => {
  it('GET /calendar should return array', async () => {
    const res = await request('http://localhost:3000').get('/calendar');
    expect(Array.isArray(res.body)).toBe(true);
  });
});
