import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Table } from '../components/Table';
import { Badge } from '../components/Badge';

const meta: Meta<typeof Table> = {
  title: 'Components/Table',
  component: Table,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
};
export default meta;

type Story = StoryObj<typeof Table>;

const reservationColumns = [
  { header: 'Guest Name',  accessor: 'guestName',  isSortable: true },
  { header: 'Room',        accessor: 'room',        isSortable: true },
  { header: 'Check-in',    accessor: 'checkIn',     isSortable: true },
  { header: 'Check-out',   accessor: 'checkOut',    isSortable: true },
  { header: 'Status',      accessor: 'status' },
  { header: 'Total (SAR)', accessor: 'total',       isSortable: true },
];

const reservationData = [
  { guestName: 'Hassam Ul Islam',    room: '301 – Deluxe King',    checkIn: '10 Apr 2026', checkOut: '14 Apr 2026', status: 'Confirmed', total: '3,400' },
  { guestName: 'Fatima Al-Rashidi',  room: '201 – Superior Double', checkIn: '11 Apr 2026', checkOut: '13 Apr 2026', status: 'Checked In', total: '1,800' },
  { guestName: 'Omar Nasser',        room: '401 – Junior Suite',    checkIn: '09 Apr 2026', checkOut: '12 Apr 2026', status: 'Completed', total: '5,100' },
  { guestName: 'Sara Al-Otaibi',     room: '102 – Standard Single', checkIn: '12 Apr 2026', checkOut: '15 Apr 2026', status: 'Confirmed', total: '1,275' },
  { guestName: 'Ahmed Mansouri',     room: '502 – Presidential',    checkIn: '08 Apr 2026', checkOut: '10 Apr 2026', status: 'Completed', total: '12,000' },
  { guestName: 'Laila Haddad',       room: '302 – Deluxe King',    checkIn: '15 Apr 2026', checkOut: '18 Apr 2026', status: 'Pending',  total: '2,550' },
  { guestName: 'Khaled Al-Zahrawi',  room: '203 – Superior Double', checkIn: '13 Apr 2026', checkOut: '14 Apr 2026', status: 'Cancelled', total: '850' },
  { guestName: 'Nour Saleh',         room: '402 – Executive Suite', checkIn: '16 Apr 2026', checkOut: '20 Apr 2026', status: 'Confirmed', total: '9,200' },
];

const statusVariant = (status: string) => {
  if (status === 'Confirmed')  return 'info';
  if (status === 'Checked In') return 'success';
  if (status === 'Completed')  return 'neutral';
  if (status === 'Cancelled')  return 'danger';
  if (status === 'Pending')    return 'warning';
  return 'neutral';
};

// Render status column with Badge
const columnsWithBadge = reservationColumns.map(col =>
  col.accessor === 'status'
    ? { ...col, cell: (val: string) => <Badge variant={statusVariant(val) as any}>{val}</Badge> }
    : col
);

export const ReservationsDashboard: Story = {
  render: () => (
    <Table
      columns={reservationColumns}
      data={reservationData}
      onRowClick={row => alert(`Selected: ${row.guestName}`)}
    />
  ),
};

export const LoadingState: Story = {
  render: () => (
    <Table
      columns={reservationColumns}
      data={[]}
      isLoading={true}
    />
  ),
};

export const EmptyState: Story = {
  render: () => (
    <Table
      columns={reservationColumns}
      data={[]}
      emptyMessage="No reservations found for the selected date range."
    />
  ),
};

export const WithPagination: Story = {
  render: () => {
    const PAGE_SIZE = 3;
    const [page, setPage] = useState(1);
    const start = (page - 1) * PAGE_SIZE;
    const pageData = reservationData.slice(start, start + PAGE_SIZE);

    return (
      <Table
        columns={reservationColumns}
        data={pageData}
        pagination={{
          page,
          pageSize: PAGE_SIZE,
          total: reservationData.length,
          onChange: setPage,
        }}
        onRowClick={row => alert(`Selected: ${row.guestName}`)}
      />
    );
  },
};

export const SortableColumns: Story = {
  render: () => (
    <div>
      <p style={{ fontSize: 13, color: '#888780', marginBottom: 12 }}>
        Click column headers to sort. Guest Name, Room, Check-in, Check-out, and Total are all sortable.
      </p>
      <Table
        columns={reservationColumns}
        data={reservationData}
      />
    </div>
  ),
};