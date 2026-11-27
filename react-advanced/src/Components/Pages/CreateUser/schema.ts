import * as yup from 'yup';

export const createUserSchema = yup.object({
  surname: yup.string().trim().typeError('Фамилия должна быть строкой').required('Введите фамилию'),
  name: yup
    .string()
    .trim()
    .typeError('Имя должно быть строкой')
    .required('Введите имя')
    .min(2, 'Имя должно содержать не менее 2 символов')
    .max(50, 'Имя должно содержать не более 50 символов'),
  patronymic: yup
    .string()
    .trim()
    .typeError('Отчество должно быть строкой')
    .nonNullable('Отчество должно быть строкой')
    .optional(),
  email: yup
    .string()
    .trim()
    .typeError('Почта должна быть строкой')
    .required('Введите почту')
    .email('Введите корректную почту'),
  password: yup
    .string()
    .typeError('Пароль должен быть строкой')
    .required('Введите пароль')
    .min(10, 'Пароль должен содержать не менее 10 символов'),
});
