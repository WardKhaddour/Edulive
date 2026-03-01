import { InputHTMLAttributes } from 'react'
import ReactVerificationInput from 'react-verification-input'

type Props = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'onChange' | 'value'
> & {
  name?: string
  length?: number

  onComplete?: (value: string) => void
} & (
    | {
        value: string
        onChange: (value: string) => void
      }
    | {
        value?: never
        onChange?: never
      }
  )

export const VerificationInput: React.FC<Props> = ({
  name,
  length = 6,
  value,
  onChange,
  onComplete,
}) => {
  const commonProps = {
    length,
    onComplete,
    placeholder: '',
    validChars: '0-9',
    inputProps: {
      name,
    },
    classNames: {
      container: '',
      character:
        'rounded-lg w-16 h-11 border-solid border-[0.7px] border-lightGrey flex items-center justify-center',
      characterFilled: 'text-primary',
      characterInactive: 'bg-lightGrey',
      characterSelected: 'outline outline-lightGrey outline-[1px]',
    },
  }

  if (value && onChange) {
    return (
      <ReactVerificationInput
        {...commonProps}
        value={value}
        onChange={onChange}
      />
    )
  }
  return <ReactVerificationInput {...commonProps} />
}
