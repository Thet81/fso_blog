// login.js

import axios from 'axios';

const baseUrl = 'api/login';

const logIn = async(object)=> {
	const response =  await axios.post(baseUrl, object)
	return response.data
}

export default {logIn}
