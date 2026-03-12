import axios from 'axios';

const API_KEY = "08287b17bb20465fbe98b1657e0577d7"; // Replace with your actual NewsAPI key through ci/cd workflow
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
