import { Box, Center } from '@mantine/core';
import { LoginCard } from '@/components/LoginCard';

export function LoginPage() {
  return (
    <Center mih="100vh" px="md">
      <Box
        style={{
          position: 'absolute',
          inset: 24,
          borderRadius: 32,
          background: 'rgba(255, 255, 255, 0.55)',
          border: '1px solid rgba(226, 232, 240, 0.7)',
          zIndex: 0,
        }}
      />
      <Box style={{ position: 'relative', zIndex: 1 }}>
        <LoginCard />
      </Box>
    </Center>
  );
}
