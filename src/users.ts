export type Role = 'inspector' | 'admin';

export interface User {
  name: string;
  role: Role;
}

const USERS = new Map<string, User>([
  ['ona', { name: 'ona', role: 'inspector' }],
  ['jonas', { name: 'jonas', role: 'inspector' }],
  ['vadove', { name: 'vadove', role: 'admin' }],
]);

export const findUser = (header: string | string[] | undefined): User | undefined =>
  typeof header === 'string' ? USERS.get(header) : undefined;
