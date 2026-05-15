export interface User {
  id: string;
  name: string;
  email: string;
}

// TODO: Partial<User> and Omit<User, 'id'>
export function updateUser(base: User, patch: unknown): User {
  return { ...base, ...(patch as object) };
}

export type SubmitUser = User;
