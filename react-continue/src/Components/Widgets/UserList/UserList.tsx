import { Card } from '@layouts/Card';
import styles from './Styles.module.scss';

interface User {
  id: number;
  name: string;
  age: number;
  city: string;
}

interface UserListProps {
  users: User[];
}

export function UserList({ users }: UserListProps) {
  return (
    <ul className={styles.userList}>
      {users.map(user => (
        <li key={user.id}>
          <Card title={user.name}>
            <p>Возраст: {user.age}</p>
            <p>Город: {user.city}</p>
          </Card>
        </li>
      ))}
    </ul>
  );
}
