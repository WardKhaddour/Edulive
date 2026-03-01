import { DotsVertical } from '@/assets/icons'
import { useClickOutside } from '@/common/ui/hooks'
import { useState } from 'react'

type Props<T> = {
  render?: (isOpen?: boolean) => React.ReactNode
  options: T[]
  renderOption: (el: T, index?: number) => React.ReactNode
  menuClassName?: string
}

export const Dropdown = <T,>({
  render,
  options,
  renderOption,
  menuClassName,
}: Props<T>) => {
  const [isOpen, setIsOpen] = useState(false)
  const ref = useClickOutside<HTMLDivElement>(() => {
    setIsOpen(false)
  })
  const toggleDropdown = () => {
    setIsOpen(!isOpen)
  }

  return (
    <div ref={ref} className='relative z-50'>
      <button onClick={toggleDropdown}>
        {render?.(isOpen) || <DotsVertical />}
      </button>
      {isOpen && (
        <DropdownMenu
          renderOption={renderOption}
          menuClassName={menuClassName}
          options={options}
        />
      )}
    </div>
  )
}

const DropdownMenu = <T,>({
  options,
  renderOption,
  menuClassName = '',
}: Omit<Props<T>, 'render'>) => {
  return (
    <ul className={`${menuClassName} absolute right-0 w-full py-1`}>
      {options?.map((el, index) => (
        <li key={index} className='cursor-pointer'>
          {renderOption(el, index)}
        </li>
      ))}
    </ul>
  )
}
