import validateIsEmail from 'validator/lib/isEmail'

export const isEmail = (email:string)=>validateIsEmail(email)