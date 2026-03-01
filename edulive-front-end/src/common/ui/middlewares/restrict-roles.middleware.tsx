import { authService } from '@/modules/auth'
import { Navigate } from 'react-router-dom'

type Props = {
  children: React.ReactNode
  roles: string[]
}
export const RestrictUnAuth: React.FC<Props> = ({ children, roles }) => {
  const { isAuthenticated, user } = authService.userData()
  if (!isAuthenticated || !user?.role || !roles.includes(user?.role)) {
    return <Navigate to='/' />
  }
  return children
}
