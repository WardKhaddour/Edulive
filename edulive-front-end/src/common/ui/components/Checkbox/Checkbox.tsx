import { ChangeEventHandler, InputHTMLAttributes } from 'react'

type Props = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'onChange' | 'id' | 'value'
> & {
  label: React.ReactNode
  className?: string
  value: boolean
  id: string
  onChange: (value: boolean) => void
  labelClassName?: string
}

export const Checkbox: React.FC<Props> = ({
  label,
  labelClassName,
  value,
  onChange,
  className = '',
  ...rest
}) => {
  const handleChange: ChangeEventHandler<HTMLInputElement> = e => {
    onChange?.(e.target.checked)
  }

  return (
    <>
      <input
        type='checkbox'
        placeholder='Select an option'
        className={`peer hidden ${className}`}
        onChange={handleChange}
        checked={value}
        {...rest}
      />
      <label
        htmlFor={rest.id}
        className={`flex cursor-pointer items-start gap-2 leading-none before:flex before:h-4 before:w-4 before:flex-shrink-0 before:cursor-pointer before:items-center before:justify-center before:rounded-sm before:outline before:outline-1 before:outline-silver before:peer-checked:border-4 before:peer-checked:border-primary ${labelClassName}`}
      >
        {label}
      </label>
    </>
  )
}
