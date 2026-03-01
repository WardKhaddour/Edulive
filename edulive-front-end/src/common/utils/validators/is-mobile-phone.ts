import validateIsMobilePhone from 'validator/lib/isMobilePhone'

export const isMobilePhone = (phoneNumber: string) =>
  validateIsMobilePhone(phoneNumber, 'any', { strictMode: false })
