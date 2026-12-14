
import { useState } from 'react'
import './App.css'
import PostList from './components/PostList'

function App() {
  const [toggle , setToggle] = useState(false)
  return (
    <div>
      <button className='h-2xl w-2xl boarder-round-2xl'
      onClick={ () =>
       setToggle(!toggle)
      }
      >Toggle</button>
    { toggle && <PostList />}
     

    </div>
  )
}

export default App
