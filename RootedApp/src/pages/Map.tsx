import {
  IonBackButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonSpinner,
  IonButton,
  IonIcon
} from '@ionic/react';
//
import {
  GoogleMap,
  InfoWindow,
  Marker,
  useJsApiLoader
} from '@react-google-maps/api';
import { navigateOutline } from 'ionicons/icons';
//
import { useState } from 'react';

interface MapLocation {
  id: number;
  name: string;
  position: {
    lat: number;
    lng: number;
  };
}

const containerStyle = {
  width: '100%',
  height: '100%'
};

const position = await new Promise<GeolocationPosition>((resolve, reject) => {
  navigator.geolocation.getCurrentPosition(resolve, reject);
});

const center = {
  lat: position.coords.latitude,
  lng: position.coords.longitude
};


const locations: MapLocation[] = [
  {
    id: 1,
    name: 'Dublin',
    position: {
      lat: 53.3498,
      lng: -6.2603
    }
  },
  {
    id: 2,
    name: 'Cork',
    position: {
      lat: 51.8985,
      lng: -8.4756
    }
  },
  {
    id: 3,
    name: 'Galway',
    position: {
      lat: 53.2707,
      lng: -9.0568
    }
  }
];

const MapPage: React.FC = () => {

  const [selected, setSelected] =
    useState<MapLocation | null>(null);

  const apiKey =
    import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

  const { isLoaded, loadError } = useJsApiLoader({
    id: 'rooted-google-map',
    googleMapsApiKey: apiKey || ''
  });

  const openDirections = () => {
    if (!selected) return;

    const url =
      `https://www.google.com/maps/dir/?api=1&destination=${selected.position.lat},${selected.position.lng}`;

    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <IonPage>

      <IonHeader>
        <IonToolbar>

          <IonButtons slot="start">
            <IonBackButton defaultHref="/home" />
          </IonButtons>

          <IonTitle>Map</IonTitle>

        </IonToolbar>
      </IonHeader>

      <IonContent>

        {!apiKey ? (
          <div className="ion-padding">
            Google Maps API key is missing.
          </div>

        ) : loadError ? (
          <div className="ion-padding">
            Unable to load Google Maps.
            Please check your API configuration.
          </div>

        ) : !isLoaded ? (
          <div className="ion-padding ion-text-center">
            <IonSpinner name="crescent" />
            <p>Loading map...</p>
          </div>

        ) : (

          <GoogleMap
            mapContainerStyle={containerStyle}
            center={center}
            zoom={14}
            options={{
              streetViewControl: false,
              mapTypeControl: false,
              fullscreenControl: false
            }}
            onClick={() => setSelected(null)}
          >

            {locations.map((location) => (
              <Marker
                key={location.id}
                position={location.position}
                onClick={() => setSelected(location)}
              />
            ))}

            {selected && (
              <InfoWindow
                position={selected.position}
                onCloseClick={() => setSelected(null)}
              >
                <div>
                  <h3>{selected.name}</h3>

                  <IonButton
                      expand="block"
                        onClick={openDirections}
                  >
                  <IonIcon
                    slot="start"
                    icon={navigateOutline}
                  />
                     Get Directions
                  </IonButton>
                </div>
              </InfoWindow>
            )}

          </GoogleMap>

        )}

      </IonContent>

    </IonPage>
  );
};

export default MapPage;