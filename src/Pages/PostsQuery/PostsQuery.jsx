import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getPosts, createPost } from "../../services/api";
import FormPosts from "../Posts/formPost";

function PostsQuery() {
  const queryClient = useQueryClient();

  const { data: posts = [], isLoading, error } = useQuery({
    queryKey: ["posts"],
    queryFn: getPosts
  });

  const mutation = useMutation({
    mutationFn: createPost,

    onSuccess: (data) => {
      queryClient.setQueryData(["posts"], (old = []) => [
        data,
        ...old
      ]);
    }
  });

  const handleAddPost = (newPost) => {
    mutation.mutate(newPost);
  };

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error</div>;

  return (
    <div style={{margin:"32px"}}>
      <h1>Posts TanStack Query</h1>

      <FormPosts onAddPost={handleAddPost} />

      <ul>
        {posts.slice(0, 10).map((post) => (
          <li key={post.id}>
            <h3>{post.title}</h3>
            <p>{post.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default PostsQuery;
