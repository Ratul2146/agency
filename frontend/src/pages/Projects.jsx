import React, { useState, useEffect } from 'react'
import './Projects.css'

function Projects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Fetch projects from your backend
    const fetchProjects = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/projects')
        const data = await response.json()
        setProjects(data)
      } catch (error) {
        console.error('Error fetching projects:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchProjects()
  }, [])

  if (loading) {
    return <div className="loading">Loading projects...</div>
  }

  return (
    <div className="projects-page">
      <div className="container">
        <h2 className="section-title">Our Projects</h2>
        <div className="projects-grid">
          {projects.map((project) => (
            <div className="project-card" key={project.id}>
              <img 
                src={`https://via.placeholder.com/300x200/667eea/white?text=${project.title}`} 
                alt={project.title}
              />
              <h3>{project.title}</h3>
              <p>{project.category}</p>
              <p>{project.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Projects