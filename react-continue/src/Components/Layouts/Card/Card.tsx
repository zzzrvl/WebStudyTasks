import classNames from 'classnames';
import type { ReactNode } from 'react';
import styles from './Styles.module.scss';

interface CardProps {
  title: string;
  children: ReactNode;
  isHighlighted?: boolean;
}

export function Card({ title, children, isHighlighted = false }: CardProps) {
  return (
    <div className={classNames(styles.card, isHighlighted ? styles.highlighted : styles.standard)}>
      <h3 className={styles.title}>{title}</h3>
      <div className={styles.content}>{children}</div>
    </div>
  );
}
