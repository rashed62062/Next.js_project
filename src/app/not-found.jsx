import Link from 'next/link'
import React from 'react'

export default function NotFoundPage404() {
  return (
    <div className='flex justify-center items-center w-full h-full'>
      <div className='bg-base-300'>
          <h1>404 Not Found</h1>
        <button className='btn btn-error'>
            <Link href='/'>Go Back To Home </Link>
        </button>
      </div>
    </div>
  )
}
