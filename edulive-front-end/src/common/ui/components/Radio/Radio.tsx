import { ChangeEventHandler, InputHTMLAttributes } from 'react'

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'id'> & {
  label: React.ReactNode
  className?: string
  id: string
  onChange: (value: string) => void
  labelClassName?: string
  selectedValue: string
  activeColor?: 'primary'
}

const colors = {
  primary: 'before:peer-checked:border-primary',
}

export const Radio: React.FC<Props> = ({
  label,
  labelClassName,
  onChange,
  className = '',
  selectedValue,
  id,
  activeColor = 'primary',
  ...rest
}) => {
  const handleChange: ChangeEventHandler<HTMLInputElement> = e => {
    onChange?.(e.target.value)
  }

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <input
        type='radio'
        className='peer hidden'
        checked={id === selectedValue}
        onChange={handleChange}
        id={id}
        value={id}
        {...rest}
      />
      <label
        htmlFor={id}
        className={`flex cursor-pointer items-center gap-2 leading-none text-grey before:flex before:h-4 before:w-4 before:flex-shrink-0 before:cursor-pointer before:items-center before:justify-center before:rounded-full before:border-4 before:border-transparent before:outline before:outline-1 before:outline-lightGrey ${colors[activeColor]} ${labelClassName}`}
      >
        {label}
      </label>
    </div>
  )
}
