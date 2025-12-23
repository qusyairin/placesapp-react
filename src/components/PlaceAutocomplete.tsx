import { useEffect, useRef } from 'react';
import { Search } from 'lucide-react';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { setCurrentPlace } from '../store/slices/placeSlice';
import { Place } from '../types/place';

export const PlaceAutocomplete = () => {
  const inputRef = useRef<HTMLInputElement>(null);
  const autocompleteRef = useRef<google.maps.places.Autocomplete | null>(null);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!inputRef.current) return;
    if (typeof window.google === 'undefined' || !window.google?.maps?.places) return;

    try {
      autocompleteRef.current = new window.google.maps.places.Autocomplete(inputRef.current, {
        fields: ['place_id', 'name', 'formatted_address', 'geometry'],
      });

      autocompleteRef.current.addListener('place_changed', () => {
        const place = autocompleteRef.current?.getPlace();

        if (place && place.geometry && place.geometry.location) {
          const newPlace: Place = {
            id: place.place_id || `${Date.now()}`,
            name: place.name || 'Unknown',
            address: place.formatted_address || '',
            lat: place.geometry.location.lat(),
            lng: place.geometry.location.lng(),
            timestamp: Date.now(),
          };

          dispatch(setCurrentPlace(newPlace));
        }
      });
    } catch (error) {
      console.error('Error initializing Place Autocomplete:', error);
    }

    return () => {
      if (autocompleteRef.current && window.google?.maps) {
        window.google.maps.event.clearInstanceListeners(autocompleteRef.current);
      }
    };
  }, [dispatch]);

  return (
    <div className="position-relative">
      <div className="input-group input-group-lg">
        <span className="input-group-text bg-white">
          <Search size={20} className="text-muted" />
        </span>
        <input
          ref={inputRef}
          type="text"
          className="form-control border-start-0"
          placeholder="Search for a place..."
          style={{ fontSize: '1rem' }}
        />
      </div>
    </div>
  );
};
