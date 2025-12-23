import { useEffect, useState, ReactNode } from 'react';

interface GoogleMapsLoaderProps {
  children: ReactNode;
  apiKey: string;
}

export const GoogleMapsLoader = ({ children, apiKey }: GoogleMapsLoaderProps) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (window.google?.maps?.places) {
      setIsLoaded(true);
      return;
    }

    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`;
    script.async = true;
    script.defer = true;

    const handleLoad = () => {
      if (window.google?.maps?.places) {
        setIsLoaded(true);
      } else {
        let attempts = 0;
        const checkInterval = setInterval(() => {
          attempts++;
          if (window.google?.maps?.places) {
            setIsLoaded(true);
            clearInterval(checkInterval);
          } else if (attempts > 50) {
            clearInterval(checkInterval);
            setError('Google Maps Places library failed to load');
          }
        }, 100);
      }
    };

    script.addEventListener('load', handleLoad);

    script.addEventListener('error', () => {
      setError('Failed to load Google Maps API. Please check your API key.');
    });

    document.head.appendChild(script);

    return () => {
      if (script.parentNode === document.head) {
        document.head.removeChild(script);
      }
    };
  }, [apiKey]);

  if (error) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger" role="alert">
          <h4 className="alert-heading">Error Loading Google Maps</h4>
          <p>{error}</p>
          <hr />
        </div>
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
        <div className="text-center">
          <div className="spinner-border text-primary mb-3" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="text-muted">Loading Google Maps...</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};
