
import { useState } from "react";
import {
  useMutation,
  useQuery,
  useQueryClient
} from "@tanstack/react-query";

import { fetchPosts, fetchTags, addPost } from "../api/api";

function PostList() {
  const [page, setPage] = useState(1);

  const queryClient = useQueryClient();

  // Fetch Posts
  const {
    data: postData,
    isError,
    error,
    isLoading,
    isPlaceholderData,
    isFetching,
  } = useQuery({
    queryKey: ["posts", { page }],
    queryFn: () => fetchPosts(page),
    staleTime: 1000 * 60 * 5,
    placeholderData: (previousData) => previousData,
  });

  // Fetch Tags
  const {
    data: tagsData = [],
    isLoading: isTagsLoading,
    isError: isTagsError,
    error: tagsError,
  } = useQuery({
    queryKey: ["tags"],
    queryFn: fetchTags,
    staleTime: Infinity,
  });

  // Mutation
  const {
    mutate,
    isPending,
    isError: isPostError,
    reset,
  } = useMutation({
    mutationFn: addPost,
    retry: 3,

    onMutate: async () => {
      await queryClient.cancelQueries({
        queryKey: ["posts"],
      });
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["posts"],
      });
    },
  });

  // Form Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const title = formData.get("title");
    const tags = formData.getAll("tags");

    if (!title?.trim() || tags.length === 0) return;

    mutate({ title, tags });

    e.target.reset();
  };

  if (isLoading || isTagsLoading) {
    return <p>Loading...</p>;
  }

  if (isError) {
    return <p>{error?.message}</p>;
  }

  if (isTagsError) {
    return <p>{tagsError?.message}</p>;
  }

  return (
    <div className="container">

      {/* Form */}
      <form onSubmit={handleSubmit}>

        {isPostError && (
          <h5 onClick={() => reset()}>
            Unable to Post
          </h5>
        )}

        <input
          type="text"
          placeholder="Enter your post.."
          className="postbox"
          name="title"
        />

        <div className="tags">
          {tagsData.map((tag) => (
            <div key={tag}>
              <input
                name="tags"
                id={tag}
                value={tag}
                type="checkbox"
              />

              <label htmlFor={tag}>
                {tag}
              </label>
            </div>
          ))}
        </div>

        <button disabled={isPending}>
          {isPending ? "Posting..." : "Post"}
        </button>

      </form>

      {/* Display Posts */}
      {postData?.map((post) => (
        <div key={post.id} className="post">

          <div>{post.title}</div>

          {post.tags?.map((tag) => (
            <span key={tag}> {tag}</span>
          ))}

        </div>
      ))}

      {/* Pagination */}
      <div className="pages">

        <button
          onClick={() => {
            setPage((old) => Math.max(old - 1, 1));
          }}
          disabled={page === 1 || isFetching}
        >
          Previous Page
        </button>

        <span>Page: {page}</span>

        <button
          onClick={() => {
            setPage((old) => old + 1);
          }}
          disabled={isFetching || isPlaceholderData}
        >
          Next Page
        </button>

      </div>

      {isFetching && <p>Fetching posts...</p>}

    </div>
  );
}

export default PostList;
