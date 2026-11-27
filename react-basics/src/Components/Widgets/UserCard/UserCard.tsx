import styles from './Styles.module.scss';

interface UserCardProps {
  name: string;
  age: number;
  email: string;
  isStudent: boolean;
}

export function UserCard({ name, age, email, isStudent }: UserCardProps) {
  return (
    <div className={styles.userCard}>
      <h3>{name}</h3>
      <p>Возраст: {age}</p>
      <p>Email: {email}</p>
      <p>{isStudent ? 'Студент' : 'Не студент'}</p>
    </div>
  );
}
