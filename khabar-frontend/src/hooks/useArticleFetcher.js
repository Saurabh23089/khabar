import { useState } from "react";
import axios from "axios";

export const useArticleFetcher = () => {

    const API_BASE_URL = import.meta.env.VITE_API_URL;
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const fetchArticles = async (keyword) => {
        if (!keyword.trim()) {
            setError("Please enter a keyword.");
            return;
        }

        setLoading(true);
        setError("");

        try {
            await axios.post(`${API_BASE_URL}/articles`, null, {
                params: { keyword }
            });

            const { data } = await axios.get(`${API_BASE_URL}/articles`);
            setArticles(data.data || []);
        } catch (err) {
            console.error(err);
            setError("Failed to fetch articles. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return {
        fetchArticles,
        articles,
        loading,
        error,
    };
};
