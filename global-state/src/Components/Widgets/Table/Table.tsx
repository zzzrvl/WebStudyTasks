import { formatUserRole, type User } from '@/Models/User';
import styles from './Styles.module.scss';

interface TableProps {
  users: User[];
  onToggleRole: (id: string) => void;
  onRemove: (id: string) => void;
}

export function Table({ users, onToggleRole, onRemove }: TableProps) {
  return (
    <div className={styles.wrapper}>
      <table className={styles.table} aria-label="Список пользователей">
        <thead>
          <tr>
            <th scope="col">Имя</th>
            <th scope="col">Роль</th>
            <th scope="col">Действия</th>
          </tr>
        </thead>
        <tbody>
          {users.map(({ id, username, role }, index) => (
            <tr key={id === null ? `placeholder-${index}` : `user-${id}`}>
              <td>{username ?? 'Имя не указано'}</td>
              <td>{formatUserRole(role)}</td>
              <td>
                <div className={styles.actions}>
                  <button
                    type="button"
                    disabled={id === null || role === null}
                    onClick={() => {
                      if (id !== null) onToggleRole(id);
                    }}
                  >
                    Сменить роль
                  </button>
                  <button
                    type="button"
                    disabled={id === null}
                    onClick={() => {
                      if (id !== null) onRemove(id);
                    }}
                  >
                    Удалить
                  </button>
                </div>
              </td>
            </tr>
          ))}
          {users.length === 0 && (
            <tr>
              <td colSpan={3}>Пользователей пока нет</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
