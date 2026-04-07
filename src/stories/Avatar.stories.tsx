import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar } from '../components/Avatar';

const meta: Meta<typeof Avatar> = {
  title: 'Components/Avatar',
  component: Avatar,
  tags: ['autodocs'],
  argTypes: {
    size:   { control: 'select', options: ['xs', 'sm', 'md', 'lg', 'xl'] },
    status: { control: 'select', options: ['online', 'offline', 'away', undefined] },
  },
};
export default meta;

type Story = StoryObj<typeof Avatar>;

export const GuestWithImage: Story = {
  args: {
    src: 'https://i.pravatar.cc/150?u=hassam',
    name: 'Hassam Ul Islam',
    size: 'md',
    status: 'online',
  },
};

export const GuestInitials: Story = {
  args: {
    name: 'Fatima Al-Rashidi',
    size: 'md',
    status: 'away',
  },
};

export const OfflineStaff: Story = {
  args: {
    name: 'Ahmed Mansouri',
    size: 'lg',
    status: 'offline',
  },
};

export const AllSizes: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <Avatar name="Sara Khan" size="xs" />
      <Avatar name="Omar Nasser" size="sm" />
      <Avatar name="Laila Haddad" size="md" />
      <Avatar name="Khaled Badr" size="lg" />
      <Avatar name="Nour Saleh" size="xl" />
    </div>
  ),
};

export const StaffOnlineStatus: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 20 }}>
      {[
        { name: 'Front Desk',   status: 'online'  as const },
        { name: 'Concierge',    status: 'away'    as const },
        { name: 'Housekeeping', status: 'offline' as const },
      ].map(({ name, status }) => (
        <div key={name} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
          <Avatar name={name} size="md" status={status} />
          <span style={{ fontSize: 12, color: '#888780' }}>{name}</span>
          <span style={{ fontSize: 11, color: status === 'online' ? '#0F6E56' : status === 'away' ? '#854F0B' : '#888780' }}>
            {status}
          </span>
        </div>
      ))}
    </div>
  ),
};