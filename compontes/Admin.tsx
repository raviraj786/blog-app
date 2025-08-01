"use client"
import React , { useState , useEffect  } from 'react'
import axios from "axios";

function Admin() {
    const [blog , setBlog] = useState([])
    const [title , setTitle] = useState('')
    const [description , setDescription] = useState('')





    useEffect(() =>{
        fetchpost()
    })



    const fetchpost = async  () => {
          const response = await axios.get("/api/posts");
          setBlog(response.data())

    }


    const addPost =  async () => {
        const response = await axios.post('/api/post' , {title , description});
        fetchpost()
        setTitle('')
        setDescription('')
        
    }

  const deletepost = async (id) => {
    const response = await axios.delete(`/api/post/${id}`)
      fetchpost();
  }


  const updatePost = async (id , newTitle , newDescription) => {
    await axios.put(`/api/posts/${id}` , {title : newTitle , description : newDescription})
    fetchpost()
  }




  return (
    <div className="min-h-screen bg-gray-100"  >Admin</div>
  )
}

export default Admin