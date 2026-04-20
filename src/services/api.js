const BASE_URL = "https://jsonplaceholder.typicode.com";

export const getUsers = async () => { 
  const res = await fetch(`${BASE_URL}/users`);

  if (!res.ok) {
    throw new Error("Failed to fetch users");
  }

  return res.json();
};

export const getPosts = async () => {
  const res = await fetch(`${BASE_URL}/posts`);

  if (!res.ok) {
    throw new Error("Failed to fetch posts");
  }

  return res.json();
};

export const createPost = async (newPost) => {
  const res = await fetch(`${BASE_URL}/posts`,
    {
      method: "POST",
      headers: {
        "Content-Type":"application/json"
      },
      body: JSON.stringify(newPost)
    }
  );

  if (!res.ok) {
    throw new Error("Failed create post");
  }

  return res.json();
};
