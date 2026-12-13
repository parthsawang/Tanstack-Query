
import React from 'react'
import { useQuery } from "@tanstack/react-query";
import fetchPosts from "../api/api"

function PostList() {

    const {
        data,
        isError,
        error,
        isLoading,
    } = useQuery({
        queryKey: ["posts"],
        queryFn: fetchPosts,
    })

    if (isLoading) return <p>Loading...</p>;

    if (isError) return <p>{error?.message}</p>;

    return (
        <div className='container'>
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
