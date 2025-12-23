export interface Place {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  timestamp: number;
  isFavorite?: boolean;
  backendId?: number;
}

export interface PlaceState {
  searchHistory: Place[];
  currentPlace: Place | null;
  favorites: Place[];
  loading: boolean;
  error: string | null;
}