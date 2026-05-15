import { describe, it, expect } from 'vitest';
import { updateUser, type User, type SubmitUser } from './users.js';

describe('utility types', () => {
  const user: User = { id: '1', name: 'A', email: 'a@b.c' };

  it('partial update', () => {
    const next = updateUser(user, { name: 'B' });
    expect(next.name).toBe('B');
  });

  it('submit type omits id', () => {
    const submit: SubmitUser = { name: 'A', email: 'a@b.c' } as SubmitUser;
    expect(submit).not.toHaveProperty('id');
  });
});
