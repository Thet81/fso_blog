// NoteForm.jsx
import {useState} from 'react';

const BlogForm = ({createBlog})=> {
const [title, setTitle] = useState('')
const [author , setAuthor] = useState('')
const [url, setUrl] = useState('')

const handleSubmit = (e)=>{
	e.preventDefault()
	const newBlog = {
		title : title,
		author : author,
		url : url
	}
	createBlog(newBlog)
	setTitle('')
	setAuthor('')
	setUrl('')
}
	return (
		<>
			<form onSubmit={handleSubmit}>
				<label>
					Title 
					<input
						value = {title}
						onChange = {({target})=> setTitle(target.value)}
					/>
				</label>
				<label>
					Author 
					<input
						value = {author}
						onChange = {({target})=> setAuthor(target.value)}
					/>
				</label>
				<label>
					url 
					<input
						value = {url}
						onChange = {({target})=> setUrl(target.value)}
					/>
				</label>
				<button type = "submit">Save</button>
			</form>
		</>
	)
}

export default BlogForm;