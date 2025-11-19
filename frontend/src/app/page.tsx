'use client'

import { useEffect, useState } from "react";

interface Tasks {
  title: string,
  completed: boolean
}

const API_URL = 'localhost:3000/tasks'

export default function Home() {

  const [data,setData] = useState([])

  useEffect(() => {

    const getData = async () => {
      const response = await fetch(API_URL)
      
      if(response.ok){
        // setData(response)
        console.log(response)
      }

    }

    getData()
  },[])

  return (
    <>

    </>
  );
}
