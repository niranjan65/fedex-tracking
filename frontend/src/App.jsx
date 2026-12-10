import { useState } from 'react'
import reactLogo from './assets/react.svg'
import './App.css'
import { FrappeProvider } from 'frappe-react-sdk'
import PublicTrackingPage from './PublicTracking'
function App() {
  const [count, setCount] = useState(0)

  return (
	<div className="App">
	  <FrappeProvider>
		<PublicTrackingPage />
	  </FrappeProvider>
	</div>
  )
}

export default App
