import { CloseIcon, LogoLarge } from '@/assets/icons'
import { IconButton } from '@/common/ui/components'
import { NavLink } from 'react-router-dom'
import { CompleteSignupForm } from '../components/CompleteSignupForm/CompleteSignupForm'
import { ForgotPasswordForm } from '../components/ForgotPasswordForm/ForgotPasswordForm'
import { LoginForm } from '../components/LoginForm/LoginForm'
import { SignupForm } from '../components/SignupForm/SignupForm'
import { AUTH_KEY, AUTH_PATHS } from '../routes'
import { SignupProvider } from '../store/signup'

type Props = {
  page?: (typeof AUTH_PATHS)[keyof typeof AUTH_PATHS]
  className?: string
  onClose?: () => void
}

const renderArrow = () => (
  <div className='absolute left-1/2 top-10 h-6 w-6 -translate-x-1/2 rotate-45 border border-primary bg-lighterGrey1'></div>
)

export const Auth: React.FC<Props> = ({
  page = AUTH_PATHS.login,
  className = '',
  onClose,
}) => {
  return (
    <div
      className={`flex h-screen w-screen flex-col items-center py-16 ${className}`}
    >
      <IconButton
        icon={<CloseIcon />}
        onClick={onClose}
        className='absolute right-4 top-4 z-50'
      />
      <LogoLarge className='h-auto w-64' />
      {page === AUTH_PATHS.forgotPassword ? (
        <div className='h-8'></div>
      ) : (
        <div className='flex items-center gap-5'>
          <NavLink
            to={`?${AUTH_KEY}=${AUTH_PATHS.login}`}
            className={() =>
              `relative text-2xl font-light ${page === AUTH_PATHS.login ? 'font-normal underline' : ''}`
            }
          >
            {page === AUTH_PATHS.login && renderArrow()}
            Login
          </NavLink>
          <NavLink
            to={`?${AUTH_KEY}=${AUTH_PATHS.signup}`}
            className={() =>
              `relative text-2xl font-light ${page === AUTH_PATHS.signup ? 'font-normal underline' : ''}`
            }
          >
            {(page === AUTH_PATHS.signup || page === AUTH_PATHS.signup2) &&
              renderArrow()}
            Signup
          </NavLink>
        </div>
      )}
      <div className='relative my-4 rounded border border-primary bg-lighterGrey1 p-5 xs:w-96'>
        {page === AUTH_PATHS.login && <LoginForm onClose={onClose} />}
        {(page === AUTH_PATHS.signup || page === AUTH_PATHS.signup2) && (
          <SignupProvider>
            {page === AUTH_PATHS.signup && <SignupForm />}
            {page === AUTH_PATHS.signup2 && (
              <CompleteSignupForm onClose={onClose} />
            )}
          </SignupProvider>
        )}
        {page === AUTH_PATHS.forgotPassword && <ForgotPasswordForm />}
      </div>
    </div>
  )
}
