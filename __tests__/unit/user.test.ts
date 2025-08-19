import { getUserById, updateUser } from '../src/user';
import { testDatabase } from '../test-utils/tests';
describe('User Unit Tests', () => {
  it('should retrieve user by ID', async () => {
    const user = await getUserById(1);
    expect(user).toEqual(expect.objectContaining({ id: 1, email: 'test@example.com' }));
  });

  it('should update user information', async () => {
    const updatedUser = await updateUser(1, { email: 'newemail@example.com' });
    expect(updatedUser).toEqual(expect.objectContaining({ email: 'newemail@example.com' }));
  });
});