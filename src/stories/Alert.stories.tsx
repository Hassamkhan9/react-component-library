import type { Meta, StoryObj } from '@storybook/react-vite';
import { Alert } from '../components/Alert';

const meta: Meta<typeof Alert> = {
  title: 'Components/Alert',
  component: Alert,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['success', 'warning', 'danger', 'info'] },
  },
};
export default meta;

type Story = StoryObj<typeof Alert>;

export const BookingConfirmed: Story = {
  args: {
    variant: 'success',
    title: 'Booking Confirmed',
    message: 'Your reservation for Room 301 — Deluxe King has been confirmed. Check-in: 10 April 2026. A confirmation email has been sent to your address.',
  },
};

export const PaymentPending: Story = {
  args: {
    variant: 'warning',
    title: 'Payment Required',
    message: 'Your reservation is on hold. Please complete payment within 24 hours or your booking will be automatically cancelled.',
    onDismiss: () => alert('Dismissed'),
  },
};

export const ReservationCancelled: Story = {
  args: {
    variant: 'danger',
    title: 'Reservation Cancelled',
    message: 'Reservation HTL-2026-004821 has been cancelled. A refund of SAR 850 will be processed within 5–7 business days.',
    onDismiss: () => alert('Dismissed'),
  },
};

export const CheckOutReminder: Story = {
  args: {
    variant: 'info',
    title: 'Check-Out Tomorrow',
    message: 'Reminder: your check-out is scheduled for tomorrow, 14 April 2026 at 12:00 PM. Late check-out requests must be made before 10:00 AM.',
  },
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <Alert variant="success" title="Booking Confirmed" message="Room 301 is reserved for 4 nights." />
      <Alert variant="warning" title="Payment Required" message="Complete payment within 24 hours." />
      <Alert variant="danger"  title="Booking Failed"   message="Your card was declined. Please try again." />
      <Alert variant="info"    title="Early Check-In"   message="Early check-in from 10:00 AM is available for SAR 150." />
    </div>
  ),
};