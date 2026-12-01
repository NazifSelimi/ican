import { Link } from 'react-router-dom'
import { Alert, Card, Col, Empty, Row, Statistic, Typography } from 'antd'
import dayjs from 'dayjs'
import { useLoad } from '../useLoad'

interface Dashboard {
  tickets: number
  tickets_today: number
  unread_messages: number
  programs: number
  initiatives: number
  faqs: number
  latest_tickets: { id: number; code: string; name: string; event: string; created_at: string }[]
}

export function DashboardPage() {
  const { data, loading, error } = useLoad<Dashboard>('/admin/dashboard')

  const stats = [
    { title: 'Event tickets', value: data?.tickets, to: '/admin/tickets', extra: data ? `${data.tickets_today} today` : '' },
    { title: 'Unread messages', value: data?.unread_messages, to: '/admin/messages' },
    { title: 'Programs', value: data?.programs, to: '/admin/programs' },
    { title: 'Initiatives', value: data?.initiatives, to: '/admin/initiatives' },
  ]

  return (
    <>
      <Typography.Title level={2}>Dashboard</Typography.Title>
      {error && <Alert type="error" title={error} showIcon style={{ marginBottom: 16 }} />}
      <Row gutter={[16, 16]}>
        {stats.map((s) => (
          <Col xs={12} md={6} key={s.title}>
            <Link to={s.to}>
              <Card hoverable loading={loading}>
                <Statistic title={s.title} value={s.value ?? 0} />
                {s.extra && <Typography.Text type="secondary">{s.extra}</Typography.Text>}
              </Card>
            </Link>
          </Col>
        ))}
      </Row>

      <Card title="Latest ticket sign-ups" style={{ marginTop: 24 }} loading={loading} extra={<Link to="/admin/tickets">See all</Link>}>
        {data?.latest_tickets.length === 0 && <Empty description="No sign-ups yet" />}
        {data?.latest_tickets.map((t) => (
          <div key={t.id} style={{ display: 'flex', gap: 12, padding: '10px 0', borderBottom: '1px solid #f0f0f0' }}>
            <Typography.Text strong>#{t.code}</Typography.Text>
            <span style={{ flex: 1 }}>{t.name}</span>
            <Typography.Text type="secondary">{dayjs(t.created_at).format('D MMM, HH:mm')}</Typography.Text>
          </div>
        ))}
      </Card>
    </>
  )
}
