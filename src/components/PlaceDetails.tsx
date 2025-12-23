import { MapPin, Star } from 'lucide-react';
import { useAppSelector } from '../hooks/useAppSelector';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { toggleFavorite } from '../store/slices/placeSlice';

export const PlaceDetails = () => {
  const currentPlace = useAppSelector(state => state.place.currentPlace);
  const favorites = useAppSelector(state => state.place.favorites);
  const loading = useAppSelector(state => state.place.loading);
  const error = useAppSelector(state => state.place.error);
  const dispatch = useAppDispatch();

  if (!currentPlace) {
    return (
      <div className="text-center py-5">
        <MapPin size={48} className="text-muted mb-3" />
        <h5 className="text-muted">No place selected</h5>
        <p className="text-muted small">Search for a place to see details here</p>
      </div>
    );
  }

  const isFavorite = favorites.some(f => f.id === currentPlace.id);

  const handleToggleFavorite = () => {
    dispatch(toggleFavorite(currentPlace));
  };

  return (
    <div className="card border-0 shadow-sm">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start mb-3">
          <div className="flex-grow-1">
            <h4 className="mb-2">{currentPlace.name}</h4>
            <p className="text-muted mb-2">
              <MapPin size={16} className="me-1" />
              {currentPlace.address}
            </p>
            <p className="small text-muted mb-0">
              Coordinates: {currentPlace.lat.toFixed(6)}, {currentPlace.lng.toFixed(6)}
            </p>
          </div>
        </div>

        <button
          className={`btn w-100 d-flex justify-content-center align-items-center ${isFavorite ? 'btn-warning' : 'btn-outline-warning'}`}
          onClick={handleToggleFavorite}
          disabled={loading}
        >
          <Star
            size={18}
            className="me-2"
            fill={isFavorite ? 'currentColor' : 'none'}
          />
          {loading ? 'Processing...' : isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
        </button>

        {error && (
          <div className="alert alert-danger mt-3 mb-0" role="alert">
            <small>{error}</small>
          </div>
        )}
      </div>
    </div>
  );
};
