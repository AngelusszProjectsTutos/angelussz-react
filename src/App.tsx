import { useEffect, useState, useCallback } from 'react'
import './App.css'
import { Button } from './components'
import { useFetch } from './hooks'

interface Data{
  name: string;
  lastName: string;
  age: number;
}

const style = {
  button:{
    color:'red',
    backgroundColor:'grey'
  }
}
const url = "https://jsonplaceholder.typicode.com/users"

function App() {
  const {data, error, loading} = useFetch<Data>(url)

  if (loading) return <h1>Loading...</h1>
  if (error) return <h1>UPS hay un error: {error.message}</h1>
  return (
    <>
        {/* <Button label={`count is ${count}`} parentMethod={countMore} />
        <p>{name}</p>
        <Button label={`Change name`} parentMethod={changeName} /> */}
        <div>{JSON.stringify(data)}</div>
    </>
  )
}

export default App
