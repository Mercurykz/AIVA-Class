import request from 'supertest';
describe('Grades (e2e)', () => {
  it('GET /grades should return array', async () => {
    const res = await request('http://localhost:3000').get('/grades');
    expect(Array.isArray(res.body)).toBe(true);
  });
});
