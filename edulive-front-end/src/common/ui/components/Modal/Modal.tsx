import { ReactNode, createContext, useCallback, useState } from 'react'
import { createPortal } from 'react-dom'
import { useModal } from './useModal'

type ModalContextValue = {
  activeWindow: string
  openModal: (window: string) => void
  closeModal: () => void
}

export const ModalContext = createContext<ModalContextValue | undefined>(
  undefined,
)

type ChildrenProps = {
  children: ReactNode | ReactNode[]
}

export const Modal = ({ children }: ChildrenProps) => {
  const [activeWindow, setActiveWindow] = useState('')
  const closeModal = useCallback(() => setActiveWindow(''), [])
  const openModal = useCallback(setActiveWindow, [setActiveWindow])

  return (
    <ModalContext.Provider value={{ activeWindow, closeModal, openModal }}>
      {children}
    </ModalContext.Provider>
  )
}

type OpenModal = {
  children: ReactNode
  name: string
}

const Open: React.FC<OpenModal> = ({ children, name }) => {
  const { openModal } = useModal()

  return <span onClick={() => openModal(name)}>{children}</span>
}

type CloseModalButton = {
  children: ReactNode
}

const Close: React.FC<CloseModalButton> = ({ children }) => {
  const { closeModal } = useModal()

  return <span onClick={closeModal}>{children}</span>
}

type WindowProps = {
  name: string[]
  onClose?: () => void
  children: ReactNode | ReactNode[]
  active?: string | null
  position?: 'top' | 'center' | 'fullscreen'
  windowClassName?: string
}

const Window: React.FC<WindowProps> = ({
  children,
  name,
  onClose,
  active,
  position = 'center',
  windowClassName = '',
}) => {
  const { activeWindow, closeModal } = useModal()

  const show = name.includes(activeWindow || active || '')

  const handleCloseModal = useCallback(() => {
    closeModal()
    onClose?.()
    return null
  }, [closeModal, onClose])

  if (!show) return null

  return createPortal(
    <div
      onClick={handleCloseModal}
      className={`fixed left-0 top-0 flex h-full w-full ${position === 'center' && 'items-center'} z-30 justify-center bg-grey bg-opacity-80`}
    >
      <div
        onClick={e => e.stopPropagation()}
        className={`${position === 'fullscreen' ? 'h-full w-full' : ''} ${windowClassName} animate-fade-down rounded-lg animate-duration-300`}
      >
        {children}
      </div>
    </div>,
    document.body,
  )
}

Modal.Open = Open
Modal.Close = Close
Modal.Window = Window
