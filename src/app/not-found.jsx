import Link from 'next/link'
import React from 'react'

export default function NotFound() {
  return (
    <div className='min-h-screen flex justify-center items-center flex-col gap-5'>
        <h2> 404 - Page Not Found</h2>
        <Link href={"/"} className='underline'> Back To Home</Link>

    </div>
  )
}
