import { authService } from '@/modules/auth'
import { Navigate } from 'react-router-dom'

type Props = {
  children: React.ReactNode
}
export const RestrictUnAuth: React.FC<Props> = ({ children }) => {
  const { isAuthenticated } = authService.userData()
  if (isAuthenticated) {
    return <Navigate to='/' />
  }
  return children
}
