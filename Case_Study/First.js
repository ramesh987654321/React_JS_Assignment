import React from 'react'
import './First.css'

const First = () => {
  return (
    <div className="main-container">
      <h2>Creating the Nursery Page</h2>
      <p>
        Welcome to our nursery landing page! Select your location and explore beautiful flowers.
      </p>

      <label htmlFor="location">Choose Location:</label>
      <select id="location" className="dropdown" defaultValue="Bangalore">
        <option>Chennai</option>
        <option>Bangalore</option>
        <option>Mumbai</option>
        <option>Delhi</option>
      </select>

      <h3>Available Flowers:</h3>
      <ul className="flower-list">
        <li>Rose</li>
        <li>Lily</li>
        <li>Tulip</li>
        <li>Sunflower</li>
        <li>Jasmine</li>
      </ul>
    </div>
  )
}

export default First
