import { useState } from "react";
import { useArticleFetcher } from "../hooks/useArticleFetcher";

const Dashboard = () => {
  const [keyword, setKeyword] = useState("");
  const { fetchArticles, articles, loading, error } = useArticleFetcher();

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchArticles(keyword);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-100 px-4 py-8">
      <h1 className="text-4xl font-extrabold text-center text-blue-800 mb-8">
        📰 News Dashboard
      </h1>

      <form
        onSubmit={handleSubmit} 
        className="max-w-2xl mx-auto flex flex-col sm:flex-row items-center gap-4 mb-10"
      >
        <input
          type="text"
          placeholder="Search news by keyword (e.g., AI, tech, cricket)"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          className="flex-1 px-4 py-2 border border-gray-300 rounded-md shadow focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md shadow-md transition duration-200 disabled:opacity-50"
          disabled={loading}
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      {error && <p className="text-red-600 text-center mb-4">{error}</p>}
      {loading && <p className="text-center text-gray-700">Loading...</p>}

      {!loading && articles.length > 0 && (
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow hover:shadow-xl transition duration-300 overflow-hidden"
            >
              <img
                src={article.urlToImage}
                alt={article.title}
                className="w-full h-52 object-cover"
              />
              <div className="p-5">
                <a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xl font-semibold text-blue-700 hover:underline"
                >
                  {article.title}
                </a>
                <p className="text-gray-700 text-sm mt-2">{article.description}</p>
                <div className="text-xs text-gray-500 mt-4 flex justify-between items-center">
                  <span>🗞 {article.source?.name}</span>
                  <span>{new Date(article.publishedAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && articles.length === 0 && (
        <p className="text-center text-gray-500 mt-10">
          No articles yet. Try searching above 👆
        </p>
      )}
    </div>
  );
};

export default Dashboard;
