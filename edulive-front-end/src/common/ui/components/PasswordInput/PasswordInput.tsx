import { EyeIcon } from '@/assets/icons'
import { forwardRef, InputHTMLAttributes, useState } from 'react'

type Props = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'value' | 'onChange' | 'type'
> & {
  value: string
  onChange: (value: string) => void
}

export const PasswordInput = forwardRef<HTMLInputElement, Props>(
  ({ value, onChange, ...rest }, ref) => {
    const [type, setType] = useState('password')
    const toggleType = () =>
      setType(type => (type === 'password' ? 'text' : 'password'))

    return (
      <div className='relative w-full'>
        <input
          {...rest}
          ref={ref}
          value={value}
          onChange={e => onChange(e.target.value)}
          type={type}
        />
        <button
          type='button'
          tabIndex={-1}
          onClick={toggleType}
          className='absolute right-2 top-1/2 -translate-y-1/2'
        >
          <EyeIcon />
        </button>
      </div>
    )
  },
)
