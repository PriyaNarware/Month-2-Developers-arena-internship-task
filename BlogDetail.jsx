import { useParams } from "react-router-dom";

export default function BlogDetail() {
  const { id } = useParams();

  return (
    <div>
      <h1>Blog Detail - Post {id}</h1>
      <p>This is the detailed content for blog post {id}.</p>
    </div>
  );
}
