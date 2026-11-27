export interface User {
  id: string | null;
  username: string | null;
  role: 'admin' | 'user' | null;
}

const roleLabels = {
  admin: 'Администратор',
  user: 'Пользователь',
};

export function formatUserRole(role: User['role']) {
  return role === null ? 'Роль не указана' : roleLabels[role];
}
