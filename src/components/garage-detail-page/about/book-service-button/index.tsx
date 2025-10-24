'use client'
import React, { useState } from 'react'
import Button from '@/components/common/user/button'

const BookServiceButton: React.FC<{ children: React.ReactNode, placeholder: React.ReactNode, className?: string, type: string }> = ({ children, placeholder, className, type }) => {
  const [bookService, setBookService] = useState(false)

  const handleBookService = () => {
    setBookService(true)
  }

  return (
    <Button className={`border lg:text-base text-xs border-Primary w-full text-white ${className}`} onClick={handleBookService}>
      {bookService ? <a className='' href={`${type}${children}`}>{children}</a> : placeholder}
    </Button>
  )
}

export default BookServiceButton
