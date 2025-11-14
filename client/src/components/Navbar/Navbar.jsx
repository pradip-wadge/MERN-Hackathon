import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav
      className='navbar navbar-expand-lg bg-dark'
      data-bs-theme='dark'
    >
      <div className='container-fluid'>
        <Link
          className='navbar-brand'
          to='/all-movies'
        >
          MovieReviews
        </Link>

        <div
          className='collapse navbar-collapse'
          id='navbarNav'
        >
          <ul className='navbar-nav'>
            <li className='nav-item'>
              <Link
                className='nav-link'
                aria-current='page'
                to='/all-movies'
              >
                All Movies
              </Link>
            </li>
            <li className='nav-item'>
              <Link
                className='nav-link'
                aria-current='page'
                to='/my-reviews'
              >
                My Reviews
              </Link>
            </li>
            <li className='nav-item'>
              <Link
                className='nav-link'
                aria-current='page'
                to='/share-with-me'
              >
                Share With Me
              </Link>
            </li>
            <li className='nav-item'>
              <Link
                className='nav-link'
                aria-current='page'
                to='/all-reviews'
              >
                All Reviews
              </Link>
            </li>
            <li className='nav-item' >
              <Link
                className='nav-link'
                aria-current='page'
                to='/edit-profile'
              >
                Edit Profile
              </Link>
            </li>
            <li className='nav-item'>
              <Link
                className='nav-link'
                aria-current='page'
                to='/change-password'
              >
                Change Password
              </Link>
            </li>
            <li className='nav-item'>
              <Link
                className='nav-link'
                aria-current='page'
                to='/'
              >
                Logout
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
