// Togglable.jsx
import {useState} from 'react';

const Togglable = (props)=> {
const [loginFormVisible, setLoginFormVisible] = useState(false);
const showWhenVisible = {
	display : loginFormVisible ? '' : 'none'
}
const hideWhenVisible = {
	display : loginFormVisible ? 'none' : ''
}
	return (
		<>
		<div style={hideWhenVisible}>
			<button onClick={()=>setLoginFormVisible(true)}>{props.buttonLabel}</button>
		</div>
		<div style={showWhenVisible}>
			{props.children}
		</div>
		<div style={showWhenVisible}>
			<button onClick={()=> setLoginFormVisible(false)}>cancel</button>
		</div>
		</>
	)
}

export default Togglable