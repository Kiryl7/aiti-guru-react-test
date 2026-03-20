import { Button, Group, Modal, NumberInput, Stack, TextInput } from '@mantine/core';
import { useForm } from '@mantine/form';
import type { AddProductPayload } from '@/types/product';

interface AddProductModalProps {
  opened: boolean;
  onClose: () => void;
  onSubmit: (values: AddProductPayload) => void;
}

export function AddProductModal({ opened, onClose, onSubmit }: AddProductModalProps) {
  const form = useForm<AddProductPayload>({
    initialValues: {
      title: '',
      price: 0,
      brand: '',
      sku: '',
    },
    validate: {
      title: (value) => (value.trim() ? null : 'Введите наименование'),
      price: (value) => (value > 0 ? null : 'Цена должна быть больше 0'),
      brand: (value) => (value.trim() ? null : 'Введите вендора'),
      sku: (value) => (value.trim() ? null : 'Введите артикул'),
    },
  });

  const handleSubmit = form.onSubmit((values) => {
    onSubmit({
      ...values,
      title: values.title.trim(),
      brand: values.brand.trim(),
      sku: values.sku.trim(),
    });

    form.reset();
    onClose();
  });

  return (
    <Modal opened={opened} onClose={onClose} title="Добавить товар" size="lg">
      <form onSubmit={handleSubmit}>
        <Stack gap="md">
          <TextInput label="Наименование" placeholder="Например, MacBook Pro 16" {...form.getInputProps('title')} />
          <NumberInput
            label="Цена"
            min={0}
            decimalScale={2}
            thousandSeparator=" "
            placeholder="0"
            {...form.getInputProps('price')}
          />
          <TextInput label="Вендор" placeholder="Apple" {...form.getInputProps('brand')} />
          <TextInput label="Артикул" placeholder="MBP-16-M4" {...form.getInputProps('sku')} />
          <Group justify="flex-end" mt="sm">
            <Button variant="default" onClick={onClose}>
              Отмена
            </Button>
            <Button type="submit">Добавить</Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  );
}
