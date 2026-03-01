import { useContext } from 'react'
import { UploadFilesContext } from './UploadFilesContext'

export const useUploadFiles = () => {
  const context = useContext(UploadFilesContext)
  if (!context) {
    throw new Error('useUploadFiles was used outside UploadFilesContext')
  }

  return context
}
