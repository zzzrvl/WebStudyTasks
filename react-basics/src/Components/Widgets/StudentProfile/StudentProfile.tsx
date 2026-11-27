import styles from './Styles.module.scss';

interface StudentProfileProps {
  name: string;
  surname: string;
  age: number;
  email?: string;
  status: string;
  avatar: string;
}

export function StudentProfile({ name, surname, age, email, status, avatar }: StudentProfileProps) {
  return (
    <div className={styles.studentProfile}>
      <img className={styles.avatar} src={avatar} alt={`Аватар: ${name} ${surname}`} width={64} height={64} />
      <div className={styles.details}>
        <h3>
          {name} {surname}
        </h3>
        <p>Возраст: {age}</p>
        <p>Статус: {status}</p>
        {email && <p>Email: {email}</p>}
      </div>
    </div>
  );
}
