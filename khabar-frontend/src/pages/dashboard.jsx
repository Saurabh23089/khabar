import { useState } from "react";
import { useArticleFetcher } from "../hooks/useArticleFetcher";
import { API_CONFIG, PAGINATION } from '../constants/constant'


const Dashboard = () => {
  const [keyword, setKeyword] = useState("");
  const {
    fetchArticles,
    articles,
    loading,
    pagination,
    setPagination,
  } = useArticleFetcher();

  const handleSubmit = (e) => {
    e.preventDefault();
    setPagination(PAGINATION.INITIAL);
    fetchArticles(keyword, 1, API_CONFIG.DEFAULT_LIMIT);
  };

  const handlePageChange = (direction) => {
    const newPage =
      direction === "next"
        ? Math.min(pagination.totalPages, pagination.page + 1)
        : Math.max(1, pagination.page - 1);

    setPagination((prev) => ({ ...prev, page: newPage }));
    fetchArticles(keyword, newPage, API_CONFIG.DEFAULT_LIMIT, true);
  };

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-8">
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

      {loading && <p className="text-center text-gray-700">Loading...</p>}

      {!loading && articles.length > 0 && (
        <>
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

          <div className="flex justify-center mt-6 space-x-4">
            <button
              onClick={() => handlePageChange("prev")}
              disabled={pagination.page === 1}
              className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
            >
              ⬅ Prev
            </button>

            <span className="self-center text-gray-700">
              Page {pagination.page} of {pagination.totalPages}
            </span>

            <button
              onClick={() => handlePageChange("next")}
              disabled={pagination.page === pagination.totalPages}
              className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
            >
              Next ➡
            </button>
          </div>
        </>
      )}

      {!loading && articles.length === 0 && (
        <p className="text-center text-gray-500 mt-10">
          {"No articles yet. Try searching above 👆"}
        </p>
      )}
    </div>
  );
};

export default Dashboard;
