import { useEffect, useState } from 'react'

export async function fetchMessage() {
  const response = await fetch('http://127.0.0.1:8000/api/');
  return response.json();
}

function App() {
  const [message, setMessage] = useState("")

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/')
      .then(res => res.json())
      .then(data => setMessage(data.message))
      .catch(err => console.error("Error fetching from Django:", err))
  }, [])

  return (
    <div>
      <h1>React + Vite + Django</h1>
      <p>{message}</p>
    </div>
  )
}

export default App