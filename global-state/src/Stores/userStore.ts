import { userReducer } from '@/Reducers/UserReducer';
import { configureStore } from '@reduxjs/toolkit';

export const userStore = configureStore({
  reducer: { users: userReducer },
});

export type RootState = ReturnType<typeof userStore.getState>;
export type AppDispatch = typeof userStore.dispatch;
