import Link from 'next/link'
import React from 'react'

export default function ServicesPage() {

 const data = [
  {

    "_id": "64fc12ab9f5e8a7d91b23f01",
    "service_name": "Web Development",
    "service_image": "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800",
    "service_description": "We build responsive and modern websites using the latest technologies."
  },
  {
    "_id": "64fc12ab9f5e8a7d91b23f02",
    "service_name": "Mobile App Development",
    "service_image": "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800",
    "service_description": "Custom mobile applications for Android and iOS platforms."
  },
  {
    "_id": "64fc12ab9f5e8a7d91b23f03",
    "service_name": "UI/UX Design",
    "service_image": "https://images.unsplash.com/photo-1603791440384-56cd371ee9a7?w=800",
    "service_description": "Creative and user-friendly interface design for web and mobile apps."
  },
  {
    "_id": "64fc12ab9f5e8a7d91b23f04",
    "service_name": "Digital Marketing",
    "service_image": "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800",
    "service_description": "Boost your business with SEO, social media marketing, and online advertising."
  },
  {
    "_id": "64fc12ab9f5e8a7d91b23f05",
    "service_name": "Cloud Solutions",
    "service_image": "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=800",
    "service_description": "Secure and scalable cloud hosting and deployment solutions."
  }
]


  return (
    <div>
        <p className='font-bold text-3xl'>
             ServicesPage
            </p>
            {
                data.map((d) =>{
                   return(
                    <div
                    key={d._id}
                     className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  gap-6 p-4' >
                        <Link href={`/services/${d._id}`}>
                        <img   className='rounded-4xl shadow-amber-400'
                        src={d.service_image}></img>
                        </Link>
                    </div>
                   )
                })
            }
    </div>
  )
}
