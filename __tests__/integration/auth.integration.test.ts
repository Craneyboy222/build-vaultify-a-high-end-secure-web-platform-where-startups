import request from 'supertest';
import app from '../src/app';
describe('Authentication Integration Tests', () => {
  it('should sign up and log in a user', async () => {
    const signupResponse = await request(app)
      .post('/auth/signup')
      .send({ email: 'test@example.com', password: 'Password123!' });
    expect(signupResponse.status).toBe(201);

    const loginResponse = await request(app)
      .post('/auth/login')
      .send({ email: 'test@example.com', password: 'Password123!' });
    expect(loginResponse.status).toBe(200);
    expect(loginResponse.body.token).toBeDefined();
  });
});