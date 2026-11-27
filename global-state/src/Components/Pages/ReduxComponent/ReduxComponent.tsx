import { useAppDispatch, useAppSelector } from '@/Hooks/useAppDispatch';
import { addUser, removeUser, toggleUserRole } from '@/Reducers/UserReducer';
import { Button } from '@ui/Button';
import { Table } from '@widgets/Table/Table';
import styles from './Styles.module.scss';

export function ReduxComponent() {
  const users = useAppSelector(state => state.users);
  const dispatch = useAppDispatch();

  return (
    <section className={styles.reduxComponent}>
      <div className={styles.toolbar}>
        <h2>Пользователей в системе: {users.length}</h2>
        <Button type="button" size="ss" onClick={() => dispatch(addUser())}>
          Добавить пользователя
        </Button>
      </div>
      <Table
        users={users}
        onToggleRole={id => dispatch(toggleUserRole(id))}
        onRemove={id => dispatch(removeUser(id))}
      />
    </section>
  );
}
