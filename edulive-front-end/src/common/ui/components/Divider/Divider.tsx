type Props = {
  color?:
    | 'primary'
    | 'red'
    | 'lightRed'
    | 'white'
    | 'grey'
    | 'lightBlue'
    | 'lighterBlue'
    | 'lighterBlue1'
    | 'yellow'
    | 'green'
    | 'lightGrey'
    | 'lightGrey1'
    | 'lightGrey2'
    | 'darkGrey'

  className?: string
  style?: 'solid' | 'dashed' | 'dotted'
}

const borders = {
  primary: 'border-primary',
  red: 'border-red',
  lightRed: 'border-lightRed',
  white: 'border-white',
  grey: 'border-grey',
  lightBlue: 'border-lightBlue',
  lighterBlue: 'border-lighterBlue',
  lighterBlue1: 'border-lighterBlue1',
  yellow: 'border-yellow',
  green: 'border-green',
  lightGrey: 'border-lightGrey',
  lightGrey1: 'border-lightGrey1',
  lightGrey2: 'border-lightGrey2',
  darkGrey: 'border-darkGrey',
}

const styles = {
  solid: 'border-solid',
  dashed: 'border-dashed ',
  dotted: 'border-dotted',
}

export const Divider: React.FC<Props> = ({
  color = 'grey',
  style = 'solid',
  className = '',
}) => {
  return (
    <div
      className={`h-px w-full border border-t-0 ${styles[style]} ${borders[color]} ${className}`}
    ></div>
  )
}
