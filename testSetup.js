// testSetup.js

import {afterEach} from 'vitetest'
import {cleanup} from '@testing-library/react'
import '@testing-library/jest-dom/vitetest'

afterEach(()=> {
	cleanup()
})