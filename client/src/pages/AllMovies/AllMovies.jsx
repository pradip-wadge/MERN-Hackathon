import React, { useEffect, useState } from "react";
import './AllMovies.css'
import { getMovies } from '../../services/users'
import Navbar from "../../components/Navbar/Navbar";

export default function AllMovies() {

    function onCreateReview(){
        
    }

  const [movies, setProperties] = useState([])

  const getPropertiesList = async () => {
    const response = await getMovies()
    console.log(response)
    if (response['status'] == 'success') {
      // set the properties and re-render the component UI
      setProperties(response['data'])
    }
  }

  useEffect(() => {
    // load the properties automatically when this component is launched
    getPropertiesList()
  }, [])
    
  return (
    <div>
      <Navbar />

      <div className="all-movies-container">
        <h1>All Movies</h1>

        <div className="movies-grid">
          {movies.map((movie, index) => (
            <div key={index} className="movie-card">
              <h2>{movie.title}</h2>

              <p>
                <strong>Release Date:</strong> {new Date(movie.release).toISOString().split("T")[0]}
              </p>

              <button onClick={onCreateReview} className="review-btn">
                Review this Movie
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
