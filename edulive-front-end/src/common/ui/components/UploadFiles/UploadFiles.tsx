import { ChangeEventHandler, ElementType, ReactNode, useState } from 'react'
import { UploadFilesContext } from './UploadFilesContext'
import { useUploadFiles } from './useUploadFiles'

const filterDuplicates = <T,>(entities: T[]) => {
  const entitiesArray = Array.from(entities)
  const fileArray: File[] = []
  const oldImagesUrlsArray: string[] = []
  entitiesArray.forEach(entity => {
    if (entity instanceof File) {
      fileArray.push(entity)
    } else {
      oldImagesUrlsArray.push(entity as string)
    }
  })

  const uniqueFiles: File[] = []
  const fileNames: string[] = []

  fileArray.forEach(file => {
    if (!fileNames.includes(file.name)) {
      uniqueFiles.push(file)
      fileNames.push(file.name)
    }
  })
  const filteredEntities = [...oldImagesUrlsArray, ...uniqueFiles]
  return filteredEntities
}

type FileType = 'application/pdf' | 'image/*' | 'video/*'

type UploadFilesProps = {
  children: ReactNode | ReactNode[]
  initialValues?: (string | File)[]
  onChange?: (file: (File | string)[]) => void
  limit: number
  onError?: (error: string) => void
}
export const UploadFiles = ({
  children,
  initialValues = [],
  onChange,
  limit = 1,
  onError,
}: UploadFilesProps) => {
  const [files, setFiles] = useState<(File | string)[]>(initialValues)

  const handleAddFiles = (addedFiles: File[]) => {
    if (limit === 1) {
      setFiles([addedFiles[0]])
      onChange?.([addedFiles[0]])
      return
    }
    const allFiles = [...files, ...addedFiles]
    if (allFiles.length > limit) {
      return onError?.('File limit exceeded')
    }
    const updatedFiles = filterDuplicates(allFiles)

    if (updatedFiles.length > limit) {
      return onError?.('File limit exceeded')
    }

    setFiles(updatedFiles)
    onChange?.(updatedFiles)
  }

  const handleRemoveFile = (index: number) => {
    if (index < 0 || index >= files.length) {
      return
    }
    const updatedFiles = [...files]
    updatedFiles.splice(index, 1)
    setFiles(updatedFiles)
    onChange?.(updatedFiles)
  }

  return (
    <UploadFilesContext.Provider
      value={{
        files,
        addFiles: handleAddFiles,
        removeFile: handleRemoveFile,
      }}
    >
      {children}
    </UploadFilesContext.Provider>
  )
}
export type UploadFilesButtonProps = {
  onError?: (error: string) => void
  limit?: number
  maxSize?: number
  types?: FileType[]
  element?: ReactNode
  id: string
}

const UploadFileButton: React.FC<UploadFilesButtonProps> = ({
  id,
  limit = 1,
  maxSize = 5,
  types = ['image/*', 'video/*', 'application/pdf'],
  onError,
  element = 'Upload files',
}) => {
  const { addFiles } = useUploadFiles()

  const handleChangeInput: ChangeEventHandler<HTMLInputElement> = e => {
    const selectedFiles = Array.from(e.target.files || [])

    const sizeExceeded = selectedFiles.some(
      file => file.size > maxSize * 1024 * 1024,
    )
    if (sizeExceeded) {
      return onError?.(`Size limit exceeded ${maxSize}MB`)
    }

    if (limit === 1) {
      return addFiles([selectedFiles[0]])
    }

    if (selectedFiles.length > limit) {
      return onError?.('File limit exceeded')
    }

    addFiles(selectedFiles)
  }

  return (
    <span>
      <label htmlFor={id} className='w-full'>
        {element}
      </label>
      <input
        id={id}
        type='file'
        multiple={limit > 1}
        accept={types.join(', ')}
        className='hidden'
        onChange={handleChangeInput}
      />
    </span>
  )
}

export type FilesPreviewProps = {
  renderImage?: (data: {
    src: string
    name: string
    size: string
    lastModified: string
    index?: number
    handleRemove: () => void
  }) => ReactNode
  renderVideo?: (data: {
    src: string
    name: string
    size: string
    lastModified: string
    handleRemove: () => void
  }) => ReactNode
  renderPdf?: (data: {
    size: string
    name: string
    lastModified: string
    handleRemove: () => void
  }) => ReactNode

  render?: (item: string) => ReactNode

  container?: ElementType
  containerProps?: Record<string, unknown>
}

const FilesPreview: React.FC<FilesPreviewProps> = ({
  container: Container = 'div',
  containerProps,
  renderImage,
  renderVideo,
  renderPdf,
  render,
}) => {
  const { files, removeFile } = useUploadFiles()

  const renderFile = (item: File | string, index: number) => {
    if (typeof item === 'string') {
      const imageRegex = /\.(jpeg|jpg|gif|png)$/i
      const videoRegex = /\.(mp4|webm|mov)$/i
      if (imageRegex.test(item))
        return renderImage?.({
          src: item,
          name: '',
          lastModified: '',
          size: '',
          index,
          handleRemove: () => removeFile(index),
        })
      if (videoRegex.test(item)) {
        return renderVideo?.({
          src: item,
          name: '',
          lastModified: '',
          size: '',
          handleRemove: () => removeFile(index),
        })
      }
      return render?.(item)
    }

    if (item.type === 'application/pdf')
      return renderPdf?.({
        size: item.size.toString(),
        name: item.name,
        lastModified: item.lastModified.toString(),
        handleRemove: () => removeFile(index),
      })
    else if (item.type.includes('image'))
      return renderImage?.({
        src: URL.createObjectURL(item),
        name: item.name,
        size: item.size.toString(),
        lastModified: item.lastModified.toString(),
        handleRemove: () => removeFile(index),
      })
    else if (item.type.includes('video'))
      return renderVideo?.({
        src: URL.createObjectURL(item),
        name: item.name,
        size: item.size.toString(),
        lastModified: item.lastModified.toString(),
        handleRemove: () => removeFile(index),
      })
    return null
  }

  return (
    <Container {...containerProps}>
      {files.map((item, index) => (
        <span
          key={
            typeof item === 'string'
              ? item
              : item.name + item.size + item.lastModified
          }
        >
          {renderFile(item, index)}
        </span>
      ))}
    </Container>
  )
}

UploadFiles.Button = UploadFileButton
UploadFiles.Preview = FilesPreview
