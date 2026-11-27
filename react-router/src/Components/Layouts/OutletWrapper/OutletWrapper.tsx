import { Header } from '@widgets/Header';
import { LeftLinks } from '@widgets/LeftLinks/LeftLinks';
import { matchPath, Outlet, useLocation } from 'react-router-dom';
import styles from './Styles.module.scss';

export function OutletWrapper() {
  const { pathname } = useLocation();
  const isUserPage = matchPath('/users/:userId', pathname) && !matchPath('/users/create', pathname);
  const links = [
    { name: 'Главная', link: '/' },
    { name: 'Пользователи', link: '/users' },
    { name: 'Добавить пользователя', link: '/users/create' },
    { name: 'Карточка пользователя', link: isUserPage ? pathname : '/users/1' },
  ];

  return (
    <div className={styles.layout}>
      <Header />
      <div className={styles.body}>
        <LeftLinks links={links} />
        <main className={styles.content}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
