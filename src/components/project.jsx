import React from 'react'
import project from '../assets/project.png'
import hirehover from '../assets/hirehover.png'
const Project = () => {
  return (
    <section id='project' className='projects'>
      <div className='main'>
        <div className='image-wrap'>
          <img src={project} alt="projectImage" className='main-img'/>
          <img src={hirehover} alt="hover" className='doodles' />
        </div>
        <div className='content'>
          <h1>Why <span>Hire me</span>?</h1>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.  omnis fugiat inventore labore expedita quam delectus recusandae doloribus?</p>
          <div className='completed-project'>
            <div>
              <h3>450+</h3>
              <span>
              Project Completed
              </span>
            </div>
           <div>
              <h3>450+</h3>
              <span>
              Project Completed
              </span>
            </div>
          </div>
          <button>Hire me</button>
        </div>
      </div>
    </section>
  )
}

export default Project