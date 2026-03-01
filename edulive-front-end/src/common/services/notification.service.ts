import { toast } from 'react-toastify'

export interface INotificationService {
  success: (message: string) => void
  error: (err: string) => void
  message: (message: string) => void
}

export class NotificationService implements INotificationService {
  success(message: string | undefined) {
    toast.success(message || 'Success!')
  }
  error(err: string | undefined) {
    toast.error(err || 'Something went wrong')
  }
  message(message: string) {
    toast(message)
  }
}
