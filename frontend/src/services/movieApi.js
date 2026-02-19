import axios from 'axios';

const OMDb_BASE_URL = 'https://www.omdbapi.com';
const REQUEST_TIMEOUT = 15000;

export async function fetchMoviesByKeyword(keyword) {
  if (!keyword || typeof keyword !== 'string') return [];
  const { data } = await axios.get(OMDb_BASE_URL, {
    params: {
      apikey: 'ac940ba8',
      s: keyword.trim(),
    },
    timeout: REQUEST_TIMEOUT,
  });
  if (data.Response === 'False') {
    const msg = data.Error || '';
    if (msg && msg !== 'Movie not found') {
      const err = new Error(msg);
      err.response = { data: { Error: msg } };
      throw err;
    }
    return [];
  }
  if (!Array.isArray(data.Search)) return [];
  return data.Search;
}
