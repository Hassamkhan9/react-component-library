import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../components/Button';

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'outline', 'ghost'] },
    size:    { control: 'select', options: ['sm', 'md', 'lg'] },
  },
};
export default meta;

type Story = StoryObj<typeof Button>;

export const BookRoom: Story = {
  args: { variant: 'primary', size: 'md', children: 'Book Room' },
};

export const CancelReservation: Story = {
  args: { variant: 'outline', size: 'md', children: 'Cancel Reservation' },
};

export const ViewDetails: Story = {
  args: { variant: 'ghost', size: 'md', children: 'View Details' },
};

export const LoadingCheckout: Story = {
  args: { variant: 'primary', size: 'md', isLoading: true, children: 'Processing Payment' },
};

export const DisabledUnavailable: Story = {
  args: { variant: 'primary', size: 'md', isDisabled: true, children: 'Room Unavailable' },
};

export const FullWidthCheckIn: Story = {
  args: { variant: 'primary', size: 'lg', fullWidth: true, children: 'Confirm Check-In' },
};

export const AllSizes: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
      <Button size="sm" variant="primary">Small</Button>
      <Button size="md" variant="primary">Medium</Button>
      <Button size="lg" variant="primary">Large</Button>
    </div>
  ),
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
    </div>
  ),
};