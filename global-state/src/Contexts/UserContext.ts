import type { User } from '@/Models/User';
import { createContext } from 'react';

export const UserContext = createContext<User>({
  id: null,
  username: null,
  role: null,
});
