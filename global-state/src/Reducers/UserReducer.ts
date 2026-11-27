import type { User } from '@/Models/User';
import { createSlice, nanoid, type PayloadAction } from '@reduxjs/toolkit';

const initialState: User[] = [{ id: '1', username: 'Администратор', role: 'admin' }];

export const userSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    addUser: {
      prepare() {
        return { payload: nanoid() };
      },
      reducer(users, action: PayloadAction<string>) {
        users.push({
          id: action.payload,
          username: `Новый пользователь № ${users.length}`,
          role: 'user',
        });
      },
    },
    removeUser(users, action: PayloadAction<string>) {
      return users.filter(user => user.id !== action.payload);
    },
    toggleUserRole(users, action: PayloadAction<string>) {
      const user = users.find(user => user.id === action.payload);
      if (!user || user.role === null) return;

      user.role = user.role === 'admin' ? 'user' : 'admin';
    },
  },
});

export const { addUser, removeUser, toggleUserRole } = userSlice.actions;
export const userReducer = userSlice.reducer;
