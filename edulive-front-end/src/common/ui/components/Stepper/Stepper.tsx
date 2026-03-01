import { ArrowForwardIcon } from '@/assets/icons'

type Props = {
  steps: {
    label: React.ReactNode
    icon: React.ReactNode
  }[]
  activeStep: number
  onChange: (step: number) => void
  canProceed?: boolean
  canBack?: boolean
}

const Stepper: React.FC<Props> = ({
  steps,
  activeStep,
  onChange,
  canProceed,
  canBack,
}) => {
  return (
    <div className='mb-4 flex w-fit items-start'>
      {steps.map((step, index) => (
        <div key={index} className='flex items-center gap-2'>
          <div
            key={index}
            className={`flex-1 ${
              (!canProceed && index > activeStep) ||
              (!canBack && index < activeStep)
                ? 'cursor-not-allowed'
                : 'cursor-pointer'
            }`}
            role='button'
            onClick={() => {
              if (
                (canProceed && index > activeStep) ||
                (canBack && index < activeStep) ||
                index === activeStep
              ) {
                onChange(index)
              }
            }}
          >
            <span
              className={`mx-auto flex h-10 w-10 items-center justify-center rounded-full p-2 text-lg transition-colors duration-150 ${
                index <= activeStep
                  ? 'bg-primary text-white'
                  : 'bg-secondary text-primary'
              }`}
            >
              {step.icon}
            </span>

            <div className='mt-2 text-center text-lg font-semibold text-primary'>
              {step.label}
            </div>
          </div>
          {index < steps.length - 1 && (
            <span className='mb-7 w-8 px-0 xs:w-full sm:px-3'>
              <ArrowForwardIcon className='h-8 w-8 fill-primary' />
            </span>
          )}
        </div>
      ))}
    </div>
  )
}

export default Stepper
