export function testOAuth() {
  // test OAuth responses for testing
  return {
    accessToken: 'test-access-token',
    refreshToken: 'test-refresh-token'
  };
}

export function testEmailService() {
  // test email service interactions
  return {
    send: jest.fn().testResolvedValue(true)
  };
}