import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from '../components/Badge';

const meta: Meta<typeof Badge> = {
  title: 'Components/Badge',
  component: Badge,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['success', 'warning', 'danger', 'info', 'neutral'] },
    size:    { control: 'select', options: ['sm', 'md'] },
  },
};
export default meta;

type Story = StoryObj<typeof Badge>;

export const ReservationConfirmed: Story = {
  args: { variant: 'success', children: 'Confirmed' },
};

export const PendingPayment: Story = {
  args: { variant: 'warning', children: 'Pending Payment' },
};

export const Cancelled: Story = {
  args: { variant: 'danger', children: 'Cancelled' },
};

export const CheckedIn: Story = {
  args: { variant: 'info', children: 'Checked In' },
};

export const Completed: Story = {
  args: { variant: 'neutral', children: 'Completed' },
};

export const WithRemove: Story = {
  args: {
    variant: 'info',
    children: 'Sea View',
    onRemove: () => alert('Filter removed'),
  },
};

export const DotStatuses: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13 }}>
        <Badge dot variant="success" /> Available
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13 }}>
        <Badge dot variant="danger" /> Occupied
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13 }}>
        <Badge dot variant="warning" /> Maintenance
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13 }}>
        <Badge dot variant="neutral" /> Reserved
      </div>
    </div>
  ),
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      <Badge variant="success">Confirmed</Badge>
      <Badge variant="warning">Pending</Badge>
      <Badge variant="danger">Cancelled</Badge>
      <Badge variant="info">Checked In</Badge>
      <Badge variant="neutral">Completed</Badge>
    </div>
  ),
};