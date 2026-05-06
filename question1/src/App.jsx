import { useState } from 'react'
import './App.css'

function App() {
  const [name, setName] = useState('')

  return (
    <div className="container">
      <h1>Enter Your Name</h1>
      <input
        type="text"
        placeholder="Type your name here..."
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <div>
        {name ? (
          <p>Hello, {name}!</p>
        ) : (
          <p>Waiting for input...</p>
        )}
      </div>
    </div>
  )
}

export default App

