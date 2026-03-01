import extractFiles from 'extract-files/extractFiles.mjs'
import { ExtractableFile } from 'extract-files/isExtractableFile.mjs'
import { ISerializeToFormData } from '../adapters/serialize-to-form-data.interface'

export class SerializeToFormData implements ISerializeToFormData {
  mapToFormData(document: string, variables?: Record<string, unknown>) {
    const { clone, files } = extractFiles(variables, this.isExtractable)
    const map: Record<string, string[]> = {}
    let fileIndex = 0

    const formData = new FormData()

    formData.append(
      'operations',
      JSON.stringify({
        query: document,
        variables: clone,
      }),
    )
    if (files && files.size > 0) {
      files.forEach(([key], value) => {
        if (value instanceof File || value instanceof Blob) {
          map[fileIndex] = [`variables.${key}`]
          fileIndex++
        }
      })
    }
    formData.append('map', JSON.stringify(map))
    fileIndex = 0
    if (files && files.size > 0) {
      files.forEach((_, value) => {
        if (value instanceof File || value instanceof Blob) {
          formData.append(fileIndex.toString(), value)
          fileIndex++
        }
      })
    }
    return formData
  }
  private isExtractable(value: unknown): value is ExtractableFile {
    return (
      value instanceof File ||
      value instanceof Blob ||
      value instanceof FileList
    )
  }
}
