import styles from './Styles.module.scss';

interface TaskCardProps {
  title: string;
  subtitle: string;
  comment?: string;
}

export function TaskCard({ title, subtitle, comment }: TaskCardProps) {
  return (
    <div className={styles.taskCard}>
      <h3>{title}</h3>
      <p>{subtitle}</p>
      {comment && <p className={styles.comment}>Комментарий: {comment}</p>}
    </div>
  );
}
