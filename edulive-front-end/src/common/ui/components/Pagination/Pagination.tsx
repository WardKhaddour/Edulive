import React from 'react'

type Props = {
  currentPage: number
  lastPage: number
  onChange: (page: number) => void
  classNames?: {
    container?: string
    prevButton?: string
    nextButton?: string
    number?: string
    active?: string
  }
}

const buttonClassName = (isActive: boolean) =>
  `mx-1 rounded border px-3 py-1 transition-colors hover:bg-primary hover:bg-opacity-40 hover:text-white ${isActive ? 'bg-primary text-lightGrey2' : 'bg-lightGrey2 text-primary'}`

const renderPageNumbers = (
  currentPage: number,
  lastPage: number,
  handlePageChange: (page: number) => void,
  buttonClassName: (isActive: boolean) => string,
) => {
  const pageNumbers = []
  const maxPageNumbersToShow = 2
  const halfPageNumbersToShow = Math.floor(maxPageNumbersToShow / 2)

  let startPage = Math.max(currentPage - halfPageNumbersToShow, 1)
  let endPage = Math.min(currentPage + halfPageNumbersToShow, lastPage)

  if (currentPage - 1 <= halfPageNumbersToShow) {
    endPage = Math.min(maxPageNumbersToShow, lastPage)
  }

  if (lastPage - currentPage <= halfPageNumbersToShow) {
    startPage = Math.max(lastPage - maxPageNumbersToShow + 1, 1)
  }

  if (startPage > 1) {
    pageNumbers.push(
      <button
        key={1}
        onClick={() => handlePageChange(1)}
        className={buttonClassName(currentPage === 1)}
      >
        1
      </button>,
    )
    if (startPage > 2) {
      pageNumbers.push(
        <span key='start-dots' className='mx-1'>
          ...
        </span>,
      )
    }
  }

  for (let i = startPage; i <= endPage; i++) {
    pageNumbers.push(
      <button
        key={i}
        onClick={() => handlePageChange(i)}
        className={buttonClassName(currentPage === i)}
      >
        {i}
      </button>,
    )
  }

  if (endPage < lastPage) {
    if (endPage < lastPage - 1) {
      pageNumbers.push(
        <span key='end-dots' className='mx-1'>
          ...
        </span>,
      )
    }
    pageNumbers.push(
      <button
        key={lastPage}
        onClick={() => handlePageChange(lastPage)}
        className={buttonClassName(currentPage === lastPage)}
      >
        {lastPage}
      </button>,
    )
  }

  return pageNumbers
}

export const Pagination: React.FC<Props> = ({
  currentPage,
  lastPage,
  onChange,
  classNames,
}) => {
  const handlePageChange = (page: number) => {
    if (page > 0 && page <= lastPage) {
      onChange(page)
    }
  }

  return (
    <div className={`my-4 flex justify-center ${classNames?.container}`}>
      <button
        onClick={() => handlePageChange(currentPage - 1)}
        className={`bg-lightGrey2 mx-1 rounded border px-3 py-1 text-primary hover:bg-primary hover:bg-opacity-40 hover:text-white ${classNames?.prevButton}`}
        disabled={currentPage === 1}
      >
        &lt;
      </button>
      {renderPageNumbers(
        currentPage,
        lastPage,
        handlePageChange,
        buttonClassName,
      )}
      <button
        onClick={() => handlePageChange(currentPage + 1)}
        className={`bg-lightGrey2 mx-1 rounded border px-3 py-1 text-primary hover:bg-primary hover:bg-opacity-40 hover:text-white ${classNames?.nextButton}`}
        disabled={currentPage === lastPage}
      >
        &gt;
      </button>
    </div>
  )
}
