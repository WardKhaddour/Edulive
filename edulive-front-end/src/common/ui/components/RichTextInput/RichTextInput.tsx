import 'quill/dist/quill.snow.css'
import { useEffect } from 'react'
import { useQuill } from 'react-quilljs'

type Props = {
  value?: string
  onChange?: (value: string) => void
  className?: string
  id?: string
}

export const RichTextInput: React.FC<Props> = ({
  value = '',
  onChange,
  className = '',
  id,
}) => {
  const { quill, quillRef } = useQuill()

  useEffect(() => {
    if (quill) {
      quill.clipboard.dangerouslyPasteHTML(value)
    }
  }, [quill])

  useEffect(() => {
    if (quill) {
      quill.on('text-change', () => {
        onChange?.(quill.getText())
      })
    }
  }, [quill, quillRef, onChange])

  return (
    <div className={`${className} rounded border border-primary`} id={id}>
      <div ref={quillRef} className='h-auto w-full' />
    </div>
  )
}
