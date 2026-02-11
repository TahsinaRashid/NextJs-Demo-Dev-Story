import React from 'react'

export default function Authlayout({children}) {
  return (
    <div className="flex min-h-screen gap-5">
        <div className="flex-2">{children}</div>
        <div className=' flex-1 bg-sky-700 p-5 flex justify-center items-center'><h2 className='text-5xl font-bold'></h2>Welcome for Authentication</div>
     
    </div>
  )
}
