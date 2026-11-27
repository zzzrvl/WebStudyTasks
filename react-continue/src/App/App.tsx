import { Card } from '@layouts/Card';
import { AutoFocusInput } from '@widgets/AutoFocusInput';
import { Login } from '@widgets/Login';
import { UserList } from '@widgets/UserList';
import '../Styles/index.scss';
import styles from './Styles.module.scss';

const users = [
  { id: 1, name: 'Анна Волкова', age: 20, city: 'Екатеринбург' },
  { id: 2, name: 'Михаил Орлов', age: 27, city: 'Пермь' },
  { id: 3, name: 'Мария Котова', age: 22, city: 'Тюмень' },
];

function AppComponent() {
  return (
    <main className={styles.page}>
      <h1 className={styles.title}>React. Продолжение</h1>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Формы</h2>
        <div className={styles.cards}>
          <AutoFocusInput />
          <Login />
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Примеры карточек</h2>
        <div className={styles.cards}>
          <Card title="Текст">
            <p>Карточка принимает содержимое через пропс children.</p>
          </Card>
          <Card title="Список" isHighlighted>
            <ul className={styles.exampleList}>
              <li>Компоненты</li>
              <li>Пропсы</li>
              <li>Состояние</li>
            </ul>
          </Card>
          <Card title="Изображение">
            <img
              className={styles.exampleImage}
              src="/card-example.png"
              alt="Аватар с инициалами АВ"
              width={64}
              height={64}
            />
          </Card>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Список пользователей</h2>
        <UserList users={users} />
      </section>
    </main>
  );
}

export const App = AppComponent;
