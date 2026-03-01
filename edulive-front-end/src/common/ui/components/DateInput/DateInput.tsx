import 'flatpickr/dist/themes/airbnb.css'
import Flatpickr from 'react-flatpickr'

type Props = {
  name: string
  value: Date
  onChange: (value: Date) => void
  className?: string
  minDate?: Date | 'today' | number | 'string'
}
export const DatePicker: React.FC<Props> = ({
  name,
  value,
  onChange,
  className = '',
  minDate = 'today',
}) => {
  return (
    <Flatpickr
      name={name}
      value={value || new Date()}
      onChange={([date]) => {
        onChange(date)
      }}
      className={className}
      options={{
        minDate,
      }}
    />
  )
}

export default DatePicker
