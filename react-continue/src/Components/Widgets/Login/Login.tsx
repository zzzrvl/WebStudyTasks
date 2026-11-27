import { Card } from '@layouts/Card';
import { useState, type FormEvent } from 'react';
import styles from './Styles.module.scss';

export function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setUsername('');
    setPassword('');
  }

  return (
    <Card title="Вход">
      <form className={styles.login} onSubmit={handleSubmit}>
        <label className={styles.field}>
          Логин
          <input name="username" autoComplete="username" value={username} onChange={e => setUsername(e.target.value)} />
        </label>
        <label className={styles.field}>
          Пароль
          <input
            name="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
        </label>
        <button className={styles.submit} type="submit">
          Войти
        </button>
      </form>
    </Card>
  );
}
