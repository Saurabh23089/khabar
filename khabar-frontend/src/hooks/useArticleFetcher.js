import { useState } from "react";
import axios from "axios";
import { API_CONFIG, PAGINATION} from '../constants/constant'

export const useArticleFetcher = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState(PAGINATION.INITIAL);

  const fetchArticles = async (keyword, page = 1, limit = API_CONFIG.DEFAULT_LIMIT, skipPost = false) => {
    if (!keyword.trim()) {
      setArticles([]);
      return;
    }

    setLoading(true);
    setArticles([]);

    try {
      if (!skipPost) {
        const postRes = await axios.post(`${API_CONFIG.BASE_URL}/articles`, null, {
          params: { keyword },
        });

        const newArticles = postRes.data?.data || [];

        if (newArticles.length === 0) {
          setPagination(PAGINATION.INITIAL);
          return;
        }
      }

      const { data } = await axios.get(`${API_CONFIG.BASE_URL}/articles`, {
        params: { page, limit },
      });

      setArticles(data.data || []);
      setPagination({
        page: data.page || 1,
        totalPages: data.totalPages || 1,
      });
    } catch (err) {
      console.error("❌ Fetch failed", err);
    } finally {
      setLoading(false);
    }
  };

  return {
    fetchArticles,
    articles,
    loading,
    pagination,
    setPagination,
  };
};
