"use client"
import { useRouter } from 'next/navigation';
import React from 'react'

export default function Banner() {
    const router = useRouter();
    const handleBtn = () => {
        const password = prompt("Please enter your password to share your story:");
        if (password === "1234") {
          router.push("/dashboard");
        } else {
          alert("Incorrect password. Access denied.");
        }

    }

  return (
    <div className='text-center space-y-5 bg-linear-60 to-sky-900 from-sky-950 p-10 rounded'>
        <h2 className='text-4xl font-bold'>Welcome to Dev-Story Banner</h2>
        <button
        onClick={handleBtn}
         className='px-4 py-2 bg-sky-700 text-white rounded-2xl cursor-pointer hover:bg-red-900'>Share Story</button>
    </div>
  )
}
