import { authService } from '@/modules/auth'
import { createContext, useState } from 'react'

type TeacherDetails = {
  avatar?: string | File
  firstName?: string
  lastName?: string
  email?: string
  phoneNumber?: string
  description?: string
  website?: string
  linkedin?: string
  x?: string
  youtube?: string
}

type ContextValue = {
  teacherDetails: TeacherDetails
  updateDetails: (details: Partial<TeacherDetails>) => void
}

export const BecomeTeacherContext = createContext<ContextValue | null>(null)

type Props = {
  children: React.ReactNode
}
export const BecomeTeacherProvider: React.FC<Props> = ({ children }) => {
  const { user } = authService.userData()
  const [teacherDetails, setTeacherDetails] = useState<TeacherDetails>({
    avatar: user?.avatar?.[0] || '',
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    phoneNumber: user?.phoneNumber || '',
    description: user?.description || '',
    youtube: '',
    linkedin: '',
    website: '',
    x: '',
  })

  const updateDetails = (details: Partial<TeacherDetails>) => {
    setTeacherDetails(prev => ({ ...prev, ...details }))
  }

  return (
    <BecomeTeacherContext.Provider value={{ teacherDetails, updateDetails }}>
      {children}
    </BecomeTeacherContext.Provider>
  )
}
