import axios from 'axios';

const API_KEY = import.meta.env.VITE_NEWS_API_KEY;
const BASE_URL = 'https://newsapi.org/v2';

export const getTopHeadlines = (options = {}) => {
  const params = {
    apiKey: API_KEY,
    country: options.country || 'us',
    pageSize: options.pageSize || 20,
    ...options,
  };

  return axios.get(`${BASE_URL}/top-headlines`, { params });
};

export const searchNews = (q, options = {}) => {
  const params = {
    apiKey: API_KEY,
    q,
    pageSize: options.pageSize || 20,
    sortBy: options.sortBy || 'publishedAt',
    ...options,
  };

  return axios.get(`${BASE_URL}/everything`, { params });
};
