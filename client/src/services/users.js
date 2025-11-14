import axios from 'axios'

export async function register(first_name, last_name, email, password, mobile, birth) {
  try {
    // url to send the request
    const url = `http://localhost:4000/user/register`

    // create a body object
    const body = { first_name, last_name, email, password, mobile, birth }

    // send POST request
    const response = await axios.post(url, body)

    // return response body
    return response.data
  } catch (ex) {
    console.log(`exception: `, ex)
  }
}

export async function login(email, password) {
  try {
    // create url
    const url = `http://localhost:4000/user/login`

    // create body
    const body = { email, password }

    // send the POST request
    const response = await axios.post(url, body)

    // return response body
    return response.data
  } catch (ex) {
    console.log(`exception: `, ex)
  }
}

export async function getMovies() {
  try {
    // create url
    const url = `http://localhost:4000/get/allMovies`

    // create headers with require token
    // send GET request and get the response

    const response = await axios.get(url)

    // return response body
    console.log(response)
    return response.data
  } catch (ex) {
    console.log(`exception: `, ex)
  }
}

export async function updatePassword(password, newPassword) {
  try {
    // create url
    const url = `http://localhost:4000/update`

    const body = { password, newPassword }

    // create headers with require token
    // send GET request and get the response

    const response = await axios.post(url, body)

    // return response body
    console.log(response)
    return response.data
  } catch (ex) {
    console.log(`exception: `, ex)
  }
}