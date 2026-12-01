import { useEffect } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { App as AntApp, ConfigProvider, Spin } from 'antd'
import { AuthProvider, useAuth, type AdminUser } from './auth'
import { AdminLayout } from './AdminLayout'
import { LoginPage } from './pages/LoginPage'
import { DashboardPage } from './pages/DashboardPage'
import { TicketsPage } from './pages/TicketsPage'
import { MessagesPage } from './pages/MessagesPage'
import { ProgramsAdminPage, InitiativesAdminPage, FaqAdminPage } from './pages/ContentPages'
import { SettingsPage } from './pages/SettingsPage'
import { AccountPage } from './pages/AccountPage'

/*
 * ADMIN — everything under /admin.
 * Loaded only when someone opens /admin (see App.tsx), so normal visitors
 * never download Ant Design.
 */

// Ant Design in iCan's brand colours and font
const theme = {
  token: {
    colorPrimary: '#00416e',
    colorLink: '#00416e',
    colorSuccess: '#5f7000',
    colorWarning: '#ff8737',
    fontFamily: "'PT Sans', system-ui, sans-serif",
    borderRadius: 8,
  },
}

export default function AdminApp() {
  return (
    <ConfigProvider theme={theme}>
      <AntApp>
        <AuthProvider>
          <Routes>
            <Route path="login" element={<LoginPage />} />
            <Route element={<RequireAdmin />}>
              <Route index element={<DashboardPage />} />
              <Route path="tickets" element={<TicketsPage />} />
              <Route path="messages" element={<MessagesPage />} />
              <Route path="programs" element={<ProgramsAdminPage />} />
              <Route path="initiatives" element={<InitiativesAdminPage />} />
              <Route path="faq" element={<FaqAdminPage />} />
              <Route path="settings" element={<SettingsPage />} />
              <Route path="account" element={<AccountPage />} />
              <Route path="*" element={<Navigate to="/admin" replace />} />
            </Route>
          </Routes>
        </AuthProvider>
      </AntApp>
    </ConfigProvider>
  )
}

/** Shows the admin only to a signed-in admin; everyone else goes to the login page. */
function RequireAdmin() {
  const { token, user, setUser, request, logout } = useAuth()

  // We have a saved token but don't know who it belongs to yet: ask the server.
  useEffect(() => {
    if (token && !user) {
      request<AdminUser>('/auth/me').then(setUser).catch(logout)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])

  if (!token) return <Navigate to="/admin/login" replace />
  if (!user) return <Spin size="large" fullscreen />
  return <AdminLayout />
}
