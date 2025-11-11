// import React from 'react'
// import Post from './Post'

// const Feed = ({posts}) => {
//   return (
//     <>
//       {posts.map((post)=>(
//         <Post key={post.id} Post={post}/>
//       ))}
//     </>
//   )
// }

// export default Feed

import React from 'react';
import Post from './Post';

const Feed = ({ posts }) => {
  return (
    <>
      {posts.filter(post => post).map((post) => (
          <Post key={post.id} post={post} />
        ))}
    </>
  );
}

export default Feed;
