import { authService } from '@/modules/auth'
import { Navigate } from 'react-router-dom'

type Role = 'user' | 'teacher' | 'admin'

type Props = {
  children: React.ReactNode
  role?: Role | Role[]
  returnUrl?: string
}
export const Guard: React.FC<Props> = ({
  children,
  returnUrl = '/',
  role = 'user',
}) => {
  const { user } = authService.userData()
  const isAllowed = Array.isArray(role)
    ? role.some(r => r === user?.role)
    : role === user?.role

  if (!isAllowed) {
    return <Navigate to={returnUrl} />
  }
  return children
}
