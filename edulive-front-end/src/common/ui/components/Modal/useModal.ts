import { useContext } from 'react'
import { ModalContext } from './Modal'

export const useModal = () => {
  const context = useContext(ModalContext)
  if (!context) throw new Error('useModal was used outside Modal Provider')

  const { closeModal, openModal, activeWindow } = context

  return { activeWindow, openModal, closeModal }
}
