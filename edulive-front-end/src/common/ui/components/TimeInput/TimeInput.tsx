import 'flatpickr/dist/themes/airbnb.css'
import Flatpickr from 'react-flatpickr'

type Props = {
  name: string
  value: Date
  onChange: (value: Date) => void
  className?: string
  minTime?: Date
}
export const TimePicker: React.FC<Props> = ({
  name,
  value,
  onChange,
  className = '',
  minTime = new Date(Date.now()),
}) => {
  return (
    <Flatpickr
      data-enable-time
      name={name}
      value={value}
      onChange={([date]) => {
        onChange(date)
      }}
      className={className}
      options={{
        minTime,
        noCalendar: true,
        dateFormat: 'H:i',
      }}
    />
  )
}
