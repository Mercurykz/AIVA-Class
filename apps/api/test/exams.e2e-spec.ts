import request from 'supertest';
describe('Exams (e2e)', () => {
  it('GET /exams should return array', async () => {
    const res = await request('http://localhost:3000').get('/exams');
    expect(Array.isArray(res.body)).toBe(true);
  });
});
