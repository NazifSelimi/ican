import { useState, type ReactNode } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { Button, Drawer, Grid, Layout, Menu, Typography } from 'antd'
import {
  AppstoreOutlined,
  BulbOutlined,
  DashboardOutlined,
  ExportOutlined,
  LogoutOutlined,
  MailOutlined,
  MenuOutlined,
  QuestionCircleOutlined,
  SettingOutlined,
  TagsOutlined,
  UserOutlined,
} from '@ant-design/icons'
import { Logo } from '../components/Logo'
import { useAuth } from './auth'

type MenuEntry = { key: string; icon: ReactNode; label: string } | { type: 'divider' }

const items: MenuEntry[] = [
  { key: '/admin', icon: <DashboardOutlined />, label: 'Dashboard' },
  { key: '/admin/tickets', icon: <TagsOutlined />, label: 'Event tickets' },
  { key: '/admin/messages', icon: <MailOutlined />, label: 'Messages' },
  { type: 'divider' },
  { key: '/admin/programs', icon: <AppstoreOutlined />, label: 'Programs' },
  { key: '/admin/initiatives', icon: <BulbOutlined />, label: 'Initiatives' },
  { key: '/admin/faq', icon: <QuestionCircleOutlined />, label: 'FAQ' },
  { key: '/admin/settings', icon: <SettingOutlined />, label: 'Contact & hours' },
  { type: 'divider' },
  { key: '/admin/account', icon: <UserOutlined />, label: 'Admins & password' },
]

/** The admin frame: menu on the left (a drawer on phones), page on the right. */
export function AdminLayout() {
  const { user, logout } = useAuth()
  const { pathname } = useLocation()
  const screens = Grid.useBreakpoint()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const isMobile = !screens.lg

  const menu = (
    <Menu
      mode="inline"
      selectedKeys={[pathname.replace(/\/$/, '') || '/admin']}
      items={items.map((item) =>
        'key' in item
          ? { ...item, label: <Link to={item.key} onClick={() => setDrawerOpen(false)}>{item.label}</Link> }
          : item,
      )}
      style={{ borderInlineEnd: 0 }}
    />
  )

  return (
    <Layout style={{ minHeight: '100vh' }}>
      {!isMobile && (
        <Layout.Sider width={240} theme="light" style={{ borderRight: '1px solid #e6edf3' }}>
          <div style={{ padding: '20px 24px' }}>
            <Logo height={32} />
          </div>
          {menu}
        </Layout.Sider>
      )}
      <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)} placement="left" size={260} title={<Logo height={28} />}>
        {menu}
      </Drawer>

      <Layout>
        <Layout.Header
          style={{ background: '#fff', borderBottom: '1px solid #e6edf3', display: 'flex', alignItems: 'center', gap: 12, padding: '0 20px' }}
        >
          {isMobile && <Button icon={<MenuOutlined />} onClick={() => setDrawerOpen(true)} aria-label="Open menu" />}
          <Typography.Text strong style={{ flex: 1 }}>
            iCan admin
          </Typography.Text>
          <Button type="link" href="/" target="_blank" icon={<ExportOutlined />}>
            {isMobile ? '' : 'View website'}
          </Button>
          {!isMobile && <Typography.Text type="secondary">{user?.name}</Typography.Text>}
          <Button icon={<LogoutOutlined />} onClick={logout}>
            {isMobile ? '' : 'Sign out'}
          </Button>
        </Layout.Header>
        <Layout.Content style={{ padding: isMobile ? 16 : 32, maxWidth: 1280, width: '100%' }}>
          <Outlet />
        </Layout.Content>
      </Layout>
    </Layout>
  )
}
