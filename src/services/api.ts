import axios from 'axios';
import { Place } from '../types/place';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';
const USER_ID = 'default-user';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'User-Id': USER_ID,
  },
});

interface BackendFavorite {
  id: number;
  placeId: string;
  placeName: string;
  address: string;
  latitude: number;
  longitude: number;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

interface PaginatedResponse {
  content: BackendFavorite[];
  totalPages: number;
  totalElements: number;
  size: number;
  number: number;
}

const mapBackendToFrontend = (backendPlace: BackendFavorite): Place => ({
  id: backendPlace.placeId,
  name: backendPlace.placeName,
  address: backendPlace.address,
  lat: backendPlace.latitude,
  lng: backendPlace.longitude,
  timestamp: new Date(backendPlace.createdAt).getTime(),
  isFavorite: true,
  backendId: backendPlace.id,
});

const mapFrontendToBackend = (place: Place) => ({
  placeId: place.id,
  placeName: place.name,
  address: place.address,
  latitude: place.lat,
  longitude: place.lng,
});

export const api = {
  getFavorites: async (page = 0, size = 100): Promise<Place[]> => {
    try {
      const response = await apiClient.get<PaginatedResponse>('/favorites', {
        params: { page, size },
      });
      return response.data.content.map(mapBackendToFrontend);
    } catch (error) {
      console.error('Error fetching favorites:', error);
      throw new Error('Failed to fetch favorites');
    }
  },

  saveFavorite: async (place: Place): Promise<Place> => {
    try {
      const backendPlace = mapFrontendToBackend(place);
      const response = await apiClient.post<BackendFavorite>('/favorites', backendPlace);
      return mapBackendToFrontend(response.data);
    } catch (error) {
      console.error('Error saving favorite:', error);
      throw new Error('Failed to save favorite');
    }
  },

  removeFavorite: async (place: Place): Promise<void> => {
    try {
      if (place.backendId) {
        await apiClient.delete(`/favorites/${place.backendId}`);
      } else {
        // Fallback: fetch all and find the matching one
        const favorites = await api.getFavorites();
        const matchingFavorite = favorites.find(f => f.id === place.id);
        if (matchingFavorite?.backendId) {
          await apiClient.delete(`/favorites/${matchingFavorite.backendId}`);
        } else {
          throw new Error('Favorite not found');
        }
      }
    } catch (error) {
      console.error('Error removing favorite:', error);
      throw new Error('Failed to remove favorite');
    }
  },

  searchPlaces: async (query: string): Promise<any> => {
    try {
      const response = await apiClient.get('/places/search', {
        params: { query },
      });
      return response.data;
    } catch (error) {
      console.error('Error searching places:', error);
      throw new Error('Failed to search places');
    }
  },
};