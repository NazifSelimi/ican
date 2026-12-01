import { useEffect, useState } from 'react'
import { App, Button, Card, Form, Input, Space, Spin, Typography } from 'antd'
import { MinusCircleOutlined, PlusOutlined } from '@ant-design/icons'
import { useAuth } from '../auth'
import { useLoad } from '../useLoad'

interface Settings {
  contact: { address: string; mapUrl: string; email: string; phone: string; social: { label: string; href: string }[] }
  hours: { days: string; hours: string }[]
}

/** Contact details and opening hours (footer + Contact page). */
export function SettingsPage() {
  const { request } = useAuth()
  const { message } = App.useApp()
  const { data, loading } = useLoad<Settings>('/admin/settings')
  const [form] = Form.useForm<Settings>()
  const [saving, setSaving] = useState(false)

  // Fill the form once the settings arrive
  useEffect(() => {
    if (data) form.setFieldsValue(data)
  }, [data, form])

  async function save(values: Settings) {
    setSaving(true)
    try {
      await request('/admin/settings', { method: 'PUT', body: values })
      message.success('Saved. The website shows the new details right away.')
    } catch (err) {
      message.error((err as Error).message)
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <Spin />

  return (
    <>
      <Typography.Title level={2}>Contact & hours</Typography.Title>
      <Form form={form} layout="vertical" onFinish={save} style={{ maxWidth: 640 }}>
        <Card title="Contact details" style={{ marginBottom: 16 }}>
          <Form.Item name={['contact', 'address']} label="Address" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name={['contact', 'mapUrl']} label="Google Maps link" rules={[{ type: 'url' }]}>
            <Input placeholder="https://…" />
          </Form.Item>
          <Form.Item name={['contact', 'email']} label="Email" extra="Leave empty to hide it on the website." rules={[{ type: 'email' }]}>
            <Input placeholder="info@ican.mk" />
          </Form.Item>
          <Form.Item name={['contact', 'phone']} label="Phone" extra="Leave empty to hide it on the website.">
            <Input placeholder="+389 …" />
          </Form.Item>

          <Typography.Text strong>Social media</Typography.Text>
          <Form.List name={['contact', 'social']}>
            {(fields, { add, remove }) => (
              <>
                {fields.map(({ key, name }) => (
                  <Space key={key} align="baseline" style={{ display: 'flex', marginTop: 8 }} wrap>
                    <Form.Item name={[name, 'label']} rules={[{ required: true, message: 'Name' }]} noStyle>
                      <Input placeholder="Instagram" style={{ width: 140 }} />
                    </Form.Item>
                    <Form.Item name={[name, 'href']} rules={[{ required: true, type: 'url', message: 'Full link' }]} noStyle>
                      <Input placeholder="https://…" style={{ width: 320 }} />
                    </Form.Item>
                    <MinusCircleOutlined onClick={() => remove(name)} aria-label="Remove" />
                  </Space>
                ))}
                <Button type="dashed" onClick={() => add({ label: '', href: '' })} icon={<PlusOutlined />} style={{ marginTop: 8 }}>
                  Add link
                </Button>
              </>
            )}
          </Form.List>
        </Card>

        <Card title="Opening hours" style={{ marginBottom: 16 }}>
          <Form.List name="hours">
            {(fields, { add, remove }) => (
              <>
                {fields.map(({ key, name }) => (
                  <Space key={key} align="baseline" style={{ display: 'flex', marginBottom: 8 }} wrap>
                    <Form.Item name={[name, 'days']} rules={[{ required: true, message: 'Days' }]} noStyle>
                      <Input placeholder="Monday – Friday" style={{ width: 220 }} />
                    </Form.Item>
                    <Form.Item name={[name, 'hours']} rules={[{ required: true, message: 'Hours' }]} noStyle>
                      <Input placeholder="08:00 – 00:00 or Closed" style={{ width: 200 }} />
                    </Form.Item>
                    {fields.length > 1 && <MinusCircleOutlined onClick={() => remove(name)} aria-label="Remove" />}
                  </Space>
                ))}
                <Button type="dashed" onClick={() => add({ days: '', hours: '' })} icon={<PlusOutlined />}>
                  Add row
                </Button>
              </>
            )}
          </Form.List>
        </Card>

        <Button type="primary" htmlType="submit" size="large" loading={saving}>
          Save changes
        </Button>
      </Form>
    </>
  )
}
