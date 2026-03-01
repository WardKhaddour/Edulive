import { createContext } from 'react'

type UploadFilesContextValue = {
  files: (File | string)[]
  addFiles: (file: File[]) => void
  removeFile: (index: number) => void
}

export const UploadFilesContext = createContext<
  UploadFilesContextValue | undefined
>(undefined)
