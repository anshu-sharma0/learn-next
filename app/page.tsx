async function fetchPosts() {
  const data = await fetch("https://official-joke-api.appspot.com/random_joke", 
    {
      cache: "no-store",
    }
  );
  const posts = await data.json();
  return posts;
}

export default async function Home() {
  const posts = await fetchPosts();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black px-6 py-10">
      <div className="max-w-3xl mx-auto">
        
        {/* Header */}
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          SSR Page
        </h1>

        {/* Posts */}
        <div className="space-y-4">
          {posts && (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-2">
                {posts.setup}
              </h2>
              <p className="text-gray-600 dark:text-gray-400">{posts.punchline}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}