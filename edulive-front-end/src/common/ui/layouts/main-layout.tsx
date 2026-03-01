import { AuthLayout, authService } from '@/modules/auth'
import { Outlet } from 'react-router-dom'
import { Header, Modal, Spinner } from '../components'

export const MainLayout = () => {
  const { loading } = authService.userData()
  if (loading) {
    return <Spinner fullScreen size='md' />
  }
  return (
    <Modal>
      <Header className='px-4 lg:px-24' />
      <AuthLayout />
      <div className='h-[calc(100%_-_4rem)] min-h-[calc(100%_-_4rem)] px-4 lg:px-24'>
        <Outlet />
      </div>
    </Modal>
  )
}
