import Post from "../Post"
import PostLayout from "../PostLayout"
// import { useEffect, useState } from "react"
import {format} from "date-fns"
import api from "../api/poste"
import Editpost from "../api/Editpost"
import useWindoSize from "../hookes/UseWindoSize"
import useAxiosFetch from "../hookes/useAxiosFetch"
import { useNavigate } from "react-router-dom"
import { Children, createContext, useEffect , useState } from "react";

const DataContext = createContext({})

// export const DataProvider = (children)=>{
export const DataProvider = ({ children }) => {
     const [posts,setPosts]=useState([])
      const [search,setSearch]=useState('')
      const [searchResults , setSearchResults]=useState([])
      const [postTitle, setPostTitle]=useState('')
      const [postBody, setPostBody]=useState('')
      const [editTitle,setEditTitle]=useState('')
      const [editBody,setEditBody]=useState('')
      const navigate =useNavigate()
      const {width}=useWindoSize()
      const {data, fetchError, isLoading}= useAxiosFetch('http://localhost:3500/posts')
    
      useEffect(()=>{
        setPosts(data)
      },[data])
    
    
      useEffect(() => {
        const filterResults = posts.filter((post) =>
          post.body.toLowerCase().includes(search.toLowerCase()) ||
          post.title.toLowerCase().includes(search.toLowerCase()));
        
          setSearchResults(filterResults.reverse());
      }, [posts, search]);
    
    
      const handleSubmit=async(e)=>{
        e.preventDefault()
        const id = posts.length ? posts[posts.length-1].id+1:1
        const datetime = format(new Date(),'MMM dd,yyyy pp')
        const newPost ={id,title:postTitle,datetime,body:postBody}
        try{
            const response=  await api.post("/posts",newPost)
            const allPosts=[...posts,response.data]
            setPosts(allPosts)
            setPostTitle('')
            setPostBody('')
            navigate('/')
        }
       catch(err){
                console.log(`Error: ${err.message}`)
              }
      }
    
      const handleEdit=async(id)=>{
        const datetime = format(new Date(),'MMM dd,yyyy pp')
        const updatePost ={id,title:editTitle,datetime,body:editBody}
        try{
          const response=await api.put(`/posts/${id}`,updatePost)
          setPosts(posts.map(post=>post.id===id ? {...response.data}:post))
          setPostTitle('')
          setPostBody('')
          navigate('/')
        }
        catch(err){
          console.log(`Error${err.message}`)
        }
      }
      
      const handleDelet=async(id)=>{
        try{
          await api.delete(`/posts/${id}`)
          const postsList=posts.filter(post=>post.id!==id)
          setPosts(postsList)
          navigate('/')
        }
        catch{
          console.log(`Error${err.message}`)
        }
    }
    return (
        <DataContext.Provider value={{
            width , search, setSearch , searchResults, fetchError, 
            isLoading,handleSubmit, postTitle, setPostTitle, postBody, 
            setPostBody, posts, handleEdit, editTitle, setEditTitle, 
            editBody, setEditBody 
        }}>
           ({children}) 
        </DataContext.Provider>

  //       return (
  // <DataContext.Provider
  //   value={{
  //     width,
  //     search,
  //     setSearch,
  //     searchResults,
  //     fetchError,
  //     isLoading,
  //     handleSubmit,
  //     postTitle,
  //     setPostTitle,
  //     postBody,
  //     setPostBody,
  //     posts,
  //     handleEdit,
  //     editTitle,
  //     setEditTitle,
  //     editBody,
  //     setEditBody,
  //     handleDelet
  //   }}
  // >
  //   {children}
  // </DataContext.Provider>
// )

    )
}

export default DataContext




// import { createContext, useState, useEffect } from "react";
// import useAxiosFetch from "../hookes/useAxiosFetch";
// import useWindoSize from "../hookes/UseWindoSize";

// const DataContext = createContext({});

// export const DataProvider = ({ children }) => {
//   const [posts, setPosts] = useState([]);
//   const [search, setSearch] = useState("");
//   const [searchResults, setSearchResults] = useState([]);
//   const [postTitle, setPostTitle] = useState("");
//   const [postBody, setPostBody] = useState("");
//   const { width } = useWindoSize();

//   const { data, fetchError, isLoading } = useAxiosFetch("http://localhost:3500/posts");

//   useEffect(() => {
//     setPosts(data);
//   }, [data]);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     // your logic
//   };

//   const handleDelete = (id) => {
//     const newPosts = posts.filter(post => post.id !== id);
//     setPosts(newPosts);
//   };

//   return (
//     <DataContext.Provider value={{
//       width,
//       posts,
//       search, setSearch,
//       searchResults, setSearchResults,
//       postTitle, setPostTitle,
//       postBody, setPostBody,
//       handleSubmit,
//       handleDelete,
//       fetchError,
//       isLoading
//     }}>
//       {children}
//     </DataContext.Provider>
//   );
// };

// export default DataContext;
