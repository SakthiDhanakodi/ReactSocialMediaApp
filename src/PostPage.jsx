import React, { useContext } from 'react'
import { Link, Links } from 'react-router-dom'
import { useParams } from 'react-router-dom'
import DataContext from './context/DataContext'


const PostPage = () => {
  const {posts, handleDelet}=useContext(DataContext)
  const {id}=useParams()
  const post = posts.find(post=>(post.id).toString()==id)
  return (
    <main className='PostPage'>
      <article className='post'>
        {post &&
        <>
          <h2>{post.title}</h2>
          <p className='postDate'>{post.datetime}</p>
          <p className='postBody'>{post.body}</p>
          <button onClick={()=>
            handleDelet(post.id)}>
              Delelt Post
          </button>
          <Link to={`/edit/${post.id}`}>
          <button className='editButton'>Edit Post</button>
          </Link>
        </>
        }
        {!post &&
          <>
            <h2>Post Not Found</h2>
            <p>well, That's disappionting. </p>
            <p>
              <Link to='/'> Visit Our Homepage</Link>
            </p>
          </>

        }
      </article>
    </main>
  )
}

export default PostPage
