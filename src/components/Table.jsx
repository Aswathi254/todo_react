import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import axios from 'axios'

const Table = () => {
  const [data,setData]=useState([])

  useEffect(()=>{
    const fetchData=async()=>{
      try{
        const {data:response}=await axios.get('http://localhost:3000/router/getWorkout')
        setData(response);
      }catch(error){
          console.error(error.message);
      }
    }
    fetchData();
  },[])
  return (
    <div>
      <table border={1}>
        <thead>
        <tr>
            <th>Task</th>
        </tr>
        </thead>
        <tr>
        {data.map((r,i)=>(
          <tr key={i}>
            <td>{r.task}</td>
          </tr>
        ))}
        </tr>
      </table>
    </div>
  )
}

export default Table
