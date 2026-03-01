import { SearchIcon } from '@/assets/icons'
import { SEARCH_BY_NAME } from '@/common/constants/query-params'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

type Props = {
  className?: string
}

export const Search: React.FC<Props> = ({ className = '' }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const navigate = useNavigate()
  return (
    <form
      className='relative'
      onSubmit={e => {
        e.preventDefault()
        navigate(SEARCH_BY_NAME(searchTerm))
      }}
    >
      <SearchIcon className='absolute left-1 top-1/2 h-5 w-5 -translate-y-1/2' />
      <input
        type='text'
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
        className={`h-full w-full rounded bg-lightGrey py-1 ps-8 outline outline-1 outline-primary focus:border-0 focus:outline-none focus:outline-primary ${className}`}
        placeholder='Search to learn'
      />
    </form>
  )
}
