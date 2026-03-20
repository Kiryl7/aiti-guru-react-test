import { ActionIcon, Avatar, Badge, Group, Paper, Text } from '@mantine/core';
import { IconBell, IconMail, IconWorld } from '@tabler/icons-react';
import { useAuthStore } from '@/stores/auth.store';

export function AppShellHeader() {
  const user = useAuthStore((state) => state.user);

  return (
    <Paper withBorder p="md" radius="xl" style={{ background: 'rgba(255,255,255,0.92)' }}>
      <Group justify="space-between" wrap="nowrap">
        <div>
          <Text fw={700} size="lg">
            Товары
          </Text>
          <Text c="dimmed" size="sm">
            Панель управления каталогом
          </Text>
        </div>

        <Group gap="xs" wrap="nowrap">
          <ActionIcon variant="subtle" color="gray" size="lg" radius="xl">
            <IconWorld size={18} />
          </ActionIcon>
          <ActionIcon variant="subtle" color="gray" size="lg" radius="xl">
            <IconBell size={18} />
          </ActionIcon>
          <ActionIcon variant="subtle" color="gray" size="lg" radius="xl">
            <IconMail size={18} />
          </ActionIcon>

          <Group gap="sm" ml="sm" wrap="nowrap">
            <Avatar src={user?.image} radius="xl" />
            <div>
              <Text size="sm" fw={600}>
                {user?.firstName} {user?.lastName}
              </Text>
              <Badge variant="light" color="indigo">
                Senior React Test
              </Badge>
            </div>
          </Group>
        </Group>
      </Group>
    </Paper>
  );
}
