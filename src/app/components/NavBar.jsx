"use client";
import { usePathname } from 'next/navigation'
import React from 'react'

export default function NavBar() {
     const pathname = usePathname();
console.log(pathname);
if(!pathname.includes('dashboard'))
{
 return (
        <div>
            <nav className='flex justify-center '>
                <ul className=' flex justify-between w-1/2'>
                    <li >
                <a href="/home"> Home</a>
                    </li>
                    <li>
                     <a href="/services">
                           services
                     </a>
                    </li>
                    <li>
                        <a href="/about">
                        About
                        </a>
                    </li>
                </ul>
            </nav>
        </div>
    )
}
else{
    return <></>;
}
   
}
