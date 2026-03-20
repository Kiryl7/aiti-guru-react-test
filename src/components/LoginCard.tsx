import {
  Anchor,
  Box,
  Button,
  Checkbox,
  Paper,
  PasswordInput,
  Stack,
  Text,
  TextInput,
  ThemeIcon,
} from '@mantine/core';
import { useForm } from '@mantine/form';
import { IconLock } from '@tabler/icons-react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAuthStore } from '@/stores/auth.store';
import { DUMMY_CREDENTIALS } from '@/utils/constants';
import { HttpError } from '@/api/http';

interface LoginFormValues {
  username: string;
  password: string;
  remember: boolean;
}

export function LoginCard() {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);
  const [error, setError] = useState<string>('');

  const form = useForm<LoginFormValues>({
    initialValues: {
      username: DUMMY_CREDENTIALS.username,
      password: DUMMY_CREDENTIALS.password,
      remember: true,
    },
    validate: {
      username: (value) => (value.trim() ? null : 'Введите логин'),
      password: (value) => (value.trim() ? null : 'Введите пароль'),
    },
  });

  const handleSubmit = form.onSubmit(async (values) => {
    setError('');

    try {
      await login(values.username.trim(), values.password.trim(), values.remember);
      navigate('/products', { replace: true });
    } catch (err) {
      if (err instanceof HttpError) {
        setError(err.message);
        return;
      }

      setError('Не удалось авторизоваться. Попробуйте снова.');
    }
  });

  return (
    <Paper
      withBorder
      p={32}
      radius={28}
      shadow="xl"
      style={{
        width: 420,
        background: 'rgba(255,255,255,0.98)',
        borderColor: 'rgba(226, 232, 240, 0.9)',
      }}
    >
      <Stack gap="xl">
        <Stack gap={10} align="center">
          <ThemeIcon size={48} radius="xl" variant="light" color="indigo">
            <IconLock size={24} />
          </ThemeIcon>
          <Box ta="center">
            <Text fw={800} size="32px" lh={1.1}>
              Добро пожаловать!
            </Text>
            <Text c="dimmed" size="sm" mt={8}>
              Пожалуйста, авторизуйтесь
            </Text>
          </Box>
        </Stack>

        <form onSubmit={handleSubmit}>
          <Stack gap="md">
            <TextInput
              label="Логин"
              placeholder="Введите username"
              autoComplete="username"
              {...form.getInputProps('username')}
            />
            <PasswordInput
              label="Пароль"
              placeholder="Введите пароль"
              autoComplete="current-password"
              {...form.getInputProps('password')}
            />
            <Checkbox
              label="Запомнить данные"
              size="sm"
              {...form.getInputProps('remember', { type: 'checkbox' })}
            />
            {error ? (
              <Text c="red" size="sm">
                {error}
              </Text>
            ) : null}
            <Button type="submit" size="md" fullWidth>
              Войти
            </Button>
          </Stack>
        </form>

        <Stack gap={6} align="center">
          <Text size="sm" c="dimmed">
            Тестовые данные: {DUMMY_CREDENTIALS.username} / {DUMMY_CREDENTIALS.password}
          </Text>
          <Text size="sm" c="dimmed">
            Нет аккаунта?{' '}
            <Anchor component="button" type="button" fw={600}>
              Создать
            </Anchor>
          </Text>
        </Stack>
      </Stack>
    </Paper>
  );
}
