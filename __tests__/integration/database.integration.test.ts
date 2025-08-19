import request from 'supertest';
import app from '../src/app';
describe('API Integration Tests', () => {
  test('Signup with email', async () => {
    const response = await request(app)
      .post('/auth/signup')
      .send({ email: 'integration@example.com', password: 'securePassword123' });
    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('token');
  });

  test('Create document and retrieve it', async () => {
    const loginResponse = await request(app)
      .post('/auth/login')
      .send({ email: 'integration@example.com', password: 'securePassword123' });
    const token = loginResponse.body.token;

    const createResponse = await request(app)
      .post('/documents')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'Integration Test Document' });
    expect(createResponse.status).toBe(201);
    const documentId = createResponse.body.id;

    const getResponse = await request(app)
      .get(`/documents/${documentId}`)
      .set('Authorization', `Bearer ${token}`);
    expect(getResponse.status).toBe(200);
    expect(getResponse.body.title).toBe('Integration Test Document');
  });
});