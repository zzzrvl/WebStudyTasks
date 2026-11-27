import { JSX, memo, useEffect, useId, useRef } from 'react';
import styles from './Styles.module.scss';
import cn from 'classnames';

type InputProps = (
  | {
      type: 'number';
      onChange: (value: number | null) => void;
      value: number | null;
    }
  | {
      type: 'text' | 'search' | 'date' | 'password';
      value: string | null;
      onChange: (value: string) => void;
    }
) & {
  placeholder?: string;
  className?: string;
  label?: string;
  pseudoContent?: string;
  name?: string;
  disabled?: boolean;
  error?: string;
  isRequired?: boolean;
};

function InputComponent({
  type,
  value,
  placeholder,
  onChange,
  className,
  label,
  pseudoContent,
  disabled,
  isRequired,
  name,
  error,
}: InputProps): JSX.Element {
  const inputId = useId();
  const errorId = `${inputId}-error`;
  const inputRef = useRef<HTMLInputElement>(null);
  const changeValue = (value: string) => {
    if (type === 'number') {
      onChange(value === '' ? null : Number(value));
    } else {
      onChange(value);
    }
  };

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      inputRef.current?.blur();
      e.stopPropagation();
    };

    const input = inputRef.current;
    if (input && type === 'number') {
      input.addEventListener('wheel', handleWheel);
      return () => {
        input.removeEventListener('wheel', handleWheel);
      };
    }
  }, [type]);

  return (
    <div>
      {(label || disabled) && (
        <div className={styles.input__labelBlock}>
          <label htmlFor={inputId} className={styles.input__label}>
            {label || placeholder}
          </label>
          {isRequired && (
            <span className={styles.input__required} aria-hidden="true">
              *
            </span>
          )}
        </div>
      )}
      <div
        style={pseudoContent ? ({ '--pseudoContent': `"${pseudoContent}"` } as React.CSSProperties) : {}}
        className={cn(styles.input, className, error && styles.input_error, type === 'number' && styles.input_number)}
      >
        <input
          id={inputId}
          disabled={disabled}
          ref={inputRef}
          name={name}
          placeholder={placeholder}
          className={cn(styles.input__input)}
          type={type}
          aria-required={isRequired}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          value={value !== null ? value : ''}
          onChange={e => changeValue(e.target.value)}
        />
      </div>
      {error && (
        <p id={errorId} className={styles.input__error}>
          {error}
        </p>
      )}
    </div>
  );
}

export const Input = memo(InputComponent);
