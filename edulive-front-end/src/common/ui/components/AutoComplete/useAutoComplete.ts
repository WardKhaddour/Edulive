import { ChangeEvent, useEffect, useState } from 'react'

type Props<T> = {
  suggestions: { label: string; value: T; render?: React.ReactNode }[]
  onChange: (values: string) => void
  onSelect?: (value: T) => void
  value: string
}

export const useAutoComplete = <T>({
  value,
  suggestions,
  onChange,
  onSelect,
}: Props<T>) => {
  const [filteredSuggestions, setFilteredSuggestions] = useState(suggestions)
  const [activeSuggestionIndex, setActiveSuggestionIndex] = useState<number>(0)
  const [showSuggestions, setShowSuggestions] = useState<boolean>(false)

  useEffect(() => {
    setFilteredSuggestions(suggestions)
  }, [suggestions])

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const userInput = e.currentTarget.value
    const filteredSuggestions = suggestions.filter(
      suggestion =>
        suggestion.label.toLowerCase().indexOf(userInput.toLowerCase()) > -1,
    )

    setActiveSuggestionIndex(0)
    setFilteredSuggestions(filteredSuggestions)
    setShowSuggestions(true)
    onChange(userInput)
  }

  const handleClick = (_: React.MouseEvent<HTMLLIElement>, index?: number) => {
    setFilteredSuggestions([])
    setActiveSuggestionIndex(0)
    setShowSuggestions(false)
    if (index === undefined) {
      return
    }
    if (value && filteredSuggestions[index]) {
      onChange(filteredSuggestions[index].label)
      return onSelect?.(filteredSuggestions[index].value)
    }
    onChange(suggestions[index].label)
    return onSelect?.(suggestions[index].value)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      onChange(filteredSuggestions[activeSuggestionIndex].label)
      onSelect?.(filteredSuggestions[activeSuggestionIndex].value)
      setActiveSuggestionIndex(0)
      setShowSuggestions(false)
      return
    }
    if (e.key === 'ArrowUp') {
      if (activeSuggestionIndex === 0)
        return setActiveSuggestionIndex(filteredSuggestions.length - 1)
      return setActiveSuggestionIndex(activeSuggestionIndex - 1)
    }
    if (e.key === 'ArrowDown') {
      if (activeSuggestionIndex === filteredSuggestions.length - 1)
        return setActiveSuggestionIndex(0)
      return setActiveSuggestionIndex(activeSuggestionIndex + 1)
    }
  }

  return {
    activeSuggestionIndex,
    filteredSuggestions,
    showSuggestions,
    setShowSuggestions,
    handleChange,
    handleClick,
    handleKeyDown,
  }
}
