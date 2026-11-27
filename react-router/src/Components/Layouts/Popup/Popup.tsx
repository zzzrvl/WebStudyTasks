import { memo } from 'react';
import styles from './Styles.module.scss';

const PopupComponent = ({
  children,
  onClose,
  displayCloseButton,
  radius,
}: {
  children: React.ReactNode;
  onClose?: () => void;
  displayCloseButton?: boolean;
  radius?: number;
}) => {
  return (
    <div className={styles.container}>
      <div className={styles.container__content} style={{ borderRadius: radius }}>
        {displayCloseButton && onClose && (
          <button className={styles.container__close} type="button" aria-label="Закрыть" onClick={onClose}>
            ×
          </button>
        )}
        {children}
      </div>
    </div>
  );
};

export const Popup = memo(PopupComponent);
