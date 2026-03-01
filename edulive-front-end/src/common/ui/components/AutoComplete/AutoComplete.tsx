import { useClickOutside } from '@/common/ui/hooks'
import { InputHTMLAttributes } from 'react'
import { Spinner } from '../Spinner/Spinner'
import { useAutoComplete } from './useAutoComplete'

type Props<T> = {
  suggestions: { label: string; value: T; render?: React.ReactNode }[]
  value: string
  onChange: (value: string) => void
  onSelect?: (value: T) => void
  isLoading?: boolean
  classNames?: {
    container?: string
    input?: string
    suggestions?: string
    suggestion?: (active: boolean) => string
  }
} & Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'value' | 'onChange' | 'className' | 'onKeyDown' | 'type' | 'onSelect'
>

export const Autocomplete = <T,>({
  classNames = {
    container: '',
    input: '',
    suggestion: () => '',
    suggestions: '',
  },
  suggestions,
  isLoading = false,
  value,
  onChange,
  onSelect,
  ...rest
}: Props<T>) => {
  const {
    activeSuggestionIndex,
    filteredSuggestions,
    showSuggestions,
    setShowSuggestions,
    handleChange,
    handleClick,
    handleKeyDown,
  } = useAutoComplete({
    suggestions,
    onChange,
    onSelect,
    value,
  })
  const ref = useClickOutside<HTMLDivElement>(() => setShowSuggestions(false))

  return (
    <div className={`relative w-full ${classNames.container}`} ref={ref}>
      <input
        {...rest}
        type='text'
        className={classNames?.input}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        onFocus={() => setShowSuggestions(true)}
        value={value}
      />
      {isLoading && (
        <span className='absolute right-0 top-1/2 -translate-y-1/2'>
          <Spinner size='sm' color='darkGrey' />
        </span>
      )}
      {showSuggestions &&
        Boolean(suggestions.length || filteredSuggestions.length) && (
          <ul
            className={`absolute mt-1 w-full text-primary ${classNames?.suggestions}`}
          >
            {(filteredSuggestions.length
              ? filteredSuggestions
              : suggestions
            ).map((suggestion, index) => (
              <li
                key={suggestion.label}
                className={`cursor-pointer ${classNames?.suggestion?.(
                  index === activeSuggestionIndex,
                )}`}
                onClick={e => handleClick(e, index)}
              >
                {suggestion.render ? suggestion.render : suggestion.label}
              </li>
            ))}
          </ul>
        )}
    </div>
  )
}
