import { useEffect } from 'react';
import { GoogleMapsLoader } from './components/GoogleMapsLoader';
import { PlaceAutocomplete } from './components/PlaceAutocomplete';
import { Map } from './components/Map';
import { PlaceDetails } from './components/PlaceDetails';
import { SearchHistory } from './components/SearchHistory';
import { FavoritesList } from './components/FavoritesList';
import { useAppDispatch } from './hooks/useAppDispatch';
import { fetchFavorites } from './store/slices/placeSlice';

function App() {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchFavorites());
  }, [dispatch]);

  return (
    <GoogleMapsLoader apiKey={apiKey}>
      <div className="bg-light min-vh-100">
        <nav className="navbar navbar-dark bg-primary shadow-sm">
          <div className="container-fluid">
            <span className="navbar-brand mb-0 h1">
              Place Finder
            </span>
          </div>
        </nav>

        <div className="container-fluid py-4">
          <div className="row g-4">
            <div className="col-12 col-lg-8">
              <div className="card border-0 shadow-sm mb-4">
                <div className="card-body">
                  <PlaceAutocomplete />
                </div>
              </div>

              <div className="card border-0 shadow-sm" style={{ height: '500px' }}>
                <div className="card-body p-0">
                  <Map />
                </div>
              </div>
            </div>

            <div className="col-12 col-lg-4">
              <div className="mb-4">
                <PlaceDetails />
              </div>

              <div className="card border-0 shadow-sm mb-4">
                <div className="card-body">
                  <FavoritesList />
                </div>
              </div>

              <div className="card border-0 shadow-sm">
                <div className="card-body">
                  <SearchHistory />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </GoogleMapsLoader>
  );
}

export default App;