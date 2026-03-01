import { useState } from 'react'
import Slider, {
  CustomArrowProps,
  ResponsiveObject,
  Settings,
} from 'react-slick'
import 'slick-carousel/slick/slick-theme.css'
import 'slick-carousel/slick/slick.css'

const PreviousArrow: React.FC<CustomArrowProps> = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`absolute left-0 top-1/2 z-50 h-10 w-10 -translate-x-full -translate-y-1/2 justify-center bg-darkGrey1 shadow shadow-black transition-colors [clip-path:polygon(0%_50%,50%_100%,50%_0)] hover:bg-darkGrey1 hover:bg-opacity-75`}
    />
  )
}

const NextArrow: React.FC<CustomArrowProps> = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`absolute right-0 top-1/2 z-50 h-10 w-10 -translate-y-1/2 translate-x-full justify-center bg-darkGrey1 shadow shadow-black transition-colors [clip-path:polygon(50%_50%,0_100%,0_0)] hover:bg-darkGrey1 hover:bg-opacity-75`}
    />
  )
}

type Props<T> = {
  slides: T[]
  onChange?: (slide: number) => void
  render: (item: T, key: React.Key) => React.ReactNode
  slidesToShow?: number
  infinite?: boolean
  showDots?: boolean
  showArrows?: boolean
  className?: string
  dotsClassName?: string
  responsive?: ResponsiveObject[]
  NextArr?: React.FC<CustomArrowProps>
  PrevArr?: React.FC<CustomArrowProps>
  renderDot?: (index: number) => JSX.Element
  autoplay?: boolean
}

export const Carousel = <T,>({
  slides,
  render,
  slidesToShow = 1,
  showArrows = false,
  showDots = false,
  infinite = false,
  className = '',
  dotsClassName,
  responsive = [],
  NextArr,
  PrevArr,
  autoplay,
  renderDot,
  onChange,
}: Props<T>) => {
  const [currentSlide, setCurrentSlide] = useState(0)

  const settings: Settings = {
    dots: showDots,
    arrows: showArrows,
    className,
    infinite,
    autoplay,
    slidesToShow,
    nextArrow: NextArr ? <NextArr /> : <NextArrow />,
    prevArrow: PrevArr ? <PrevArr /> : <PreviousArrow />,
    beforeChange: (_, next) => {
      setCurrentSlide(next)
      onChange?.(next)
    },
    dotsClass: `slick-dots slick-thumb bottom-8 ${dotsClassName ? dotsClassName : '!flex justify-center items-center gap-0'}`,
    customPaging: renderDot
      ? renderDot
      : index => (
          <div className='w-8'>
            <div
              className={`inline-block h-2 transition-all duration-200 ${
                index === currentSlide
                  ? 'w-8 rounded-lg bg-primary'
                  : 'w-2 rounded-full bg-secondary'
              }`}
            ></div>
          </div>
        ),
    responsive,
  }

  return (
    <Slider {...settings}>
      {slides.map((slide, index) => (
        <div>{render(slide, index)}</div>
      ))}
    </Slider>
  )
}
