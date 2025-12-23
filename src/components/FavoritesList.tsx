import { Star, MapPin } from 'lucide-react';
import { useAppSelector } from '../hooks/useAppSelector';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { setCurrentPlace } from '../store/slices/placeSlice';
import { Place } from '../types/place';

export const FavoritesList = () => {
  const favorites = useAppSelector(state => state.place.favorites);
  const dispatch = useAppDispatch();

  const handlePlaceClick = (place: Place) => {
    dispatch(setCurrentPlace(place));
  };

  if (favorites.length === 0) {
    return (
      <div className="text-center py-4">
        <Star size={48} className="text-muted mb-3" />
        <h5 className="text-muted">No favourites yet</h5>
        <p className="text-muted small">Add places to your favourites to see them here</p>
      </div>
    );
  }

  return (
    <div>
      <h5 className="mb-3 d-flex align-items-center">
        <Star size={20} className="me-2 text-warning" />
        Favorite Places
      </h5>
      <div className="list-group">
        {favorites.map((place) => (
          <button
            key={place.id}
            className="list-group-item list-group-item-action"
            onClick={() => handlePlaceClick(place)}
          >
            <div className="d-flex align-items-center mb-1">
              <MapPin size={16} className="me-2 text-primary" />
              <h6 className="mb-0">{place.name}</h6>
              <Star size={14} className="ms-2 text-warning" fill="currentColor" />
            </div>
            <p className="mb-0 small text-muted">{place.address}</p>
          </button>
        ))}
      </div>
    </div>
  );
};
