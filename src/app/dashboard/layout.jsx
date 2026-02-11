import Link from 'next/link'
import React from 'react'

export default function Dashboardlayout({children}) {
  return (
    <div className="grid grid-cols-12 gap-4 min-h-screen">
        <div className='col-span-3 border-r-2'>
 <Link className="text-lg font-semibold" href="/">🦚Dev-Story</Link>           
  <div className='flex flex-col gap-5 min-h-screen mt-5'>
                <Link className='text-black py-2 px-4 w-full bg-gray-200 rounded hover:bg-gray-400' href="/dashboard/add-story">Add Story</Link>
                <Link className='text-black py-2 px-4 w-full bg-gray-200 rounded hover:bg-gray-400' href="/dashboard/my-profile">My Profile</Link>
                <Link className='text-black py-2 px-4 w-full bg-gray-200 rounded hover:bg-gray-400' href="/dashboard/settings">Settings</Link>
            </div>
        </div>
        <div className='col-span-9 min-h-screen flex justify-center items-center'>{children}</div>
    </div>
  )
}
