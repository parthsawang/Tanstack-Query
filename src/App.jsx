import { useState } from 'react'
import './App.css'
import { useQuery } from '@tanstack/react-query'
import fetchPosts from "./api/api"

function App() {
   const {data , isFetching,isError} = useQuery(
    {
      queryKey: ["posts"],
      queryFn: fetchPosts,
    }
   )

   console.log(data , isFetching,isError)

  return (
<div>
  Hello Tanstack-Query
</div>
  )
}

export default App
