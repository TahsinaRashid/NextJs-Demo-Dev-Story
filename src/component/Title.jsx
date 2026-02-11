import React, { Children } from 'react'

export default function Title({children}) {
  return (
    <div className='bg-linear-60 from-sky-700 to-sky-950 py-4 text-white rounded items-center text-center'>
        <h2 className='text-5xl font-bold'>
            {children}
        </h2>
    </div>
  )
}
