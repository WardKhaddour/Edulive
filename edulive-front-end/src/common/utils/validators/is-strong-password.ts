import validateIsStrongPassword from 'validator/lib/isStrongPassword'

export const isStrongPassword = (password: string) =>
  validateIsStrongPassword(password)
