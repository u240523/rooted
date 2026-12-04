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
  IonIcon,
  IonText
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
import { useEffect, useState } from 'react';

import { getProducers } from '../services/producerService';
import type { Producer } from '../types/Producer';

const containerStyle = {
  width: '100%',
  height: '100%'
};

const position = await new Promise<GeolocationPosition>((resolve, reject) => {
  navigator.geolocation.getCurrentPosition(resolve, reject);
});

interface ProducerLocation {
  id: Producer['id'];
  name: Producer['name'];
  position: {
    lat: Producer['latitude'];
    lng: Producer['longitude'];
  };
}

const center = {
  lat: position.coords.latitude,
  lng: position.coords.longitude
};

const MapPage: React.FC = () => {
  const [producers, setProducers] = useState<Producer[]>([]);

   useEffect(() => {
      const loadProducers = async () => {
        try {
          const producers = await getProducers();
          setProducers(producers);
        } catch (err) {
          console.error(err);
          <IonText> 'Cannot load producers. Please try again later.' </IonText>
        }
      };
  
      loadProducers();
    }, []);

  const [selected, setSelected] =
    useState<ProducerLocation | null>(null);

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

            {producers.map((producer) => (
              <Marker
                key={producer.id}
                position={{ lat: producer.latitude, lng: producer.longitude }}
                onClick={() =>
                  setSelected({
                    id: producer.id,
                    name: producer.name,
                    position: {
                      lat: producer.latitude,
                      lng: producer.longitude
                    }
                  })
                }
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