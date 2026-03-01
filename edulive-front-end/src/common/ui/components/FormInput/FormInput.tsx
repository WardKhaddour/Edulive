import { InputHTMLAttributes, TextareaHTMLAttributes } from 'react'
import { Controller, useFormContext } from 'react-hook-form'
import DatePicker from '../DateInput/DateInput'
import { PasswordInput } from '../PasswordInput/PasswordInput'
import { PhoneNumberInput } from '../PhoneNumberInput/PhoneNumberInput'
import { Rating } from '../Rating/Rating'
import { RichTextInput } from '../RichTextInput/RichTextInput'
import { Select } from '../Select/Select'
import { TimePicker } from '../TimeInput/TimeInput'
import {
  FilesPreviewProps,
  UploadFiles,
  UploadFilesButtonProps,
} from '../UploadFiles/UploadFiles'

type InputType =
  | 'text'
  | 'email'
  | 'password'
  | 'phone'
  | 'rich-text'
  | 'file'
  | 'select'
  | 'date'
  | 'time'
  | 'rate'

type CommonProps = {
  name: string
  errorClassName?: string
  label?: string
  labelClassName?: string
}

type InputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'onChange' | 'value' | 'type'
> &
  CommonProps

type TextareaProps = Omit<
  TextareaHTMLAttributes<HTMLTextAreaElement>,
  'onChange' | 'value' | 'type'
> &
  CommonProps

type FileInputProps = {
  initialValues?: string[]
  Preview?: React.ElementType
  Button?: UploadFilesButtonProps
} & Omit<FilesPreviewProps, 'container' | 'type'> &
  CommonProps

type SelectProps = {
  options: {
    label: string
    value: string | number
    render?: (isSelected: boolean) => React.ReactNode | React.ReactNode
  }[]
  className?: string
  optionsClassName?: string
  isLoading?: boolean
  search?: boolean
} & CommonProps

function FormInput(props: { type?: 'file' } & FileInputProps): React.ReactNode
function FormInput(props: { type?: InputType } & InputProps): React.ReactNode
function FormInput(
  props: { type?: 'textarea' } & TextareaProps,
): React.ReactNode
function FormInput(props: { type?: 'select' } & SelectProps): React.ReactNode
function FormInput(props: { type?: 'time' } & SelectProps): React.ReactNode
function FormInput(props: { type?: 'date' } & SelectProps): React.ReactNode
function FormInput(props: { type?: 'rate' } & SelectProps): React.ReactNode

function FormInput({
  name,
  className = '',
  errorClassName,
  type = 'text',
  id,
  label,
  labelClassName = '',
  ...rest
}:
  | (InputProps & { type?: InputType })
  | ({ type?: 'textarea' } & TextareaProps)) {
  const { control } = useFormContext()
  const inputClassName = (
    error: object | undefined,
    { fixedHeigh = true }: { fixedHeigh?: boolean } = {},
  ) =>
    `w-full rounded px-1 outline outline-1 focus:outline-2 ${className} ${fixedHeigh ? 'h-10' : ''} ${error ? 'outline-red-400' : 'outline-primary'}`

  switch (type) {
    case 'text':
    case 'email':
      return (
        <Controller
          control={control}
          name={name}
          render={({
            field: { name, value, onChange },
            fieldState: { error },
          }) => (
            <div className='flex w-full flex-col gap-1'>
              {!!label && (
                <label htmlFor={id} className={`text-lg ${labelClassName}`}>
                  {label}
                </label>
              )}
              <input
                {...(rest as InputProps)}
                id={id}
                name={name}
                value={value || ''}
                className={inputClassName(error)}
                onChange={e => onChange(e.target.value)}
              />
              {error?.message && (
                <span className={`text-sm text-red-400 ${errorClassName}`}>
                  {error?.message}
                </span>
              )}
            </div>
          )}
        />
      )
    case 'password':
      return (
        <Controller
          control={control}
          name={name}
          render={({ field, fieldState: { error } }) => (
            <div className='flex w-full flex-col gap-1'>
              {!!label && (
                <label htmlFor={id} className={`text-lg ${labelClassName}`}>
                  {label}
                </label>
              )}
              <PasswordInput
                {...(rest as InputProps)}
                {...field}
                className={inputClassName(error)}
                value={field.value || ''}
                id={id}
              />
              {error?.message && (
                <span className={`text-sm text-red-400 ${errorClassName}`}>
                  {error?.message}
                </span>
              )}
            </div>
          )}
        />
      )
    case 'rich-text':
      return (
        <Controller
          control={control}
          name={name}
          render={({ field, fieldState: { error } }) => (
            <div className='flex w-full flex-col gap-1'>
              {!!label && (
                <label htmlFor={id} className={`text-lg ${labelClassName}`}>
                  {label}
                </label>
              )}
              <RichTextInput
                {...(rest as InputProps)}
                {...field}
                className={`${className}`}
                value={field.value || ''}
                id={id}
              />
              {error?.message && (
                <span className={`text-sm text-red-400 ${errorClassName}`}>
                  {error?.message}
                </span>
              )}
            </div>
          )}
        />
      )
    case 'phone':
      return (
        <Controller
          control={control}
          name={name}
          render={({ field, fieldState: { error } }) => (
            <div className='flex w-full flex-col gap-1'>
              {!!label && (
                <label htmlFor={id} className={`text-lg ${labelClassName}`}>
                  {label}
                </label>
              )}
              <PhoneNumberInput
                {...(rest as InputProps)}
                {...field}
                onChange={({ phoneNumber }) => field.onChange(phoneNumber)}
                className={inputClassName(error)}
                value={field.value || ''}
                id={id}
              />
              {error?.message && (
                <span className={`text-sm text-red-400 ${errorClassName}`}>
                  {error?.message}
                </span>
              )}
            </div>
          )}
        />
      )

    case 'textarea':
      return (
        <Controller
          control={control}
          name={name}
          render={({
            field: { name, value, onChange },
            fieldState: { error },
          }) => (
            <div className='flex w-full flex-col gap-1'>
              {!!label && (
                <label htmlFor={id} className={`text-lg ${labelClassName}`}>
                  {label}
                </label>
              )}
              <textarea
                {...(rest as TextareaProps)}
                id={id}
                name={name}
                value={value || ''}
                className={inputClassName(error, { fixedHeigh: false })}
                onChange={e => onChange(e.target.value)}
              />
              {error?.message && (
                <span className={`text-sm text-red-400 ${errorClassName}`}>
                  {error?.message}
                </span>
              )}
            </div>
          )}
        />
      )
    case 'file':
      // eslint-disable-next-line no-case-declarations
      const { initialValues, Preview, Button } = rest as FileInputProps
      return (
        <Controller
          control={control}
          name={name}
          render={({ field: { onChange } }) => (
            <UploadFiles
              limit={1}
              initialValues={initialValues}
              onChange={([file]) => onChange(file)}
            >
              {Preview && (
                <UploadFiles.Preview
                  container={Preview}
                  {...rest}
                  renderVideo={({ src, handleRemove }) => (
                    <div className='relative h-56 w-56 bg-red-200'>
                      <video
                        autoPlay
                        src={src}
                        className='h-full w-full'
                      ></video>
                      <button
                        className='absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-silver p-2'
                        type='button'
                        onClick={handleRemove}
                      >
                        X
                      </button>
                    </div>
                  )}
                  renderImage={({ src, handleRemove }) => (
                    <div className='relative h-56 w-56 bg-red-200'>
                      <img src={src} className='h-full w-full'></img>
                      <button
                        className='absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-silver p-2'
                        type='button'
                        onClick={handleRemove}
                      >
                        X
                      </button>
                    </div>
                  )}
                />
              )}
              {Button?.element && <UploadFiles.Button {...Button} />}
            </UploadFiles>
          )}
        />
      )

    case 'select':
      return (
        <Controller
          name={name}
          control={control}
          render={({ field, fieldState: { error } }) => (
            <div className='flex w-full flex-col gap-1'>
              {!!label && (
                <label htmlFor={id} className={`text-lg ${labelClassName}`}>
                  {label}
                </label>
              )}{' '}
              <Select
                {...(rest as SelectProps)}
                value={field.value}
                className={inputClassName(error)}
                onSelect={field.onChange}
                options={(rest as SelectProps).options}
              />{' '}
              {error?.message && (
                <span className={`text-sm text-red-400 ${errorClassName}`}>
                  {error?.message}
                </span>
              )}
            </div>
          )}
        />
      )
    case 'date':
      return (
        <Controller
          name={name}
          control={control}
          render={({ field: { value, onChange }, fieldState: { error } }) => (
            <div className='flex w-full flex-col gap-1'>
              {!!label && (
                <label htmlFor={id} className={`text-lg ${labelClassName}`}>
                  {label}
                </label>
              )}{' '}
              <DatePicker
                name={name}
                value={value}
                onChange={onChange}
                className={inputClassName(error)}
              />
              {error?.message && (
                <span className={`text-sm text-red-400 ${errorClassName}`}>
                  {error?.message}
                </span>
              )}
            </div>
          )}
        />
      )
    case 'time':
      return (
        <Controller
          name={name}
          control={control}
          render={({ field: { value, onChange }, fieldState: { error } }) => (
            <div className='flex w-full flex-col gap-1'>
              {!!label && (
                <label htmlFor={id} className={`text-lg ${labelClassName}`}>
                  {label}
                </label>
              )}{' '}
              <TimePicker
                name={name}
                value={value}
                onChange={onChange}
                className={inputClassName(error)}
              />
              {error?.message && (
                <span className={`text-sm text-red-400 ${errorClassName}`}>
                  {error?.message}
                </span>
              )}
            </div>
          )}
        />
      )
    case 'rate':
      return (
        <Controller
          name={name}
          defaultValue={1}
          control={control}
          render={({ field: { value, onChange }, fieldState: { error } }) => (
            <div className='flex w-full flex-col gap-1'>
              {!!label && (
                <label htmlFor={id} className={`text-lg ${labelClassName}`}>
                  {label}
                </label>
              )}{' '}
              <Rating rating={value} onChange={onChange} changeable />
              {error?.message && (
                <span className={`text-sm text-red-400 ${errorClassName}`}>
                  {error?.message}
                </span>
              )}
            </div>
          )}
        />
      )
  }
}

export default FormInput
