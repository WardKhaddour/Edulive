import { useClickOutside } from '@/common/ui/hooks'
import { InputHTMLAttributes, useEffect, useState } from 'react'
import { Spinner } from '../Spinner/Spinner'

export type SelectProps = {
  options: {
    label: string
    value: string | number
    render?: (isSelected: boolean) => React.ReactNode | React.ReactNode
  }[]
  onSelect: (value: string | number) => void
  value: string | number
  className?: string
  optionsClassName?: string
  isLoading?: boolean
  search?: boolean
}

type Props = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'onSelect' | 'value' | 'onChange'
> &
  SelectProps

export const Select: React.FC<Props> = ({
  value,
  options,
  onSelect,
  className = '',
  optionsClassName = '',
  isLoading,
  search,
  ...rest
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [filteredOptions, setFilteredOptions] = useState(options)

  const ref = useClickOutside<HTMLDivElement>(() => {
    setIsOpen(false)
  })

  const toggleDropdown = () => setIsOpen(open => !open)

  const handleSelect = (value: string | number) => {
    onSelect(value)
    setIsOpen(false)
    setSearchQuery('')
  }

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value)
  }

  useEffect(() => {
    if (searchQuery) {
      setFilteredOptions(
        options.filter(option =>
          option.label.toLowerCase().includes(searchQuery.toLowerCase()),
        ),
      )
    } else {
      setFilteredOptions(options)
    }
  }, [searchQuery, options])

  const selectedCity =
    options.find(option => option.value === value)?.label || ''

  return (
    <div className='relative cursor-pointer' ref={ref}>
      <input
        type='text'
        value={selectedCity}
        placeholder='Select an option'
        className={`cursor-pointer ${className}`}
        onClick={toggleDropdown}
        readOnly
        {...rest}
      />
      <span
        className={`absolute right-2 top-1/2 z-0 h-2 w-2 -translate-y-1/2 cursor-pointer rounded-sm border-2 border-solid border-transparent border-r-grey border-t-grey text-xl transition-transform duration-200 ${isOpen ? '-rotate-45' : 'rotate-[135deg]'}`}
        onClick={toggleDropdown}
      />

      <div
        className={`absolute left-0 top-full z-50 w-full rounded-b-md border border-gray-200 shadow-md transition-all duration-200 ${isOpen ? 'max-h-96 overflow-y-auto overflow-x-hidden' : 'h-0 max-h-0 overflow-hidden opacity-0'} ${optionsClassName}`}
      >
        {isOpen && search && !isLoading && (
          <div className='p-2'>
            <input
              type='text'
              placeholder='Search...'
              value={searchQuery}
              onChange={handleSearch}
              className={`h-8 w-full cursor-pointer border-b border-solid border-lightGrey px-2 text-primary outline-none transition-colors focus:border-b-2 focus:border-primary`}
            />
          </div>
        )}
        {isLoading ? (
          <span className='flex justify-center p-4'>
            <Spinner color='darkGrey' size='sm' />
          </span>
        ) : (
          filteredOptions.map(option => (
            <div
              key={option.value}
              className='cursor-pointer px-4 py-2 text-inherit transition-opacity duration-100 hover:opacity-75'
              onClick={() => handleSelect(option.value)}
            >
              {(typeof option.render === 'function'
                ? option.render(selectedCity === option.label)
                : option.render) || option.label}
            </div>
          ))
        )}
      </div>
    </div>
  )
}
