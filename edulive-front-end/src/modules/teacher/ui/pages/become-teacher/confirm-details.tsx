import { Avatar, Button } from '@/common/ui/components'
import { teacherService } from '@/modules/teacher/ioc/teacher.ioc'
import { useNavigate } from 'react-router-dom'
import { useTeacherDetails } from '../../store/use-techer-details'

export const ConfirmDetails = () => {
  const { teacherDetails } = useTeacherDetails()
  const { becomeTeacher, loading } = teacherService.becomeTeacher()
  const navigate = useNavigate()

  const handleConfirmDetails = () => {
    const { avatar, description, ...rest } = teacherDetails
    if (!description) {
      return
    }
    if (avatar instanceof File) {
      becomeTeacher(
        { ...rest, description, avatar },
        {
          onSuccess() {
            navigate('/teacher/create-course')
          },
        },
      )
    }
    becomeTeacher(
      { ...rest, description },
      {
        onSuccess() {
          navigate('/teacher/create-course')
        },
      },
    )
  }
  return (
    <div className='flex flex-col gap-6'>
      <div className=''>
        <h4 className='mb-6 text-xl font-semibold'>Confirm Your Details</h4>
        <div className='flex flex-col gap-4'>
          {teacherDetails.avatar && (
            <div className='my-1'>
              <Avatar
                className='ring ring-primary'
                size='x-large'
                src={
                  typeof teacherDetails.avatar === 'string'
                    ? teacherDetails.avatar
                    : URL.createObjectURL(teacherDetails.avatar)
                }
              />
            </div>
          )}
          <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
            <div className='rounded-lg border p-4'>
              <strong>First Name:</strong>{' '}
              <span>{teacherDetails.firstName}</span>
            </div>
            <div className='rounded-lg border p-4'>
              <strong>Last Name:</strong> <span>{teacherDetails.lastName}</span>
            </div>
            <div className='rounded-lg border p-4'>
              <strong>Email:</strong> <span>{teacherDetails.email}</span>
            </div>
            <div className='rounded-lg border p-4'>
              <strong>Phone Number:</strong>{' '}
              <span>{teacherDetails.phoneNumber}</span>
            </div>
          </div>
          <div className='rounded-lg border p-4'>
            <strong>Description:</strong>{' '}
            <span>{teacherDetails.description}</span>
          </div>
          <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
            <div className='rounded-lg border p-4'>
              <strong>Website:</strong>{' '}
              <span>
                {teacherDetails.website ? (
                  <a
                    href={teacherDetails.website}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='text-blue-600'
                  >
                    {teacherDetails.website}
                  </a>
                ) : (
                  'N/A'
                )}
              </span>
            </div>
            <div className='rounded-lg border p-4'>
              <strong>LinkedIn:</strong>{' '}
              <span>
                {teacherDetails.linkedin ? (
                  <a
                    href={teacherDetails.linkedin}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='text-blue-600'
                  >
                    {teacherDetails.linkedin}
                  </a>
                ) : (
                  'N/A'
                )}
              </span>
            </div>
            <div className='rounded-lg border p-4'>
              <strong>x:</strong>{' '}
              <span>
                {teacherDetails.x ? (
                  <a
                    href={teacherDetails.x}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='text-blue-600'
                  >
                    {teacherDetails.x}
                  </a>
                ) : (
                  'N/A'
                )}
              </span>
            </div>
            <div className='rounded-lg border p-4'>
              <strong>YouTube:</strong>{' '}
              <span>
                {teacherDetails.youtube ? (
                  <a
                    href={teacherDetails.youtube}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='text-blue-600'
                  >
                    {teacherDetails.youtube}
                  </a>
                ) : (
                  'N/A'
                )}
              </span>
            </div>
          </div>
        </div>
        <div className='mt-6 flex justify-end'>
          <Button
            type='button'
            className='px-10'
            onClick={handleConfirmDetails}
            isLoading={loading}
          >
            Confirm
          </Button>
        </div>
      </div>
    </div>
  )
}
