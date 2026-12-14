
import React from 'react'
import { fetchPosts, fetchTags, addPost } from "../api/api";
import {
    useMutation,
    useQuery,
    useQueryClient
} from "@tanstack/react-query";

function PostList() {

    const queryClient = useQueryClient();

    const {
        data = [],
        isError: postError,
        error,
        isLoading,
    } = useQuery({
        queryKey: ["posts", "id"],
        queryFn: fetchPosts,
    });

    const {
        data: tagData = [],
        isError: isTagError,
        error: tagError,
        isLoading: isTagLoading,
    } = useQuery({
        queryKey: ["tagsData"],
        queryFn: fetchTags
    });

    const {
        mutate,
        isError: isPostError,
        isPending,
    } = useMutation({
        mutationFn: addPost,

        onSuccess: (data, variables, context) => {
            queryClient.invalidateQueries({
                queryKey: ["posts"]
            });
        },

        onError: (error, variables, context) => {
            console.log(error);
        },

        onSettled: (data, error, variables, context) => {
            console.log("Mutation completed");
        }
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        const formData = new FormData(e.target);

        const title = formData.get("title");
        const tags = formData.getAll("tags");

        if (!title?.trim() || tags.length === 0) return;

        mutate({
            id: data.length + 1,
            title,
            tags
        });

        e.target.reset();
    };

    if (isLoading || isTagLoading) return <p>Loading...</p>;

    if (postError) return <p>{error?.message}</p>;

    if (isTagError) return <p>{tagError?.message}</p>;

    return (
        <div className='container'>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder='Enter your post..'
                    className="postbox"
                    name="title"
                />

                <div className="tags">
                    {tagData.map((tag) => (
                        <div key={tag}>
                            <input
                                name="tags"
                                value={tag}
                                id={tag}
                                type="checkbox"
                            />
                            <label htmlFor={tag}>{tag}</label>
                        </div>
                    ))}
                </div>

                <button disabled={isPending}>
                    {isPending ? "Posting..." : "Post"}
                </button>

            </form>

            {isPostError && <p>Failed to add post.</p>}

            {data.map((posts) => (
                <div key={posts.id} className='post'>
                    {posts.title}

                    {posts.tags.map((tag) => (
                        <span key={tag}> {tag}</span>
                    ))}
                </div>
            ))}

        </div>
    );
}

export default PostList;
