import { useEffect, useState } from 'react';

export const KeyboardShortcut = () => {
  const [count, setCount] = useState(0);

  // useEffect подходит для подписки на события окна после монтирования компонента.
  // Функция очистки снимает подписку при размонтировании.
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape' && !event.repeat) {
        setCount(previousCount => previousCount + 1);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return <div>Нажатий Escape: {count}</div>;
};

// Для запросов и подписок использую useEffect.
// Для измерений DOM и коррекции положения до отрисовки использую useLayoutEffect.
