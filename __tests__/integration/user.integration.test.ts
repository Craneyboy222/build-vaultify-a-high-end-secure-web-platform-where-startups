import request from 'supertest';
import app from '../src/app';
describe('User Integration Tests', () => {
  it('should fetch user details after login', async () => {
    const loginResponse = await request(app)
      .post('/auth/login')
      .send({ email: 'test@example.com', password: 'Password123!' });
    const token = loginResponse.body.token;

    const userResponse = await request(app)
      .get('/users/1')
      .set('Authorization', `Bearer ${token}`);
    expect(userResponse.status).toBe(200);
    expect(userResponse.body).toHaveProperty('email', 'test@example.com');
  });
});