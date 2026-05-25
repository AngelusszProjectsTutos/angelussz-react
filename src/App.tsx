import { useEffect, useState, useCallback } from 'react'
import './App.css'
import { Button } from './components'
const style = {
  button:{
    color:'red',
    backgroundColor:'grey'
  }
}
function App() {

  //const [count, setCount] = useState(0);
  //const [name,setName] = useState("Angelo");
  const [data, setData] = useState(0);
  const [loading,setLoading] = useState(false);
  const [error,setError] = useState("");
  
  // const consoleLoader = useCallback((loadingValue:boolean) =>{
  //   setLoading(loadingValue)
  //   console.log(loading)
  // },[loading])

  // const fetchData = useCallback(async () => {
  //   consoleLoader(true)
  //   try {
  //     const response = await fetch('https://jsonplaceholder.typicode.com/todos/1')
      
  //     if(!response.ok){
  //       throw new Error('Error al obtener datos')
  //     }
      
  //     const resdata = await response.json()
  //     setData(resdata)
      
  //   } catch (err) {
  //     setError(err as string)
  //   }
  //   finally{
  //     consoleLoader(false)
  //   }
  // },[consoleLoader])

  // useEffect(() => {
  //   fetchData()  
  //   return () =>{
  //   }
  // }, [fetchData])

  /*
  const countMore = () => {
    setCount(count + 1)
  }
  const changeName = () =>{
    setName("Angelussz")
  }
    */
  
  const fetchData = async () => {
    setLoading(true)
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/todos/1')
      
      if(!response.ok){
        throw new Error('Error al obtener datos')
      }
      
      const resdata = await response.json()
      setData(resdata)
      
    } catch (err) {
      setError(err as string)
    }
    finally{
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()  
    return () =>{
    }
  }, [])

  if (loading) return <h1>Loading...</h1>
  if (error) return <h1>UPS hay un error: {error}</h1>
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
