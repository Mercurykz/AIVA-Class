import request from 'supertest';
describe('Courses (e2e)', () => {
  it('GET /courses should return array', async () => {
    const res = await request('http://localhost:3000').get('/courses');
    expect(Array.isArray(res.body)).toBe(true);
  });
});
