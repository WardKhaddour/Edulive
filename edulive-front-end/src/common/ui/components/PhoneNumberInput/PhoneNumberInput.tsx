import { forwardRef, InputHTMLAttributes } from 'react'
import PhoneInput, { CountryData } from 'react-phone-input-2'
import 'react-phone-input-2/lib/style.css'

type Props = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'onChange' | 'value'
> & {
  value: string
  onChange: ({
    phoneNumber,
    countryCode,
  }: {
    phoneNumber: string
    countryCode: string
  }) => void
}

export const PhoneNumberInput = forwardRef<HTMLInputElement, Props>(
  ({ className = '', value, onChange, ...inputProps }, ref) => {
    return (
      <PhoneInput
        value={value}
        containerClass={`${className}`}
        country='sy'
        onChange={(value, { countryCode }: CountryData) =>
          onChange({
            phoneNumber: value,
            countryCode,
          })
        }
        inputProps={{ ...inputProps, ref }}
        inputStyle={{
          width: '100%',
          height: '100%',
          border: 'none',
        }}
        searchStyle={{
          background: 'none',
        }}
        buttonStyle={{
          background: 'none',
          border: 'none',
        }}
      />
    )
  },
)
