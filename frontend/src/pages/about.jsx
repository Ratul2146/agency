import React from 'react'
import './About.css'

function About() {
  return (
    <div className="about-page">
      <div className="container">
        <div className="about-container">
          <h2>About Marketic</h2>
          <p>
            We are a creative agency founded in 2020 with a mission to help 
            businesses grow online through <span className="highlight-text">exceptional digital experiences</span>.
          </p>
          <br />
          <p>
            Our team of designers and developers work together to create 
            stunning websites that not only look beautiful but also 
            <span className="highlight-text"> drive real results</span> for our clients.
          </p>
          <br />
          <p>
            We believe in combining <span className="highlight-text">beautiful design</span> with 
            <span className="highlight-text"> powerful technology</span> to create websites that 
            perform exceptionally well and deliver measurable growth.
          </p>
        </div>
      </div>
    </div>
  )
}

export default About