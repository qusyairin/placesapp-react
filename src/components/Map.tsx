import { useEffect, useRef } from 'react';
import { useAppSelector } from '../hooks/useAppSelector';

export const Map = () => {
  const mapRef = useRef<HTMLDivElement>(null);
  const googleMapRef = useRef<google.maps.Map | null>(null);
  const markerRef = useRef<google.maps.Marker | null>(null);
  const currentPlace = useAppSelector(state => state.place.currentPlace);

  useEffect(() => {
    if (!mapRef.current) return;
    if (typeof window.google === 'undefined' || !window.google?.maps) return;

    if (!googleMapRef.current) {
      try {
        googleMapRef.current = new window.google.maps.Map(mapRef.current, {
          center: { lat: 3.1472732, lng: 101.6995352 },
          zoom: 12,
          mapTypeControl: true,
          streetViewControl: false,
          fullscreenControl: true,
        });
      } catch (error) {
        console.error('Error initializing map:', error);
      }
    }
  }, []);

  useEffect(() => {
    if (!googleMapRef.current || !currentPlace) return;
    if (typeof window.google === 'undefined' || !window.google?.maps) return;

    try {
      const position = { lat: currentPlace.lat, lng: currentPlace.lng };

      if (markerRef.current) {
        markerRef.current.setMap(null);
      }

      markerRef.current = new window.google.maps.Marker({
        position,
        map: googleMapRef.current,
        title: currentPlace.name,
        animation: window.google.maps.Animation.DROP,
      });

      googleMapRef.current.panTo(position);
      googleMapRef.current.setZoom(15);

      const infoWindow = new window.google.maps.InfoWindow({
        content: `
          <div class="p-2">
            <h6 class="mb-1">${currentPlace.name}</h6>
            <p class="mb-0 small text-muted">${currentPlace.address}</p>
          </div>
        `,
      });

      markerRef.current.addListener('click', () => {
        infoWindow.open(googleMapRef.current!, markerRef.current!);
      });

      infoWindow.open(googleMapRef.current, markerRef.current);
    } catch (error) {
      console.error('Error updating marker:', error);
    }
  }, [currentPlace]);

  return (
    <div
      ref={mapRef}
      className="w-100 h-100 rounded"
      style={{ minHeight: '400px' }}
    />
  );
};
