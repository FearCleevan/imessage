import { React, useState } from 'react'
import LoginPage from './components/loginPage/loginPage'

function App() {
  const [currentUser, setCurrentUser] = useState(null)

  return (
    <>
      <div className="app-container">
        <LoginPage onLogin={setCurrentUser} />
      </div>
    </>
  )
}

export default App