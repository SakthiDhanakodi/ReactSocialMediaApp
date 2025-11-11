import About from "./About"
import Footer from "./Footer"
import Header from "./Header"
import Home from "./Home"
import Missing from "./Missing"
import NewPost from "./NewPost"
import PostPage from "./PostPage"
import Nav from "./Nav"
import { createSearchParams, Link,Route, Routes, useNavigate } from "react-router-dom"
// import Post from "./Post"
// import PostLayout from "./PostLayout"
// import { useEffect, useState } from "react"
// import {format} from "date-fns"
// import api from "./api/poste"
import Editpost from "./api/Editpost"
// import useWindoSize from "./hookes/UseWindoSize"
// import useAxiosFetch from "./hookes/useAxiosFetch"
import { DataProvider } from "./context/DataContext"


 

function App() {

  return (
    <div className="App">
      <DataProvider>
      <Header  title="Sakthi Social Media" />
      <Nav/>
      <Routes>
      <Route path="/" element={<Home />}/>
      <Route path="post" >
          <Route index element={<NewPost />}/>
          <Route path=":id" element={<PostPage /> }/>
        </Route>
        <Route path="/edit/:id" element={<Editpost/>}/>
        <Route path="about" element={<About/>}/> 
        <Route path="*" element={<Missing/>} />
      </Routes>
      <Footer/>
    </DataProvider>
    </div>
  )
}

export default App
