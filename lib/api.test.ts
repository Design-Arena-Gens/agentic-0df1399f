import { fetchUser, createUser } from './api';

global.fetch = jest.fn();

describe('API Functions', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('fetchUser', () => {
    it('should fetch user successfully', async () => {
      const mockUser = { id: 1, name: 'John Doe', email: 'john@example.com' };

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockUser,
      });

      const user = await fetchUser(1);

      expect(user).toEqual(mockUser);
      expect(global.fetch).toHaveBeenCalledWith('https://jsonplaceholder.typicode.com/users/1');
    });

    it('should throw error when fetch fails', async () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
      });

      await expect(fetchUser(1)).rejects.toThrow('Failed to fetch user');
    });
  });

  describe('createUser', () => {
    it('should create user successfully', async () => {
      const newUser = { name: 'Jane Doe', email: 'jane@example.com' };
      const createdUser = { id: 11, ...newUser };

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => createdUser,
      });

      const user = await createUser(newUser);

      expect(user).toEqual(createdUser);
      expect(global.fetch).toHaveBeenCalledWith(
        'https://jsonplaceholder.typicode.com/users',
        expect.objectContaining({
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
        })
      );
    });

    it('should throw error when creation fails', async () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
      });

      await expect(createUser({ name: 'Test', email: 'test@example.com' }))
        .rejects.toThrow('Failed to create user');
    });
  });
});
