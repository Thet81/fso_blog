// LoginForm.jsx

const LoginForm = (
{
	username,
	handleSubmit,
	password,
	handleUsernameChange,
	handlePasswordChange
}
	)=> {

	return (
		<>
			<form onSubmit={handleSubmit}>
				<label>
					username
					<input
						value={username}
						onChange={handleUsernameChange}
					/>
				</label>
				<label>
					password
					<input
						value={password}
						onChange={handlePasswordChange}
					/>
				</label>

				<button type="submit">login</button>
			</form>
		</>
	)
}

export default LoginForm;