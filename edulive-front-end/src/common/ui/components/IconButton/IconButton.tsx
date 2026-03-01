import { ButtonHTMLAttributes } from 'react'

type Props = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
  icon: React.ReactNode
}

export const IconButton: React.FC<Props> = ({ icon, ...rest }) => {
  return (
    <button
      {...rest}
      className={`flex h-10 w-10 items-center justify-center rounded-full border border-solid border-darkPurple bg-lighterGrey1 p-2 ${rest.className}`}
    >
      {icon}
    </button>
  )
}
