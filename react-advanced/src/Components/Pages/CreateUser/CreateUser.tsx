import { Button } from '@ui/Button';
import { Input } from '@ui/Input';
import { yupResolver } from '@hookform/resolvers/yup';
import { Controller, useForm } from 'react-hook-form';
import type { InferType } from 'yup';
import { createUserSchema } from './schema';
import styles from './Styles.module.scss';

const fields = [
  { name: 'surname', label: 'Фамилия', type: 'text', required: true },
  { name: 'name', label: 'Имя', type: 'text', required: true },
  { name: 'patronymic', label: 'Отчество', type: 'text', required: false },
  { name: 'email', label: 'Почта', type: 'text', required: true },
  { name: 'password', label: 'Пароль', type: 'password', required: true },
] as const;

export function CreateUser() {
  const form = useForm({
    resolver: yupResolver(createUserSchema),
    defaultValues: { surname: '', name: '', patronymic: '', email: '', password: '' },
  });

  function onSubmit(data: InferType<typeof createUserSchema>) {
    console.log(data);
  }

  return (
    <main className={styles.page}>
      <form className={styles.form} onSubmit={form.handleSubmit(onSubmit)} noValidate>
        <h1 className={styles.title}>Создание пользователя</h1>
        {fields.map(({ name, label, type, required }) => (
          <Controller
            key={name}
            name={name}
            control={form.control}
            render={({ field, fieldState }) => (
              <Input
                name={field.name}
                label={label}
                type={type}
                value={field.value ?? ''}
                onChange={field.onChange}
                isRequired={required}
                error={fieldState.error?.message}
              />
            )}
          />
        ))}
        <Button type="submit" size="s" color="blue" fullWidth>
          Создать пользователя
        </Button>
      </form>
    </main>
  );
}
