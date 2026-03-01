import { Variables } from 'graphql-request'

const serializeFormData = (query: string, variables: Variables): FormData => {
  const formData = new FormData()

  const operations = {
    query,
    variables: {},
  }

  const map: Record<string, string[]> = {}
  let fileIndex = 0

  for (const [key, value] of Object.entries(variables)) {
    if (value instanceof File) {
      map[fileIndex] = [`variables.${key}`]
      formData.append(fileIndex.toString(), value)
      fileIndex += 1
    } else (operations.variables as Record<string, string>)[key] = value
  }

  formData.append('operations', JSON.stringify(operations))
  formData.append('map', JSON.stringify(map))

  return formData
}

export default serializeFormData
