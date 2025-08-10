import { Link } from "react-router-dom";

export default function Home() {
  const posts = [
    { id: 1, title: "React Basics" },
    { id: 2, title: "Understanding Hooks" },
    { id: 3, title: "React Router in Action" }
  ];

  return (
    <div>
      <h1>Home - Blog Posts</h1>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <Link to={`/blog/${post.id}`}>{post.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
