const fetchPosts = async () => {
    const response = await fetch(`http://localhost:3000/posts?_sort=id`);
    const postData = await response.json();
    
    return postData;

}

const fetchTags = async () => {
  const response = await fetch("http://localhost:3000/tags");

  if (!response.ok) {
    throw new Error(`HTTP Error: ${response.status}`);
  }

  return response.json();
};

const addPost = async (post) => {
  const response = await fetch("http://localhost:3000/posts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(post),
  });

  return response.json();
};

export { fetchPosts, fetchTags, addPost };