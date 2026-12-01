import { App, Badge, Button, Card, Empty, Popconfirm, Space, Spin, Tag, Typography } from 'antd'
import { DeleteOutlined, MailOutlined } from '@ant-design/icons'
import dayjs from 'dayjs'
import { useAuth } from '../auth'
import { useLoad } from '../useLoad'

interface Message {
  id: number
  name: string
  email: string
  topic: string | null
  message: string
  read_at: string | null
  created_at: string
}

/** Messages sent through the Contact page. */
export function MessagesPage() {
  const { request } = useAuth()
  const { message: toast } = App.useApp()
  const { data, loading, reload } = useLoad<Message[]>('/admin/messages')

  async function markRead(m: Message, read: boolean) {
    await request(`/admin/messages/${m.id}`, { method: 'PATCH', body: { read } })
    reload()
  }

  async function remove(m: Message) {
    await request(`/admin/messages/${m.id}`, { method: 'DELETE' })
    toast.success('Message deleted')
    reload()
  }

  if (loading && !data) return <Spin />

  return (
    <>
      <Typography.Title level={2}>Messages</Typography.Title>
      {data?.length === 0 && <Empty description="No messages yet" />}
      {data?.map((m) => (
          <Card
            key={m.id} style={{ marginBottom: 12, borderLeft: m.read_at ? undefined : '4px solid #ff8737' }} size="small">
            <Space style={{ width: '100%', justifyContent: 'space-between' }} wrap>
              <Space wrap>
                {!m.read_at && <Badge status="warning" text="New" />}
                <Typography.Text strong>{m.name}</Typography.Text>
                <a href={`mailto:${m.email}`}>{m.email}</a>
                {m.topic && <Tag>{m.topic}</Tag>}
              </Space>
              <Typography.Text type="secondary">{dayjs(m.created_at).format('D MMM YYYY, HH:mm')}</Typography.Text>
            </Space>
            <Typography.Paragraph style={{ whiteSpace: 'pre-wrap', margin: '12px 0' }}>{m.message}</Typography.Paragraph>
            <Space wrap>
              <Button icon={<MailOutlined />} href={`mailto:${m.email}?subject=${encodeURIComponent('Re: your message to iCan')}`} onClick={() => !m.read_at && markRead(m, true)}>
                Reply by email
              </Button>
              <Button onClick={() => markRead(m, !m.read_at)}>{m.read_at ? 'Mark as unread' : 'Mark as read'}</Button>
              <Popconfirm title="Delete this message?" onConfirm={() => remove(m)} okText="Delete" okButtonProps={{ danger: true }}>
                <Button danger type="text" icon={<DeleteOutlined />}>
                  Delete
                </Button>
              </Popconfirm>
            </Space>
          </Card>
      ))}
    </>
  )
}
