type Props = {
  params: Promise<{
    id: string;
  }>;
};

async function getPost(id: string) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  return res.json();
}

export default async function PostDetails({ params }: Props) {
  const { id } = await params;

  const post = await getPost(id);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Post Details</h2>
      <p>
        <strong>ID:</strong> {post.id}
      </p>
      <p>
        <strong>Title:</strong> {post.title}
      </p>
      <p>
        <strong>Body:</strong> {post.body}
      </p>
      <p>
        <strong>User ID:</strong> {post.userId}
      </p>
    </div>
  );
}
