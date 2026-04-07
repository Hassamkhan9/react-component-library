import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';


const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
  argTypes: {
    padding: { control: 'select', options: ['sm', 'md', 'lg'] },
  },
};
export default meta;

type Story = StoryObj<typeof Card>;

export const RoomListing: Story = {
  args: {
    title: 'Deluxe King Room',
    subtitle: 'Floor 3 · Sea view · Up to 2 guests',
    padding: 'md',
    children: (
      <p style={{ margin: 0, fontSize: 14, color: '#888780', lineHeight: 1.6 }}>
        Spacious room with a king bed, marble bathroom, Nespresso machine,
        and a private balcony overlooking the Red Sea.
      </p>
    ),
    footer: (
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontWeight: 600, fontSize: 18 }}>SAR 850 <span style={{ fontWeight: 400, fontSize: 13, color: '#888780' }}>/ night</span></span>
        <Button variant="primary" size="sm">Book Now</Button>
      </div>
    ),
  },
};

// Helper component used only inside these stories
const Row = ({ label, value }: { label: string; value: string }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
    <span style={{ color: '#888780' }}>{label}</span>
    <span style={{ fontWeight: 500 }}>{value}</span>
  </div>
);

export const ClickableAmenity: Story = {
  args: {
    title: 'Infinity Pool',
    subtitle: 'Open daily 07:00 – 22:00',
    padding: 'md',
    isClickable: true,
    children: (
      <p style={{ margin: 0, fontSize: 14, color: '#888780' }}>
        Rooftop pool with panoramic views. Complimentary for hotel guests.
      </p>
    ),
  },
};

export const ReservationSummary: Story = {
  args: {
    title: 'Your Reservation',
    subtitle: 'Booking ref: HTL-2026-004821',
    padding: 'lg',
    children: (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 14 }}>
        <Row label="Guest" value="Hassam Ul Islam" />
        <Row label="Room" value="Deluxe King · Room 301" />
        <Row label="Check-in" value="10 April 2026" />
        <Row label="Check-out" value="14 April 2026" />
        <Row label="Total" value="SAR 3,400" />
      </div>
    ),
    footer: (
      <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
        <Button variant="outline" size="sm">Cancel</Button>
        <Button variant="primary" size="sm">Download Receipt</Button>
      </div>
    ),
  },
};

export const SmallPadding: Story = {
  args: {
    title: 'Room Cleaning Status',
    padding: 'sm',
    children: (
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
        <Badge variant="success">Ready</Badge>
        <span style={{ color: '#888780' }}>Last cleaned at 13:45</span>
      </div>
    ),
  },
};

// Helper component used only inside these stories
//