import { JSX, memo } from 'react';
import { Link } from 'react-router-dom';
import styles from './Styles.module.scss';

const SERVICES = [
  {
    name: 'Пользователи',
    link: '/users',
  },
  {
    name: 'Добавить пользователя',
    link: '/users/create',
  },
];

function MainComponent(): JSX.Element {
  return (
    <div className={styles.main}>
      <h2 className={styles.main__heading}>Главная</h2>
      {SERVICES.map(service => (
        <Link key={service.link} className={styles.main__service} to={service.link}>
          <span className={styles.main__service__title}>{service.name}</span>
        </Link>
      ))}
    </div>
  );
}

export const Main = memo(MainComponent);
