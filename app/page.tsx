import { serverFetch } from "@/api/client/serverFetch";

async function getJoke() {
  return serverFetch<{ setup: string; punchline: string }>(
    "https://official-joke-api.appspot.com/random_joke"
  );
}

export default async function Home() {
  const post = await getJoke();

  return (
    <div>
      <h1>{post.setup}</h1>
      <p>{post.punchline}</p>
    </div>
  );
}