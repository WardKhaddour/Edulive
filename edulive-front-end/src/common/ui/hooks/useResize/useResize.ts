import { useEffect, useRef, useState } from 'react'

export const useResize = <T extends HTMLElement>(trigger?: boolean) => {
  const ref = useRef<T>(null)
  const [size, setSize] = useState({
    width: 0,
    height: 0,
  })

  useEffect(() => {
    const updateSize = () => {
      if (ref.current) {
        const { width, height } = ref.current.getBoundingClientRect()
        setSize({ width, height })
      }
    }

    const observer = new ResizeObserver(entries => {
      const entry = entries[0]
      setSize({
        width: entry.contentRect.width,
        height: entry.contentRect.height,
      })
    })

    if (ref.current) {
      updateSize()
      observer.observe(ref.current)
    }

    const handleResize = () => {
      if (ref.current) {
        observer.unobserve(ref.current)
        observer.observe(ref.current)
      }
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      observer.disconnect()
    }
  }, [trigger])

  return { ref, size }
}
