import Link from "next/link"; // Importing Link component from Next.js for client-side navigation

//the api stracture of each data
type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

//it returns an array of Post objects
async function getPosts(): Promise<Post[]> {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  return res.json();
}

export default async function PostsPage() {
  const posts = await getPosts();

  return (
    <div style={{ padding: "20px" }}>
      <h1>All Posts</h1>

      <table
        border={1}
        cellPadding={10}
        style={{ borderCollapse: "collapse", width: "100%" }}
      >
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>User ID</th>
          </tr>
        </thead>
        <tbody>
          {posts.map((post: Post) => (
            <tr key={post.id}>
              <td>{post.id}</td>
              <td>
                <Link href={`/posts/${post.id}`}>{post.title}</Link>
              </td>
              <td>{post.userId}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
