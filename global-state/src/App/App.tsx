import { ContextComponent } from '@/Components/Pages/ContextComponent';
import { ReduxComponent } from '@/Components/Pages/ReduxComponent';
import { UserContext } from '@/Contexts/UserContext';
import type { User } from '@/Models/User';
import { userStore } from '@/Stores/userStore';
import { Provider } from 'react-redux';
import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom';
import '../Styles/index.scss';
import styles from './Styles.module.scss';
import './Styles.scss';

const contextUser: User = { id: 'semyon', username: 'Semyon Zhuravlyov', role: 'admin' };

function AppComponent() {
  return (
    <Provider store={userStore}>
      <UserContext.Provider value={contextUser}>
        <BrowserRouter>
          <div className={styles.app}>
            <header className={styles.header}>
              <h1>Глобальное состояние</h1>
              <nav className={styles.nav} aria-label="Разделы">
                <NavLink to="/" end>
                  Redux
                </NavLink>
                <NavLink to="/context">React Context</NavLink>
              </nav>
            </header>
            <main>
              <Routes>
                <Route path="/" element={<ReduxComponent />} />
                <Route path="/context" element={<ContextComponent />} />
              </Routes>
            </main>
          </div>
        </BrowserRouter>
      </UserContext.Provider>
    </Provider>
  );
}

export const App = AppComponent;
