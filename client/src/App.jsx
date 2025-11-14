import './App.css'
import { ToastContainer } from 'react-toastify'
import { Navigate, Route, Routes } from 'react-router-dom'

import Login from './pages/Login/Login'
import Register from './pages/Register/Register'
import MovieReviews from './pages/MovieReviews/MovieReviews'
import AllMovies from './pages/AllMovies/AllMovies';
import MyReviews from './pages/MyReviews/MyReviews'
import EditProfile from './pages/EditProfile/EditProfile'
import ChangePassword from './pages/ChangePassword/ChangePassword';
import AllReviews from './pages/AllRevies/AllRevies';
import Share from './pages/Share/Share'

function App() {
  return (
    <div>
      <Routes>
            <Route
              path='/'
              element={<Navigate to='/login' />}
            />
            <Route
              path='login'
              element={<Login />}
            />
            <Route
              path='register'
              element={<Register />}
            />
            <Route
              path='home'
              element={<MovieReviews />}
            />
            <Route
              path='all-movies'
              element={<AllMovies />}
            />
            <Route
              path='my-reviews'
              element={<MyReviews />}
            />
            <Route
              path='change-password'
              element={<ChangePassword />}
            />
            <Route
              path='edit-profile'
              element={<EditProfile />}
            />
            <Route
              path='all-reviews'
              element={<AllReviews />}
            />
            <Route
              path='share-with-me'
              element={<Share />}
            />
          </Routes>
          <ToastContainer />
    </div>
  )
}

export default App
