import {useState} from 'react';

const Blog = ({ blog, changeLike}) => {
  const [view,setView] = useState(false)
  const showBlogInfo = {
    display : view ? '' : 'none'
  }

  const handleChangeLike =(id)=> {
    const blog = blog.find(blog.id === id)
    const updatedBlog = {...blog, likes : blogs.likes + 1}
    changeLike(id, updatedBlog)
  }

  const toggleView = ()=> {
    setView(!view)
  }
  const blogContainer = {
    border : "1px solid black",
    margin : "5px",
    borderRadius : "3px",
    padding: "5px",
  }
  return (
    <>
      <div style={blogContainer}>
        <div style={{position:'relative'}}>
          {blog.title}
          <button onClick={toggleView}>{view ? 'hide' : 'view'}</button>
        </div>
        <div style={showBlogInfo}>
          <p>{blog.url}</p>
          <p>{blog.like}<button onClick={()=>handleChangeLike(blog.id)}>like</button></p>
          <p>{blog.author}</p>
        </div>
    </div>
    </>
    )
}
export default Blog