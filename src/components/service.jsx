import React from 'react'
import web from "../assets/web.jpg"
import uiux from "../assets/uiux.jpg"
import landing from "../assets/landing.jpg"
const service = () => {
  const service = [
    {
      title: "UI / UX Design",
      image: uiux,
    },
    {
      title: "Website Design",
      image: web,
    },
    {
      title: "Landing Page",
      image: landing,
    }
  ]
  return (
    <section className='services' id='service'>
      <div className='service-heading'>
        <h2>
          My <span>Services</span>
        </h2>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
      </div>
      <div className='service-cards'>
     {
      service.map((item,idx) => 
      <div className="service-card" key={idx}>
      <h3>{item.title}</h3>
        <span className='horizontal-line'></span>
         <div className="card-image">
              <img src={item.image} alt={item.title} />
            </div>
            <button className="arrow-btn">↗</button>
            
      </div>
     )
    }
      </div>
       {/* SLIDER DOTS */}
      <div className="slider-dots">
        <span className="active"></span>
        <span></span>
        <span></span>
        <span></span>
      </div>

    </section>
  )
}

export default service