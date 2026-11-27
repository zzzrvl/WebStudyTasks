import classNames from 'classnames';
import { memo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styles from './LeftLinks.module.scss';

type LeftLinksComponentProps = {
  links: { name: string; link: string }[];
};

function LeftLinksComponent({ links }: LeftLinksComponentProps) {
  const { pathname } = useLocation();
  const currentPath = pathname.replace(/\/+$/, '').toLowerCase();

  return (
    <nav className={styles.container} aria-label="Разделы">
      <ul className={styles.container__links}>
        {links.map(({ name, link }) => {
          const isActive = link.replace(/\/+$/, '').toLowerCase() === currentPath;

          return (
            <li key={link}>
              <Link
                to={link}
                className={classNames(styles.container__link, { [styles.container__link_active]: isActive })}
                aria-current={isActive ? 'page' : undefined}
              >
                {name}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export const LeftLinks = memo(LeftLinksComponent);
