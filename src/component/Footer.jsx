import Link from 'next/link'
import React from 'react'

export default function Footer() {
  return (
    <div className=" text-white py-6">
        <div className="container mx-auto text-center underline">
            <Link href="/">Back to Home</Link>
        </div>
    </div>
  )
}
