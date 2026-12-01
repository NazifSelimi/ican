import { useState } from 'react'
import { App, Button, Card, Input, Popconfirm, Select, Space, Statistic, Switch, Table, Typography } from 'antd'
import { DeleteOutlined, DownloadOutlined } from '@ant-design/icons'
import dayjs from 'dayjs'
import { API_BASE } from '../../lib/api'
import { useAuth } from '../auth'
import { useLoad } from '../useLoad'

interface Ticket {
  id: number
  event: string
  code: string
  name: string
  email: string
  phone: string | null
  culture: string | null
  attendance: string | null
  checked_in_at: string | null
  created_at: string
}

interface TicketList {
  tickets: Ticket[]
  events: Record<string, { name: string }>
  counts: { total: number; checked_in: number }
}

export function TicketsPage() {
  const { request, token } = useAuth()
  const { message } = App.useApp()
  const [event, setEvent] = useState('cultural-night')
  const [search, setSearch] = useState('')
  const query = `?event=${encodeURIComponent(event)}&search=${encodeURIComponent(search)}`
  const { data, loading, reload } = useLoad<TicketList>('/admin/tickets' + query)

  async function setCheckedIn(ticket: Ticket, checkedIn: boolean) {
    await request(`/admin/tickets/${ticket.id}`, { method: 'PATCH', body: { checked_in: checkedIn } })
    message.success(checkedIn ? `${ticket.name} checked in` : 'Check-in undone')
    reload()
  }

  async function remove(ticket: Ticket) {
    await request(`/admin/tickets/${ticket.id}`, { method: 'DELETE' })
    message.success('Ticket deleted')
    reload()
  }

  // The export needs the login token, so we fetch it and hand the file to the browser.
  async function download() {
    const res = await fetch(`${API_BASE}/admin/tickets/export${query}`, { headers: { Authorization: `Bearer ${token}` } })
    if (!res.ok) return message.error('Download failed')
    const url = URL.createObjectURL(await res.blob())
    const a = Object.assign(document.createElement('a'), { href: url, download: `tickets-${event}-${dayjs().format('YYYY-MM-DD')}.csv` })
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <>
      <Typography.Title level={2}>Event tickets</Typography.Title>

      <Space wrap size="large" style={{ marginBottom: 16 }}>
        <Card size="small">
          <Statistic title="Signed up" value={data?.counts.total ?? 0} />
        </Card>
        <Card size="small">
          <Statistic title="Checked in at the door" value={data?.counts.checked_in ?? 0} />
        </Card>
      </Space>

      <Space wrap style={{ marginBottom: 16, width: '100%' }}>
        <Select
          value={event}
          onChange={setEvent}
          style={{ minWidth: 200 }}
          options={Object.entries(data?.events ?? { 'cultural-night': { name: 'Intercultural Night' } }).map(([value, e]) => ({ value, label: e.name }))}
        />
        <Input.Search placeholder="Search name, email or code" allowClear onSearch={setSearch} style={{ width: 280 }} />
        <Button icon={<DownloadOutlined />} onClick={download}>
          Download (Excel / CSV)
        </Button>
      </Space>

      <Table<Ticket>
        rowKey="id"
        loading={loading}
        dataSource={data?.tickets ?? []}
        scroll={{ x: 900 }}
        pagination={{ pageSize: 50, hideOnSinglePage: true }}
        columns={[
          { title: 'Code', dataIndex: 'code', render: (c: string) => <Typography.Text strong copyable>{`#${c}`}</Typography.Text> },
          { title: 'Name', dataIndex: 'name', sorter: (a, b) => a.name.localeCompare(b.name) },
          { title: 'Email', dataIndex: 'email', render: (e: string) => <a href={`mailto:${e}`}>{e}</a> },
          { title: 'Phone', dataIndex: 'phone', render: (p: string | null) => p || '—' },
          { title: 'Culture', dataIndex: 'culture' },
          { title: 'Coming?', dataIndex: 'attendance' },
          {
            title: 'Signed up',
            dataIndex: 'created_at',
            render: (d: string) => dayjs(d).format('D MMM, HH:mm'),
            sorter: (a, b) => a.created_at.localeCompare(b.created_at),
            defaultSortOrder: 'descend',
          },
          {
            title: 'Checked in',
            render: (_, t) => <Switch checked={!!t.checked_in_at} onChange={(on) => setCheckedIn(t, on)} />,
          },
          {
            title: '',
            render: (_, t) => (
              <Popconfirm title={`Delete ticket #${t.code}?`} description="This cannot be undone." onConfirm={() => remove(t)} okText="Delete" okButtonProps={{ danger: true }}>
                <Button type="text" danger icon={<DeleteOutlined />} aria-label="Delete ticket" />
              </Popconfirm>
            ),
          },
        ]}
      />
    </>
  )
}
