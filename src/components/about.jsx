import React from 'react'

const About = () => {
  return (
    <section id='about' className='abouts'>
      <div className='about-heading'>
      <h1>My <span>Work Experience</span></h1>
    </div>
    <div className='main-content'>
    <div className='left'>
      <h3>
        Cognizant, Mumbai <br />
      <span>Sept 2016 - July 2020</span>
      </h3>
      <h3>
        Sugee Pvt. limited, Mumbai <br />
        <span>Sept 2020 - July 2023</span>
      </h3>
      <h3>
        Cinetstox, Mumbai <br />
        <span>Sept 2023</span>
      </h3>
    </div>
    <div className='center'>
     <div className='timeline'>
      <div className='node orange'></div>
      <div className='node dark'></div>
      <div className='node orange'></div>
     </div>
    </div >
    <div className='right'>
       <h3>
        Experienced Designer <br />
      <span>Lorem ipsum dolor sit amet consectetur adipisicing elit. Delectus!</span>
      </h3>
      <h3>
        UI/UX Designer <br />
        <span>Lorem ipsum dolor sit amet consectetur adipisicing elit. Veniam.</span>
      </h3>
      <h3>
        Lead UX Designer<br />
        <span>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Reprehenderit.</span>
      </h3>
    </div>
    </div>
    </section>
  )
}

export default About