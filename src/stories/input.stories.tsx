import type { Meta, StoryObj } from '@storybook/react-vite';
import { Input } from '../components/Input';

const meta: Meta<typeof Input> = {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
  argTypes: {
    type: { control: 'select', options: ['text', 'email', 'password', 'search'] },
  },
};
export default meta;

type Story = StoryObj<typeof Input>;

export const GuestName: Story = {
  args: {
    label: 'Guest Name',
    placeholder: 'Enter full name',
    type: 'text',
    required: true,
  },
};

export const EmailAddress: Story = {
  args: {
    label: 'Email Address',
    placeholder: 'guest@example.com',
    type: 'email',
    helperText: 'Booking confirmation will be sent to this address.',
  },
};

export const Password: Story = {
  args: {
    label: 'Account Password',
    placeholder: 'Enter your password',
    type: 'password',
    required: true,
  },
};

export const SearchRooms: Story = {
  args: {
    placeholder: 'Search rooms, amenities…',
    type: 'search',
  },
};

export const WithValidationError: Story = {
  args: {
    label: 'Check-in Date',
    placeholder: 'YYYY-MM-DD',
    type: 'text',
    error: 'Check-in date cannot be in the past.',
    value: '2020-01-01',
  },
};

export const Disabled: Story = {
  args: {
    label: 'Room Number',
    placeholder: '---',
    type: 'text',
    disabled: true,
    value: '301 — Deluxe King',
    helperText: 'Room is assigned automatically.',
  },
};