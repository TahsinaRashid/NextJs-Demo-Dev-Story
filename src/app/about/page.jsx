import Title from '@/component/Title'
import Link from 'next/link'
import React from 'react'

export default function about() {
  return (
    <div>
        <Title>Welcome to About Page</Title>
        <nav className='space-x-5 items-center text-center text-lg font-medium underline'>
            <Link href="/about/teams">Teams</Link>
            <Link href="/about/contact">Contact</Link>
        </nav>
    </div>
  )
}
