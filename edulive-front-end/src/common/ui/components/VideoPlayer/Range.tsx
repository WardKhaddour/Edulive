import React, { useEffect, useRef, useState } from 'react'

type RangeProps = {
  value: number
  max: number
  loaded?: number
  onChange?: (value: number) => void
  className?: string
  controller?: boolean
}

export const Range: React.FC<RangeProps> = ({
  value,
  max,
  onChange,
  loaded,
  className = '',
  controller = false,
}) => {
  const [isDragging, setIsDragging] = useState(false)
  const progressBarRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging && progressBarRef.current) {
        const { left, width } = progressBarRef.current.getBoundingClientRect()
        const newValue = Math.min(
          Math.max(((e.clientX - left) / width) * max, 0),
          max,
        )
        onChange?.(newValue)
      }
    }

    const handleMouseUp = () => {
      if (isDragging) {
        setIsDragging(false)
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseup', handleMouseUp)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
    }
  }, [isDragging, max, onChange])

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsDragging(true)
    const { left, width } = progressBarRef.current!.getBoundingClientRect()
    const newValue = Math.min(
      Math.max(((e.clientX - left) / width) * max, 0),
      max,
    )
    onChange?.(newValue)
  }

  const progressPercentage = (value / max) * 100
  const loadedPercentage = loaded ? (loaded / max) * 100 : null

  return (
    <div className={`h-1 w-full ${className}`}>
      <div
        className={`relative h-full w-full bg-gray-200`}
        ref={progressBarRef}
        onMouseDown={handleMouseDown}
      >
        <div
          className='absolute left-0 top-0 z-10 h-full rounded-e-lg bg-purple'
          style={{ width: `${progressPercentage}%` }}
        />
        {loadedPercentage && (
          <div
            className='absolute left-0 top-0 h-full rounded-lg bg-darkGrey'
            style={{ width: `${loadedPercentage}%` }}
          />
        )}
        {controller && (
          <div
            className='absolute top-1/2 z-10 h-4 w-4 -translate-y-1/2 cursor-pointer rounded-full bg-white'
            style={{ left: `calc(${progressPercentage}% - 8px)` }}
          />
        )}
      </div>
    </div>
  )
}
