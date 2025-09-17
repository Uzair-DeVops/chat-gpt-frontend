import React from 'react'

function App() {
  return (
    <div style={{ 
      backgroundColor: '#101a23', 
      color: 'white', 
      padding: '20px',
      minHeight: '100vh'
    }}>
      <h1>React App is Working!</h1>
      <p>If you can see this, React is loading correctly.</p>
      <p>Time: {new Date().toLocaleString()}</p>
    </div>
  )
}

export default App
