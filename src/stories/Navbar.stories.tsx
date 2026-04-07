import type { Meta, StoryObj } from '@storybook/react-vite';
import { Navbar } from '../components/Navbar';
import { Button } from '../components/Button';

const meta: Meta<typeof Navbar> = {
  title: 'Components/Navbar',
  component: Navbar,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
};
export default meta;

type Story = StoryObj<typeof Navbar>;

const hotelLinks = [
  { label: 'Rooms & Suites', href: '/rooms' },
  { label: 'Dining',         href: '/dining' },
  { label: 'Spa & Wellness', href: '/spa' },
  { label: 'Offers',         href: '/offers' },
  { label: 'Contact',        href: '/contact' },
];

const HotelLogo = () => (
  <div style={{ fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 18, color: '#534AB7', letterSpacing: '0.04em' }}>
    THE GRAND
  </div>
);

export const GuestNavbar: Story = {
  args: {
    logo: <HotelLogo />,
    links: hotelLinks,
    rightContent: (
      <div style={{ display: 'flex', gap: 8 }}>
        <Button variant="ghost" size="sm">Sign In</Button>
        <Button variant="primary" size="sm">Book Now</Button>
      </div>
    ),
  },
};

export const StaffNavbar: Story = {
  args: {
    logo: <HotelLogo />,
    links: [
      { label: 'Dashboard',    href: '/admin' },
      { label: 'Reservations', href: '/admin/reservations' },
      { label: 'Rooms',        href: '/admin/rooms' },
      { label: 'Guests',       href: '/admin/guests' },
      { label: 'Reports',      href: '/admin/reports' },
    ],
    rightContent: (
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ fontSize: 13, color: '#888780' }}>Front Desk</span>
        <Button variant="outline" size="sm">Log Out</Button>
      </div>
    ),
  },
};

export const MinimalLogoOnly: Story = {
  args: {
    logo: <HotelLogo />,
    links: [],
  },
};