import { useEffect, useState } from 'react';

type User = { id: string; name: string };

type UserProfileProps = {
  userId: string;
  loadUser: (userId: string, signal: AbortSignal) => Promise<User>;
};

export const UserProfile = ({ userId, loadUser }: UserProfileProps) => {
  const [content, setContent] = useState('Загрузка профиля…');

  // useEffect подходит для запроса данных. Пока запрос выполняется, браузер может показать загрузку.
  // При смене userId эффект отменяет предыдущий запрос и запускает новый.
  useEffect(() => {
    const controller = new AbortController();
    setContent('Загрузка профиля…');

    async function fetchProfile() {
      try {
        const user = await loadUser(userId, controller.signal);
        if (!controller.signal.aborted) setContent(user.name);
      } catch {
        if (!controller.signal.aborted) setContent('Не удалось загрузить профиль');
      }
    }

    void fetchProfile();
    return () => controller.abort();
  }, [userId, loadUser]);

  return <div>{content}</div>;
};
