import { ChangeEventHandler, InputHTMLAttributes, useState } from 'react'

type Props = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'onChange' | 'value'
> & {
  onChange?: (value: number) => void
  value?: number
  className?: string
  min?: number
  max?: number
}

export const NumberInput: React.FC<Props> = ({
  value: initialValue,
  className,
  onChange,
  min = -Infinity,
  max = Infinity,
}) => {
  const [value, setValue] = useState<number>(initialValue || 0)

  const increment = () => {
    if (value >= max) {
      return
    }
    setValue(prevValue => prevValue + 1)
    onChange?.(value + 1)
  }

  const decrement = () => {
    if (value <= min) {
      return
    }
    setValue(prevValue => prevValue - 1)
    onChange?.(value - 1)
  }
  const handleChange: ChangeEventHandler<HTMLInputElement> = e => {
    const newValue = parseInt(e.target.value) || 0
    setValue(newValue)
    onChange?.(newValue)
  }

  return (
    <div className='relative flex items-center'>
      <input
        type='text'
        className={`text-center ${className}`}
        value={value}
        onChange={handleChange}
      />
      <button
        className='absolute left-3 top-1/2 -translate-y-1/2 text-lg text-grey'
        onClick={decrement}
        type='button'
      >
        -
      </button>
      <button
        className='absolute right-3 top-1/2 -translate-y-1/2 text-lg text-grey'
        onClick={increment}
        type='button'
      >
        +
      </button>
    </div>
  )
}
