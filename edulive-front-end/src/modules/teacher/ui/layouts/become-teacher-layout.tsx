import { CheckCircleIcon, GroupIcon, InfoIcon } from '@/assets/icons'
import Stepper from '@/common/ui/components/Stepper/Stepper'
import { useEffect, useState } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { BecomeTeacherProvider } from '../store/become-teacher-provide'

const steps = [
  { icon: <InfoIcon />, label: 'Profile', path: '/become-teacher' },
  { icon: <GroupIcon />, label: 'Contact', path: '/become-teacher/contact' },
  {
    icon: <CheckCircleIcon />,
    label: 'Confirm',
    path: '/become-teacher/confirm',
  },
]

export const BecomeTeacherLayout = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const [activeStep, setActiveStep] = useState(0)

  useEffect(() => {
    const activeStep = steps.findIndex(step => step.path === location.pathname)
    if (activeStep === -1) {
      return
    }
    setActiveStep(activeStep)
  }, [location.pathname])

  return (
    <BecomeTeacherProvider>
      <main className='flex flex-col gap-5'>
        <h2 className='pt-8 text-2xl font-semibold'>Become teacher</h2>
        <Stepper
          steps={steps}
          canBack
          activeStep={activeStep}
          onChange={step => {
            navigate(steps[step].path)
            setActiveStep(step)
          }}
        />
        <Outlet />
      </main>
    </BecomeTeacherProvider>
  )
}
