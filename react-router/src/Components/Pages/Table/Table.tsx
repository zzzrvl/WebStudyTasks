import { memo } from 'react';
import { Link } from 'react-router-dom';
import styles from './Styles.module.scss';

const STUDENTS = [
  {
    id: 1,
    name: 'Иванов Иван Иванович',
    group: 'ИВТ-21',
    direction: 'Информационные технологии',
  },
  {
    id: 2,
    name: 'Петров Петр Петрович',
    group: 'ИВТ-21',
    direction: 'Информационные технологии',
  },
  {
    id: 3,
    name: 'Сидоров Сидор Сидорович',
    group: 'ИВТ-21',
    direction: 'Информационные технологии',
  },
];

function TableComponent() {
  return (
    <div className={styles.table}>
      <div className={styles.table__line}>
        <div className={styles.table__title}>
          <p>ФИО</p>
        </div>
        <div className={styles.table__title}>
          <p>Группа</p>
        </div>
        <div className={styles.table__title}>
          <p>Направление подготовки</p>
        </div>
      </div>
      {STUDENTS.map(student => (
        <Link className={`${styles.table__line} ${styles.table__row}`} key={student.id} to={`/users/${student.id}`}>
          <div className={styles.table__item}>{student.name}</div>
          <div className={styles.table__item}>{student.group}</div>
          <div className={styles.table__item}>{student.direction}</div>
        </Link>
      ))}
    </div>
  );
}

export const Table = memo(TableComponent);
