import { useState } from 'react'
import './App.css'
import ListPerson from './components/ListPerson'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <ListPerson />
    </>
  )
}

export default App
