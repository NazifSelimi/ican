import { useState, type ReactNode } from 'react'
import { App, Button, Drawer, Form, Input, Popconfirm, Select, Space, Switch, Table, Tag, Typography } from 'antd'
import { ArrowDownOutlined, ArrowUpOutlined, DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons'
import { ApiError } from '../../lib/api'
import { useAuth } from '../auth'
import { useLoad } from '../useLoad'

/*
 * A reusable "list + edit form" screen for simple content
 * (programs, initiatives, FAQ). Each page only describes its fields.
 */
export interface Field {
  name: string
  label: string
  type?: 'text' | 'textarea' | 'select' | 'switch' | 'url'
  options?: string[]
  required?: boolean
  help?: string
  placeholder?: string
}

interface Row {
  id: number
  published: boolean
  sort_order: number
  [key: string]: unknown
}

interface Props {
  title: string
  intro: ReactNode
  endpoint: string // e.g. "/admin/programs"
  itemName: string // e.g. "program"
  fields: Field[]
  titleField: string // which field to show in the list
  defaults?: Record<string, unknown>
  describe?: (row: Row) => ReactNode // extra info in the list
}

export function ContentEditor({ title, intro, endpoint, itemName, fields, titleField, defaults = {}, describe }: Props) {
  const { request } = useAuth()
  const { message } = App.useApp()
  const { data, loading, reload } = useLoad<Row[]>(endpoint)
  const [editing, setEditing] = useState<Row | 'new' | null>(null)
  const [saving, setSaving] = useState(false)
  const [form] = Form.useForm()

  function open(row: Row | 'new') {
    setEditing(row)
    form.resetFields()
    form.setFieldsValue(row === 'new' ? { published: true, ...defaults } : row)
  }

  async function save(values: Record<string, unknown>) {
    setSaving(true)
    try {
      if (editing === 'new') {
        await request(endpoint, { method: 'POST', body: values })
      } else if (editing) {
        await request(`${endpoint}/${editing.id}`, { method: 'PUT', body: values })
      }
      message.success('Saved. The website shows it right away.')
      setEditing(null)
      reload()
    } catch (err) {
      // Show the server's form errors next to the right fields
      if (err instanceof ApiError && Object.keys(err.fieldErrors).length) {
        form.setFields(Object.entries(err.fieldErrors).map(([name, errors]) => ({ name, errors })))
      } else {
        message.error((err as Error).message)
      }
    } finally {
      setSaving(false)
    }
  }

  async function togglePublished(row: Row, published: boolean) {
    await request(`${endpoint}/${row.id}`, { method: 'PUT', body: { published } })
    message.success(published ? 'Now visible on the website' : 'Hidden from the website')
    reload()
  }

  async function remove(row: Row) {
    await request(`${endpoint}/${row.id}`, { method: 'DELETE' })
    message.success('Deleted')
    reload()
  }

  async function move(index: number, direction: -1 | 1) {
    if (!data) return
    const ids = data.map((r) => r.id)
    ;[ids[index], ids[index + direction]] = [ids[index + direction], ids[index]] // swap
    await request(`${endpoint}/order`, { method: 'PUT', body: { ids } })
    reload()
  }

  return (
    <>
      <Space style={{ width: '100%', justifyContent: 'space-between', alignItems: 'flex-start' }} wrap>
        <div>
          <Typography.Title level={2} style={{ marginBottom: 4 }}>
            {title}
          </Typography.Title>
          <Typography.Paragraph type="secondary">{intro}</Typography.Paragraph>
        </div>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => open('new')}>
          Add {itemName}
        </Button>
      </Space>

      <Table<Row>
        rowKey="id"
        loading={loading}
        dataSource={data ?? []}
        pagination={false}
        scroll={{ x: 640 }}
        columns={[
          {
            title: 'Order',
            width: 90,
            render: (_, __, i) => (
              <Space.Compact>
                <Button size="small" icon={<ArrowUpOutlined />} disabled={i === 0} onClick={() => move(i, -1)} aria-label="Move up" />
                <Button size="small" icon={<ArrowDownOutlined />} disabled={i === (data?.length ?? 0) - 1} onClick={() => move(i, 1)} aria-label="Move down" />
              </Space.Compact>
            ),
          },
          {
            title: 'Title',
            render: (_, row) => (
              <>
                <Typography.Text strong>{String(row[titleField])}</Typography.Text>
                {describe && <div>{describe(row)}</div>}
              </>
            ),
          },
          {
            title: 'On website',
            width: 120,
            render: (_, row) => <Switch checked={row.published} onChange={(on) => togglePublished(row, on)} />,
          },
          {
            title: '',
            width: 110,
            render: (_, row) => (
              <Space>
                <Button icon={<EditOutlined />} onClick={() => open(row)} aria-label="Edit" />
                <Popconfirm title={`Delete this ${itemName}?`} description="This cannot be undone. To hide it, switch it off instead." onConfirm={() => remove(row)} okText="Delete" okButtonProps={{ danger: true }}>
                  <Button danger icon={<DeleteOutlined />} aria-label="Delete" />
                </Popconfirm>
              </Space>
            ),
          },
        ]}
      />

      <Drawer
        title={editing === 'new' ? `New ${itemName}` : `Edit ${itemName}`}
        open={editing !== null}
        onClose={() => setEditing(null)}
        size={520}
        destroyOnHidden
        extra={
          <Button type="primary" loading={saving} onClick={() => form.submit()}>
            Save
          </Button>
        }
      >
        <Form form={form} layout="vertical" onFinish={save} requiredMark="optional">
          {fields.map((f) => (
            <Form.Item
              key={f.name}
              name={f.name}
              label={f.label}
              extra={f.help}
              valuePropName={f.type === 'switch' ? 'checked' : 'value'}
              rules={f.required ? [{ required: true, message: `${f.label} is required` }] : f.type === 'url' ? [{ type: 'url', message: 'Enter a full address starting with https://' }] : undefined}
            >
              {f.type === 'textarea' ? (
                <Input.TextArea autoSize={{ minRows: 3, maxRows: 10 }} placeholder={f.placeholder} />
              ) : f.type === 'select' ? (
                <Select options={f.options?.map((o) => ({ value: o, label: o }))} />
              ) : f.type === 'switch' ? (
                <Switch />
              ) : (
                <Input placeholder={f.placeholder} />
              )}
            </Form.Item>
          ))}
          <Form.Item name="published" label="Show on the website" valuePropName="checked">
            <Switch />
          </Form.Item>
        </Form>
      </Drawer>
    </>
  )
}

/** A small coloured tag, e.g. for a program's category. */
export function ColorTag({ color, children }: { color: string; children: ReactNode }) {
  const map: Record<string, string> = { lime: 'lime', orange: 'orange', navy: 'geekblue', blue: 'blue', yellow: 'gold' }
  return <Tag color={map[color] ?? 'default'}>{children}</Tag>
}
