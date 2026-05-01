import { useState } from 'react'
import './App.css'
import {AdvancedCounter} from './Component/AdvancedCounter'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div>
     <center><AdvancedCounter/>
     </center>
    </div>
    </>
  )
}

export default App
