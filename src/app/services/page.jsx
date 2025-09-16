import Link from 'next/link'
import React from 'react'

export default function ServicePage() {
  return (
    <div>
        <p className='text-center text-4xl mt-3.5'>
            ServicePage
        </p>
         <div className=' flex   h-full w-full mt-1.5 justify-center  items-center'>
          <button className='btn btn-info'>
          <Link href='/services/about'  > Service Here </Link>

        </button>
         </div>
    </div>
  )
}
