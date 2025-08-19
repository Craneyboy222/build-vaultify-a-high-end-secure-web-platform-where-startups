import { signup, login } from '../src/auth';
import { testRequest, testResponse } from '../test-utils/tests';
describe('Authentication Unit Tests', () => {
  it('should sign up a user with email and password', async () => {
    const req = testRequest({ body: { email: 'test@example.com', password: 'Password123!' } });
    const res = testResponse();
    await signup(req, res);
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ token: expect.any(String) }));
  });

  it('should log in a user with correct credentials', async () => {
    const req = testRequest({ body: { email: 'test@example.com', password: 'Password123!' } });
    const res = testResponse();
    await login(req, res);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ token: expect.any(String) }));
  });
});