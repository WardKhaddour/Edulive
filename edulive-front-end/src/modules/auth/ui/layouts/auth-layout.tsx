import { Modal } from '@/common/ui/components'
import { useModal } from '@/common/ui/components/Modal/useModal'
import { useSearchParams } from 'react-router-dom'
import { Auth } from '../pages/auth'
import { AUTH_KEY, AUTH_PATHS } from '../routes'

export const AuthLayout = () => {
  const { closeModal } = useModal()
  const [searchParams, setSearchParams] = useSearchParams()
  const handleClose = () => {
    searchParams.delete(AUTH_KEY)
    setSearchParams(searchParams)
  }
  const key = searchParams.get(AUTH_KEY)
  if (!key || !Object.values(AUTH_PATHS).some(val => val === key)) {
    return null
  }

  return (
    <>
      <Modal.Window
        onClose={handleClose}
        name={[...Object.values(AUTH_PATHS)]}
        active={searchParams.get(AUTH_KEY)}
      >
        <Auth
          page={key as (typeof AUTH_PATHS)[keyof typeof AUTH_PATHS]}
          onClose={() => {
            closeModal()
            handleClose()
          }}
        />
      </Modal.Window>
    </>
  )
}
