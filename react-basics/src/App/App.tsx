import { Greeting } from '@widgets/Greeting';
import { StudentProfile } from '@widgets/StudentProfile';
import { TaskCard } from '@widgets/TaskCard';
import { UserCard } from '@widgets/UserCard';
import '../Styles/index.scss';
import styles from './Styles.module.scss';

function AppComponent() {
  return (
    <main className={styles.page}>
      <Greeting />

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Пользователи</h2>
        <div className={styles.cards}>
          <UserCard name="Анна Волкова" age={20} email="anna@example.com" isStudent={true} />
          <UserCard name="Михаил Орлов" age={27} email="mikhail@example.com" isStudent={false} />
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Задачи</h2>
        <div className={styles.cards}>
          <TaskCard
            title="Собрать карточки"
            subtitle="Создать компоненты и передать им пропсы."
            comment="Проверить оба значения isStudent."
          />
          <TaskCard title="Проверить страницу" subtitle="Открыть приложение и проверить отображение карточек." />
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Профили студентов</h2>
        <div className={styles.cards}>
          <StudentProfile name="Semyon" surname="Zhuravlyov" age={19} status="Студент" avatar="/semyon-avatar.png" />
          <StudentProfile
            name="Анна"
            surname="Волкова"
            age={20}
            email="anna@example.com"
            status="Студентка"
            avatar="/anna-avatar.png"
          />
        </div>
      </section>
    </main>
  );
}

export const App = AppComponent;
