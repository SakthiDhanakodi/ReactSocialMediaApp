import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { useEffect } from 'react'
import { useContext } from 'react';
import DataContext from '../context/DataContext';

  const Editpost = () => {
  const { posts, handleEdit, editTitle, setEditTitle, editBody, setEditBody } = useContext(DataContext)
  const { id } = useParams(); // 🟢 useParams first
  const post = posts.find(post => (post.id).toString() === id); // 🟢 now safe to use
      useEffect(()=>{
        if(post){
            setEditTitle(post.title)
            setEditBody(post.body)
            }   
        },[post,setEditTitle,setEditBody])
  return (
    <main className="NewPost">
      {post ? (
        <>
          <h2>Edit Post</h2>
          <form className="newPostForm" onSubmit={(e) => e.preventDefault()}>
            <label htmlFor="editTitle">Title:</label>
            <input
              id="editTitle"
              type="text"
              required
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
            />
            <label htmlFor="editBody">Post:</label>
            <textarea
              id="editBody"
              required
              value={editBody}
              onChange={(e) => setEditBody(e.target.value)}
            />
            <button type="submit" onClick={() => handleEdit(post.id)}>Save</button>
          </form>
        </>
      ) : (
        <>
          <h2>Post Not Found</h2>
          <p><Link to="/">Go back to Home</Link></p>
        </>
      )}
    </main>
  );
};

export default Editpost;
