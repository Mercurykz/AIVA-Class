import request from 'supertest';
describe('Assignments (e2e)', () => {
  it('GET /assignments should return array', async () => {
    const res = await request('http://localhost:3000').get('/assignments');
    expect(Array.isArray(res.body)).toBe(true);
  });
});
