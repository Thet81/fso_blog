import { useState, useEffect } from 'react'
import logInService from './services/login'
import Blog from './components/Blog'
import blogService from './services/blogs'
import './App.css'
import LoginForm from './components/LoginForm'
import Togglable from './components/Togglable'
import BlogForm from './components/BlogForm'

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [username, setUserName] = useState("")
  const [password, setPassword] = useState("")
  const [user,setUser] = useState({name : 'Thet'})
  const [error, setError] = useState('')

  useEffect(() => {
    blogService.getAll().then(blogs =>
      setBlogs( blogs )
    )  
  }, [])

  useEffect(()=> {
    const loggedBlogAppUser = window.localStorage.getItem('loggedBlogAppUser')
    if (loggedBlogAppUser) {
      setUser(JSON.parse(loggedBlogAppUser))
    }
  },[])

  const handleLogin = async(e)=> {
    e.preventDefault()
    try {
      const user = await logInService.logIn({username,password})
      setUser(user)
      window.localStorage.setItem('loggedBlogAppUser',JSON.stringify(user))
      setUserName('')
      setPassword('')
    }catch (e){
      console.log(e)
      setError('Wrong Credential')
      setTimeout (()=> {
        setError(null)
      },3000)
    }
  }

  const handleLogout = () => {
    window.localStorage.removeItem('loggedBlogAppUser')
    setUser(null)
  }

  const handleLikeChange = async (id,object)=> {
   const updatedBlog = await blogService.updateLike(id,object)
  
  }

  const onSubmit = async (newBlog)=> {
    const cratedBlog = await blogService.createBlog(newBlog)
    setBlog(createBlog)
  }

  if (user === null ){
    return (
        <Togglable buttonLabel="login">
          <LoginForm
            username={username}
            handleUsernameChange={({target})=> setUserName(target.value)}
            handlePasswordChange={({target})=> setPassword(target.value)}
            password={password}
            handleSubmit={handleLogin}
          />
        </Togglable>
      )
  }

  return (
    <div>
      {/*{user ? user.name : 'LogIn'}
      {error}*/}
      { user ? user.name + ' logged in ' : ''}
      <button onClick={handleLogout}>Logout</button>
      <Togglable buttonLabel="create blog">
        <BlogForm
          createBlog = {onSubmit}
        />
      </Togglable>
      <h2>blogs</h2>
      {blogs.map(blog =>
        <Blog key={blog.id} blog={blog} changeLike = {handleLikeChange} />
      )}
    </div>
  )
}

export default App