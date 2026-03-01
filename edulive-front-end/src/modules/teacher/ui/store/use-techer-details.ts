import { useContext } from 'react'
import { BecomeTeacherContext } from './become-teacher-provide'

export const useTeacherDetails = () => {
  const context = useContext(BecomeTeacherContext)
  if (!context) {
    throw new Error('useTeacherDetails was used outside BecomeTeacherContext')
  }
  return context
}
