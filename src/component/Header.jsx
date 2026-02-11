'use client'
import { usePathname } from 'next/navigation'
import React from 'react'
import NavLink from './NavLink';
import Link from 'next/link';

export default function Header() {
    const pathname=usePathname();
    if(pathname.startsWith('/dashboard')){
        return <></>;}

  return (
    <div>
        <header className="px-4 py-3 border-b-2 border-b-blue-800 flex justify-between items-center flex-wrap">
          <Link className="text-lg font-semibold" href="/">🦚Dev-Story</Link>

          <nav className='space-x-5'>
            <NavLink href="/about">About</NavLink>
            <NavLink href="/stories">Story</NavLink>
            <NavLink href="/tutorials">Tutorials</NavLink>
            <NavLink href="/login">Login</NavLink>
            <NavLink href="/register">Register</NavLink>
          </nav>
        </header>
    </div>
  )
}
