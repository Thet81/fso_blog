import axios from 'axios'
const baseUrl = '/api/blogs'

const getAll = () => {
  const request = axios.get(baseUrl)
  return request.then(response => response.data)
}

const createBlog = async(object)=> {
  const request = await axios.post(baseUrl,object)
  return request.data
}

const updateLike = async(object)=> {
  const request = await axios.put(baseUrl, object)
  return request.data
}

export default { 
  getAll,
  createBlog,
 }