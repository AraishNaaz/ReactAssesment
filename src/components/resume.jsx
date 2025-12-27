import React from 'react'
import portfolio from '../assets/portfolioImage.png'
const Resume = () => {
  return (
   <section id='resume' className='portfolio'>
     <div className='portfolio-heading'>
      <h1>Lets have look at my <span>Portfolio</span></h1>
      <button>See All</button>
     </div>
     <div className='portfoliocard'>
     <div className="card">
      <img src={portfolio} alt="" />
      <button className="arrow">→</button>
      <h2>Lirante</h2>
      <div className='popup'>
              <h3>Lirante</h3>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto voluptas corrupti praesentium, 
              quis magni molestiae tempore accusantium.Veniam dolores sint hic?
              </p>
              </div>
     </div>
     <div className="card">
      <img src={portfolio} alt="" />
      <button className="arrow">→</button>
      <h2>Lirante</h2>
      <div className='popup'>
              <h3>Lirante</h3>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto voluptas corrupti praesentium, 
              quis magni molestiae tempore accusantium.Veniam dolores sint hic?
              </p>
              </div>
     </div>
     </div>
     
     <div className='slider-dots'>
      <span className='active'></span>
      <span></span>
      <span></span>
      <span></span>
     </div>

     <div className='btn-group'>
     <button>Landing Page</button>
     <button>Product Design</button>
     <button>Animation</button>
     <button>Glassmorphism</button>
     <button>Cards</button>
     </div>

     <div className='resume-footer'> 
      <h1>
        Lirante- Food Delivery Solution<button className='footer-arrow'>↗</button>
      </h1>
      <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. <br />
      velit praesentium debitis ratione aliquid iusto aperiam aliquam quibusdam dicta neque fugiat!</p>
     </div>
   </section>
  )
}

export default Resume