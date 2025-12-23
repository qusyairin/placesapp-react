import { Clock, MapPin, Star } from 'lucide-react';
import { useAppSelector } from '../hooks/useAppSelector';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { setCurrentPlace } from '../store/slices/placeSlice';
import { Place } from '../types/place';

export const SearchHistory = () => {
  const searchHistory = useAppSelector(state => state.place.searchHistory);
  const favorites = useAppSelector(state => state.place.favorites);
  const dispatch = useAppDispatch();

  const handlePlaceClick = (place: Place) => {
    dispatch(setCurrentPlace(place));
  };

  const isFavorite = (placeId: string) => {
    return favorites.some(f => f.id === placeId);
  };

  if (searchHistory.length === 0) {
    return (
      <div className="text-center py-5">
        <Clock size={48} className="text-muted mb-3" />
        <h5 className="text-muted">No search history yet</h5>
        <p className="text-muted small">Start searching for places to see your history here</p>
      </div>
    );
  }

  return (
    <div>
      <h5 className="mb-3 d-flex align-items-center">
        <Clock size={20} className="me-2" />
        Recent Searches
      </h5>
      <div className="list-group">
        {searchHistory.map((place) => (
          <button
            key={place.id}
            className="list-group-item list-group-item-action"
            onClick={() => handlePlaceClick(place)}
          >
            <div className="d-flex w-100 justify-content-between align-items-start">
              <div className="flex-grow-1">
                <div className="d-flex align-items-center mb-1">
                  <MapPin size={16} className="me-2 text-primary" />
                  <h6 className="mb-0">{place.name}</h6>
                  {isFavorite(place.id) && (
                    <Star size={14} className="ms-2 text-warning" fill="currentColor" />
                  )}
                </div>
                <p className="mb-1 small text-muted">{place.address}</p>
                <small className="text-muted">
                  {new Date(place.timestamp).toLocaleString()}
                </small>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
