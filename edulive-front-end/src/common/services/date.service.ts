import {
  addDays as addDaysFns,
  addHours as addHoursFns,
  format,
  startOfDay,
} from 'date-fns'

export interface IDateService {
  currentDay: Date
  addHours: (date: Date, hours: number) => Date
  addDays: (date: Date, days: number) => Date
  dateToYyMmDd: (date: Date) => string
  timeToHI: (date: Date) => string
  secondsToHI: (seconds: number) => string
}

export class DateService implements IDateService {
  get currentDay() {
    return startOfDay(new Date())
  }
  addDays(date: Date, days: number) {
    return addDaysFns(date, days)
  }
  addHours(date: Date, hours: number) {
    return addHoursFns(date, hours)
  }
  dateToYyMmDd(date: Date) {
    return format(date, 'yyyy-MM-dd')
  }
  timeToHI(date: Date) {
    return format(date, 'H:mm')
  }
  secondsToHI(seconds: number) {
    const hours = Math.floor(seconds / 3600).toFixed(0)
    const minutes = Math.floor((seconds % 3600) / 60).toFixed(0)
    const sec = (seconds % 60).toFixed(0)

    const formattedHours = String(hours).padStart(2, '0')
    const formattedMinutes = String(minutes).padStart(2, '0')
    const formattedSeconds = String(sec).padStart(2, '0')
    if (formattedHours === '00') {
      return `${formattedMinutes}:${formattedSeconds}`
    }
    if (formattedMinutes === '00') {
      return `${formattedSeconds}`
    }
    return `${formattedHours}:${formattedMinutes}:${formattedSeconds}`
  }
}
