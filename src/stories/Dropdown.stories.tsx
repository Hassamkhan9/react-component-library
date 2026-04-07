import type { Meta, StoryObj } from '@storybook/react-vite';
import { Dropdown } from '../components/Dropdown';
import { Button } from '../components/Button';

const meta: Meta<typeof Dropdown> = {
  title: 'Components/Dropdown',
  component: Dropdown,
  tags: ['autodocs'],
};
export default meta;

type Story = StoryObj<typeof Dropdown>;

const EditIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
);

const TrashIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6l-1 14H6L5 6"/>
    <path d="M10 11v6M14 11v6"/>
    <path d="M9 6V4h6v2"/>
  </svg>
);

const EyeIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
);

export const ReservationActions: Story = {
  args: {
    trigger: <Button variant="outline" size="sm">Actions ▾</Button>,
    items: [
      { label: 'View Reservation',    icon: <EyeIcon />,   onClick: () => alert('View') },
      { label: 'Edit Details',        icon: <EditIcon />,  onClick: () => alert('Edit') },
      { label: 'Cancel Reservation',  icon: <TrashIcon />, onClick: () => alert('Cancel') },
    ],
  },
};

export const RoomStatusMenu: Story = {
  args: {
    trigger: <Button variant="secondary" size="sm">Set Status ▾</Button>,
    items: [
      { label: 'Mark as Available',     onClick: () => alert('Available') },
      { label: 'Mark as Occupied',      onClick: () => alert('Occupied') },
      { label: 'Mark as Maintenance',   onClick: () => alert('Maintenance'), isDisabled: true },
      { label: 'Mark as Out of Order',  onClick: () => alert('Out of Order') },
    ],
  },
};

export const GuestProfileMenu: Story = {
  args: {
    trigger: (
      <div style={{
        width: 36, height: 36, borderRadius: '50%',
        background: '#534AB7', color: '#fff',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 13, fontWeight: 600, cursor: 'pointer',
      }}>
        HU
      </div>
    ),
    items: [
      { label: 'My Profile',        onClick: () => alert('Profile') },
      { label: 'My Reservations',   onClick: () => alert('Reservations') },
      { label: 'Settings',          onClick: () => alert('Settings') },
      { label: 'Sign Out',          onClick: () => alert('Sign Out') },
    ],
  },
};