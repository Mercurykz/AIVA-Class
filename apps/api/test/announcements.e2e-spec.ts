import request from 'supertest';
describe('Announcements (e2e)', () => {
  it('GET /announcements should return array', async () => {
    const res = await request('http://localhost:3000').get('/announcements');
    expect(Array.isArray(res.body)).toBe(true);
  });
});
