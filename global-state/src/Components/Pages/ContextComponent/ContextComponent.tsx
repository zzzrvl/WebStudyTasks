import { UserContext } from '@/Contexts/UserContext';
import { formatUserRole } from '@/Models/User';
import { useContext } from 'react';
import styles from './Styles.module.scss';

export function ContextComponent() {
  const { username, role } = useContext(UserContext);

  return (
    <section className={styles.contextComponent}>
      <h2>Текущий пользователь</h2>
      <dl className={styles.details}>
        <dt>Имя</dt>
        <dd>{username ?? 'Имя не указано'}</dd>
        <dt>Роль</dt>
        <dd>{formatUserRole(role)}</dd>
      </dl>
    </section>
  );
}
