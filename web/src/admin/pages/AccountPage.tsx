import { useState } from 'react'
import { App, Button, Card, Col, Form, Input, Popconfirm, Row, Typography } from 'antd'
import { DeleteOutlined, UserAddOutlined } from '@ant-design/icons'
import { ApiError } from '../../lib/api'
import { useAuth } from '../auth'
import { useLoad } from '../useLoad'

interface Admin {
  id: number
  name: string
  email: string
}

/** Change your own password, and add or remove other admins. */
export function AccountPage() {
  const { request, user } = useAuth()
  const { message } = App.useApp()
  const { data: admins, reload } = useLoad<Admin[]>('/admin/users')
  const [passwordForm] = Form.useForm()
  const [adminForm] = Form.useForm()
  const [busy, setBusy] = useState<'password' | 'admin' | null>(null)

  // Put the server's field errors next to the right inputs
  function showErrors(form: typeof passwordForm, err: unknown) {
    if (err instanceof ApiError && Object.keys(err.fieldErrors).length) {
      form.setFields(Object.entries(err.fieldErrors).map(([name, errors]) => ({ name, errors })))
    } else {
      message.error((err as Error).message)
    }
  }

  async function changePassword(values: Record<string, string>) {
    setBusy('password')
    try {
      await request('/auth/password', { method: 'PUT', body: values })
      message.success('Password changed. Other devices were signed out.')
      passwordForm.resetFields()
    } catch (err) {
      showErrors(passwordForm, err)
    } finally {
      setBusy(null)
    }
  }

  async function addAdmin(values: Record<string, string>) {
    setBusy('admin')
    try {
      await request('/admin/users', { method: 'POST', body: values })
      message.success(`${values.name} can now sign in to the admin.`)
      adminForm.resetFields()
      reload()
    } catch (err) {
      showErrors(adminForm, err)
    } finally {
      setBusy(null)
    }
  }

  async function removeAdmin(admin: Admin) {
    await request(`/admin/users/${admin.id}`, { method: 'DELETE' })
    message.success(`${admin.name} removed`)
    reload()
  }

  return (
    <>
      <Typography.Title level={2}>Admins & password</Typography.Title>
      <Row gutter={[24, 24]}>
        <Col xs={24} lg={12}>
          <Card title="Who can sign in">
            {admins?.map((a) => (
              <div key={a.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: '1px solid #f0f0f0' }}>
                <div style={{ flex: 1 }}>
                  <Typography.Text strong>{a.name}</Typography.Text>
                  <br />
                  <Typography.Text type="secondary">{a.email}</Typography.Text>
                </div>
                {a.id === user?.id ? (
                  <Typography.Text type="secondary">You</Typography.Text>
                ) : (
                  <Popconfirm title={`Remove ${a.name}?`} description="They will not be able to sign in anymore." onConfirm={() => removeAdmin(a)} okText="Remove" okButtonProps={{ danger: true }}>
                    <Button danger type="text" icon={<DeleteOutlined />} aria-label={`Remove ${a.name}`} />
                  </Popconfirm>
                )}
              </div>
            ))}
          </Card>

          <Card title="Add an admin" style={{ marginTop: 24 }}>
            <Form form={adminForm} layout="vertical" onFinish={addAdmin}>
              <Form.Item name="name" label="Name" rules={[{ required: true }]}>
                <Input />
              </Form.Item>
              <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email' }]}>
                <Input autoComplete="off" />
              </Form.Item>
              <Form.Item name="password" label="First password" extra="At least 10 characters. Tell them to change it after signing in." rules={[{ required: true, min: 10 }]}>
                <Input.Password autoComplete="new-password" />
              </Form.Item>
              <Button type="primary" htmlType="submit" icon={<UserAddOutlined />} loading={busy === 'admin'}>
                Add admin
              </Button>
            </Form>
          </Card>
        </Col>

        <Col xs={24} lg={12}>
          <Card title="Change your password">
            <Form form={passwordForm} layout="vertical" onFinish={changePassword}>
              <Form.Item name="current_password" label="Current password" rules={[{ required: true }]}>
                <Input.Password autoComplete="current-password" />
              </Form.Item>
              <Form.Item name="password" label="New password" rules={[{ required: true, min: 10, message: 'At least 10 characters' }]}>
                <Input.Password autoComplete="new-password" />
              </Form.Item>
              <Form.Item
                name="password_confirmation"
                label="New password again"
                dependencies={['password']}
                rules={[
                  { required: true },
                  ({ getFieldValue }) => ({
                    validator: (_, value) => (value === getFieldValue('password') ? Promise.resolve() : Promise.reject(new Error('The passwords do not match'))),
                  }),
                ]}
              >
                <Input.Password autoComplete="new-password" />
              </Form.Item>
              <Button type="primary" htmlType="submit" loading={busy === 'password'}>
                Change password
              </Button>
            </Form>
          </Card>
        </Col>
      </Row>
    </>
  )
}
