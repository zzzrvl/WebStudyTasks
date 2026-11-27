import { Card } from '@layouts/Card';
import { useEffect, useRef } from 'react';
import styles from './Styles.module.scss';

export function AutoFocusInput() {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const input = inputRef.current;
    if (!input) return;

    input.focus();
    console.log('Компонент смонтирован');

    const logInput = () => console.log(input.value);

    input.addEventListener('input', logInput);
    return () => input.removeEventListener('input', logInput);
  }, []);

  useEffect(() => {
    let currentTitle = document.title;
    const observer = new MutationObserver(() => {
      if (document.title !== currentTitle) {
        currentTitle = document.title;
        console.log('Заголовок документа изменён:', currentTitle);
      }
    });

    observer.observe(document.head, { childList: true, characterData: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  function clearInput() {
    const input = inputRef.current;
    if (!input) return;

    if (input.value) {
      input.value = '';
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }
    input.focus();
  }

  return (
    <Card title="Поле с автофокусом">
      <input ref={inputRef} className={styles.input} placeholder="Введите текст" aria-label="Введите текст" />
      <div className={styles.actions}>
        <button type="button" onClick={clearInput}>
          Очистить
        </button>
        <button type="button" onClick={() => window.alert(inputRef.current?.value ?? '')}>
          Показать сообщение
        </button>
      </div>
    </Card>
  );
}
