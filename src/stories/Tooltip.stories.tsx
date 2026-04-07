import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tooltip } from '../components/Tooltip';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';

const meta: Meta<typeof Tooltip> = {
  title: 'Components/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
  argTypes: {
    position: { control: 'select', options: ['top', 'right', 'bottom', 'left'] },
  },
};
export default meta;

type Story = StoryObj<typeof Tooltip>;

export const BookNowHint: Story = {
  args: {
    content: 'Free cancellation up to 24 hours before check-in',
    position: 'top',
    delay: 200,
    children: <Button variant="primary" size="md">Book Now</Button>,
  },
};

export const RoomStatusDot: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 20, padding: '32px 0' }}>
      <Tooltip content="Room is clean and available for check-in" position="top">
        <Badge dot variant="success" />
      </Tooltip>
      <Tooltip content="Guest currently in room" position="top">
        <Badge dot variant="danger" />
      </Tooltip>
      <Tooltip content="Under maintenance — available tomorrow" position="top">
        <Badge dot variant="warning" />
      </Tooltip>
    </div>
  ),
};

export const AllPositions: Story = {
  render: () => (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 32, padding: '48px 0' }}>
      <Tooltip content="Top tooltip" position="top">
        <Button variant="outline" size="sm">Top</Button>
      </Tooltip>
      <Tooltip content="Right tooltip" position="right">
        <Button variant="outline" size="sm">Right</Button>
      </Tooltip>
      <Tooltip content="Bottom tooltip" position="bottom">
        <Button variant="outline" size="sm">Bottom</Button>
      </Tooltip>
      <Tooltip content="Left tooltip" position="left">
        <Button variant="outline" size="sm">Left</Button>
      </Tooltip>
    </div>
  ),
};

export const WithDelay: Story = {
  args: {
    content: 'Shows after 800ms — for secondary info',
    position: 'top',
    delay: 800,
    children: <Button variant="ghost" size="sm">Hover me (slow)</Button>,
  },
};