export interface ISerializeToFormData {
  mapToFormData(document: string, variables?: Record<string, unknown>): FormData
}
