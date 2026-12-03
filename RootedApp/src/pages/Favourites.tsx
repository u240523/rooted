import { useEffect, useState } from 'react';

import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonButton,
  IonIcon,
  IonSpinner,
  IonText,
  IonButtons,
  IonBackButton
} from '@ionic/react';

import { useIonViewWillEnter } from '@ionic/react';

import {
  heartOutline,
  trashOutline,
  locationOutline
} from 'ionicons/icons';

import { useAuth } from '../context/AuthContext';

import {
  getFavouriteIds,
  removeFavourite
} from '../services/favouritesService';

import {
  getProducerById
} from '../services/producerService';

import type { Producer } from '../types/Producer';

const Favourites: React.FC = () => {

  const { user, loading: authLoading } = useAuth();
  const [refreshKey, setRefreshKey] = useState(0);
  const [producers, setProducers] = useState<Producer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [removing, setRemoving] = useState<string | null>(null);

  useIonViewWillEnter(() => {
  setRefreshKey(previous => previous + 1);
});

  useEffect(() => {

    let active = true;

    setProducers([]);
    setError('');
    setLoading(true);

    const loadFavourites = async () => {

      if (authLoading) return;

      if (!user) {
        if (active) setLoading(false);
        return;
      }

      try {

        const ids = await getFavouriteIds(user.uid);

        const results = await Promise.all(
          ids.map(id => getProducerById(id))
        );

        if (active) {
          setProducers(
            results.filter(
              (producer): producer is Producer =>
                producer !== null
            )
          );
        }

      } catch (err) {
        console.error(err);
        if (active) {
          setError('Unable to load favourites.');
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadFavourites();

    return () => {
      active = false;
    };

  }, [user, authLoading, refreshKey]);

  const handleRemove = async (producerId: string) => {

    if (!user) return;

    setRemoving(producerId);

    try {

      await removeFavourite(user.uid, producerId);

      setProducers(previous =>
        previous.filter(
          producer => producer.id !== producerId
        )
      );

    } catch (err) {
      console.error(err);
      setError('Unable to remove favourite.');
    } finally {
      setRemoving(null);
    }
  };

  return (
    <IonPage>

      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
                    <IonBackButton defaultHref="/home" />
                  </IonButtons>
          <IonTitle>Saved Producers</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">

        <h1>Your Favourites</h1>

        {(authLoading || loading) && (
          <div className="ion-text-center">
            <IonSpinner />
            <p>Loading favourites...</p>
          </div>
        )}

        {!authLoading && !user && (
          <div className="ion-text-center">

            <IonIcon
              icon={heartOutline}
              style={{ fontSize: '64px' }}
            />

            <h2>Save your favourite producers</h2>

            <p>
              Log in to save local producers and
              access them whenever you like.
            </p>

            <IonButton
              expand="block"
              routerLink="/login"
            >
              Log In
            </IonButton>

            <IonButton
              expand="block"
              fill="outline"
              routerLink="/register"
            >
              Create Account
            </IonButton>

          </div>
        )}

        {error && (
          <IonText color="danger">
            <p>{error}</p>
          </IonText>
        )}

        {user && !loading && !error &&
          producers.length === 0 && (

          <div className="ion-text-center">

            <IonIcon
              icon={heartOutline}
              style={{ fontSize: '64px' }}
            />

            <h2>No saved producers yet</h2>

            <p>
              Explore local producers and save
              the ones you love.
            </p>

            <IonButton routerLink="/explore">
              Explore Producers
            </IonButton>

          </div>
        )}

        {user && !loading && producers.map(producer => (

          <IonCard key={producer.id}>

            {producer.imageUrl && (
              <img
                src={producer.imageUrl}
                alt={producer.name}
              />
            )}

            <IonCardHeader>

              <IonCardSubtitle>
                {producer.type}
              </IonCardSubtitle>

              <IonCardTitle>
                {producer.name}
              </IonCardTitle>

            </IonCardHeader>

            <IonCardContent>

              <p>
                <IonIcon icon={locationOutline} />
                {' '}{producer.address}, {producer.county}
              </p>

              <p>{producer.description}</p>

              <IonButton
                expand="block"
                routerLink={`/explore/producer/${producer.id}`}
              >
                View Producer
              </IonButton>

              <IonButton
                expand="block"
                fill="outline"
                color="danger"
                disabled={removing !== null}
                onClick={() => handleRemove(producer.id)}
              >
                <IonIcon
                  slot="start"
                  icon={trashOutline}
                />
                Remove
              </IonButton>

            </IonCardContent>

          </IonCard>

        ))}

      </IonContent>

    </IonPage>
  );
};

export default Favourites;