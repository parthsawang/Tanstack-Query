
import React from 'react'
import { fetchPosts, fetchTags, addPost } from "../api/api";
import { useMutation, useQuery } from "@tanstack/react-query";
function PostList() {

    const {
        data,
        isError,
        error,
        isLoading,
    } = useQuery({
        queryKey: ["posts","id"],
        queryFn: fetchPosts,
    })

   const {
    data: tagData = [],
    isError: isTagError,
    error: tagError,
    isLoading: isTagLoading,
   } = useQuery({
    queryKey: ["tagsData"],
    queryFn: fetchTags
});

   const {mutate,
    isError:isPostError , 
    isPending,} = 
   useMutation(
        { 
            mutationFn: addPost,

        }
    )

    

    if (isError) return <p>{error?.message}</p>;

    return (
        <div className='container'>
            <form action="">
                <input 
                type="text" 
                placeholder='Enter your post..'
                className="postbox"
                name = "title"
                />
                <div className="tags">
          {tagData?.map((tag) => {
            return (
              <div key={tag}>
                <input name={tag} id={tag} type="checkbox" />
                <label htmlFor={tag}>{tag}</label>
              </div>
            );
          })}
        </div>
        </form>
           {(isLoading || isTagLoading) && <p>Loading...</p>}
      {isError && <p>{error?.message}</p>}
      
            {data?.map((posts) => {
                return (
                    <div key={posts.id} className='post'>
                        {posts.title}

                        {posts.tags.map((tag) => (
                            <span key={tag}> {tag}</span>
                        ))}
                    </div>
                )
            })}
        </div>
    )
}

export default PostList
