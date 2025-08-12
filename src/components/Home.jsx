import React, { useState } from 'react'
import axios from 'axios'

const Home = () => {
  const [task,settask]=useState()

  const senddata=async(e)=>{
    e.preventDefault()
    try{
      const response=await axios.post('http://localhost:3000/router/createWorkout',
        {
          task
        }
    )
    console.log(response.data)
    }catch(error){
      console.error(error)
    }
  }
  return (
    <body>
    <div id="aa">
      <h1>To-do List App</h1>
      <div>
        <form onSubmit={senddata}>
        enter a task:<input type="text" placeholder='enter a task' name='task'onChange={(e)=>settask(e.target.value)}/>
        <div><button type='submit'>Add task</button></div>
      </form>
      </div>
    </div>
    </body>
  )
}

export default Home
