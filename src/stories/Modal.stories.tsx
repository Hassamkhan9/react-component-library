import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Modal } from '../components/Modal';
import { Button } from '../components/Button';
import { Input } from '../components/Input';

const meta: Meta<typeof Modal> = {
  title: 'Components/Modal',
  component: Modal,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
  },
};
export default meta;

type Story = StoryObj<typeof Modal>;

const ModalDemo = ({
  title,
  size,
  children,
  footerContent,
}: {
  title: string;
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  footerContent?: React.ReactNode;
}) => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="primary" onClick={() => setOpen(true)}>Open Modal</Button>
      <Modal
        isOpen={open}
        onClose={() => setOpen(false)}
        title={title}
        size={size}
        footerContent={footerContent}
      >
        {children}
      </Modal>
    </>
  );
};

export const BookingConfirmation: Story = {
  render: () => (
    <ModalDemo
      title="Confirm Your Booking"
      size="md"
      footerContent={
        <>
          <Button variant="outline" size="md">Go Back</Button>
          <Button variant="primary" size="md">Confirm Booking</Button>
        </>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: 14 }}>
        <Row label="Room" value="Deluxe King — Room 301" />
        <Row label="Guest" value="Hassam Ul Islam" />
        <Row label="Check-in" value="10 April 2026" />
        <Row label="Check-out" value="14 April 2026" />
        <Row label="Nights" value="4" />
        <hr style={{ border: 'none', borderTop: '1px solid #D3D1C7' }} />
        <Row label="Total" value="SAR 3,400" />
        <p style={{ margin: 0, color: '#888780', fontSize: 12 }}>
          By confirming, you agree to our cancellation policy. Free cancellation up to 24 hours before check-in.
        </p>
      </div>
    </ModalDemo>
  ),
};

export const CancellationRequest: Story = {
  render: () => (
    <ModalDemo
      title="Cancel Reservation"
      size="sm"
      footerContent={
        <>
          <Button variant="ghost" size="md">Keep Reservation</Button>
          <Button variant="outline" size="md">Yes, Cancel</Button>
        </>
      }
    >
      <p style={{ margin: 0, fontSize: 14, color: '#444441', lineHeight: 1.6 }}>
        Are you sure you want to cancel reservation <strong>HTL-2026-004821</strong>?
        This action cannot be undone and a cancellation fee of <strong>SAR 200</strong> may apply.
      </p>
    </ModalDemo>
  ),
};

export const GuestCheckIn: Story = {
  render: () => (
    <ModalDemo
      title="Guest Check-In"
      size="lg"
      footerContent={
        <>
          <Button variant="outline" size="md">Save Draft</Button>
          <Button variant="primary" size="md">Complete Check-In</Button>
        </>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Input label="Full Name" placeholder="As shown on passport" type="text" required />
        <Input label="ID / Passport Number" placeholder="e.g. A12345678" type="text" required />
        <Input label="Email Address" placeholder="guest@example.com" type="email" />
        <Input label="Phone Number" placeholder="+966 5x xxx xxxx" type="text" />
      </div>
    </ModalDemo>
  ),
};

const Row = ({ label, value }: { label: string; value: string }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
    <span style={{ color: '#888780' }}>{label}</span>
    <span style={{ fontWeight: 500 }}>{value}</span>
  </div>
);