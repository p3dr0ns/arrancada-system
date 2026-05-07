import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { LoginPage, DashboardPage, ChampionshipPage, PermissionsPage, HistoryPage, ProtectedRoute } from '../pages'

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/dashboard',
    element: (
      <ProtectedRoute>
        <DashboardPage />
      </ProtectedRoute>
    ),
  },
  {
    path: '/championship/:id',
    element: (
      <ProtectedRoute>
        <ChampionshipPage />
      </ProtectedRoute>
    ),
  },
  {
    path: '/permissions',
    element: (
      <ProtectedRoute>
        <PermissionsPage />
      </ProtectedRoute>
    ),
  },
  {
    path: '/history',
    element: (
      <ProtectedRoute>
        <HistoryPage />
      </ProtectedRoute>
    ),
  },
  {
    path: '/',
    element: <ProtectedRoute><DashboardPage /></ProtectedRoute>,
  },
  {
    path: '*',
    element: <LoginPage />,
  },
])

export function AppRoutes() {
  return <RouterProvider router={router} />
}
