import React from 'react'

export default function DashboardLayout({ children }) {
    return (
        <div>
            <div className='grid grid-cols-12'>
                {/* Side Navar */}

                <div className='col-span-3'>
                    <ul className=' mt-5'>
                        <li>Home</li>
                        <li>UserList</li>
                        <li></li>
                        <li></li>
                        <li></li>
                    </ul>

                </div>
                {/* Dashboard Content */}
                <div className='col-span-9'>

                    {children}

                </div>

            </div>


        </div>
    )
}
