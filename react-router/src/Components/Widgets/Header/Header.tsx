import { JSX, memo } from 'react';
import styles from './Styles.module.scss';
import { Button } from '@/Components/UI/Button';
import { Link, useNavigate } from 'react-router-dom';

function HeaderComponent(): JSX.Element {
  const navigate = useNavigate();

  return (
    <header className={styles.header}>
      <Link className={styles.header__logo} to="/">
        React Router
      </Link>
      <div className={styles.header__accountBlock}>
        <Button size="s" color="blue" onClick={() => navigate('/login')}>
          Войти
        </Button>
      </div>
    </header>
  );
}

export const Header = memo(HeaderComponent);
