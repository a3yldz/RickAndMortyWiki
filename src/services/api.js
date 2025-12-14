import axios from 'axios';

const BASE_URL = 'https://rickandmortyapi.com/api';

// Create axios instance to avoid repetition -a3yldz
const api = axios.create({
  baseURL: BASE_URL,
});

export const getCharacters = async (page = 1, name = '') => {
  try {
    // Fetch characters with pagination and search query -a3yldz
    const response = await api.get(`/character/?page=${page}&name=${name}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getCharacterDetail = async (id) => {
  try {
    const response = await api.get(`/character/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getEpisodes = async (page = 1) => {
  try {
    const response = await api.get(`/episode?page=${page}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Fetch multiple episodes by IDs array -a3yldz
export const getMultipleEpisodes = async (ids) => {
  try {
    // If ids is an array like [1, 2, 3], join them into "1,2,3"
    const response = await api.get(`/episode/${ids}`);
    // If only one episode is returned, API sends an object, we need an array
    return Array.isArray(response.data) ? response.data : [response.data];
  } catch (error) {
    console.error("Error fetching multiple episodes:", error);
    return [];
  }
};

// Fetch specific characters by IDs (for Nemesis list) -a3yldz
export const getMultipleCharacters = async (ids) => {
  try {
    const response = await api.get(`/character/${ids}`);
    return Array.isArray(response.data) ? response.data : [response.data];
  } catch (error) {
    console.error("Error fetching nemesis list:", error);
    return [];
  }
};

// Fetch Locations/Planets -a3yldz
export const getLocations = async (page = 1, name = '') => {
  try {
    const query = name ? `&name=${name}` : '';
    const response = await api.get(`/location?page=${page}${query}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching locations:", error);
    return { results: [], info: {} }; // Return empty structure on error
  }
};


export default api;