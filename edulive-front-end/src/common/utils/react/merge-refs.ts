import { MutableRefObject } from 'react'

export const mergeRefs = <T extends HTMLElement>(
  ...refs: MutableRefObject<T | null>[]
) => {
  return (node: T | null) => {
    refs.filter(Boolean).forEach(ref => {
      ref.current = node
    })
  }
}
