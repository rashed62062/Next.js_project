import React from 'react'

export default  async function ServiceDetailsPage({ params }) {
  const{ id} = params;

 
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
  
    

    const singleData = data.find ( d => d._id ==  id);

  return (
  <div className="  flex justify-center card bg-base-100 w-96 shadow-sm">
  <figure>
    <img
      src={singleData.service_image}
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">{singleData.service_name}</h2>
    <p>{singleData.service_description}</p>
    <p> Id : {id}</p>
    <div className="card-actions justify-end">
      <button className="btn btn-primary">Buy Now</button>
    </div>
  </div>
</div>
  )
}
