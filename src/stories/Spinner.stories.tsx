import type { Meta, StoryObj } from '@storybook/react-vite';
import { Spinner } from '../components/Spinner';

const meta: Meta<typeof Spinner> = {
  title: 'Components/Spinner',
  component: Spinner,
  tags: ['autodocs'],
  argTypes: {
    size:  { control: 'select', options: ['sm', 'md', 'lg'] },
    color: { control: 'color' },
  },
};
export default meta;

type Story = StoryObj<typeof Spinner>;

export const LoadingRooms: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <Spinner size="sm" />
      <span style={{ fontSize: 14, color: '#888780' }}>Loading available rooms…</span>
    </div>
  ),
};

export const ProcessingPayment: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, padding: '32px 0' }}>
      <Spinner size="lg" />
      <span style={{ fontSize: 14, color: '#888780' }}>Processing your payment…</span>
    </div>
  ),
};

export const AllSizes: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
        <Spinner size="sm" />
        <span style={{ fontSize: 11, color: '#888780' }}>sm</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
        <Spinner size="md" />
        <span style={{ fontSize: 11, color: '#888780' }}>md</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
        <Spinner size="lg" />
        <span style={{ fontSize: 11, color: '#888780' }}>lg</span>
      </div>
    </div>
  ),
};

export const CustomColour: Story = {
  args: {
    size: 'md',
    color: '#0F6E56',
  },
};