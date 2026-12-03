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
  IonSpinner,
  IonText,
  IonChip,
  IonIcon,
  IonButtons,
  IonBackButton
} from '@ionic/react';

import {
  locationOutline,
  leafOutline
} from 'ionicons/icons';

import { getProducers } from '../services/producerService';
import type { Producer } from '../types/Producer';

const Explore: React.FC = () => {

  const [producers, setProducers] = useState<Producer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {

    const loadProducers = async () => {
      try {
        const data = await getProducers();
        setProducers(data);
      } catch (err) {
        console.error(err);
        setError('Unable to load local producers.');
      } finally {
        setLoading(false);
      }
    };

    loadProducers();

  }, []);

  return (
    <IonPage>
      <IonHeader>

        
        <IonToolbar>
          <IonButtons slot="start">
                    <IonBackButton defaultHref="/home" />
                  </IonButtons>
          <IonTitle>Explore</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">

        <h1>Discover Local Producers</h1>

        <p>
          Find local farms, farm shops and farmers' markets.
        </p>

        {loading && (
          <div className="ion-text-center">
            <IonSpinner />
            <p>Loading producers...</p>
          </div>
        )}

        {error && (
          <IonText color="danger">
            <p>{error}</p>
          </IonText>
        )}

        {!loading && !error && producers.length === 0 && (
          <p>No producers found.</p>
        )}

        {producers.map(producer => (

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

              <div className="ion-margin-top">
                {producer.categories.map(category => (
                  <IonChip key={category}>
                    {category}
                  </IonChip>
                ))}
              </div>

              <div>
                {producer.sustainabilityTags.map(tag => (
                  <IonChip key={tag} color="success">
                    <IonIcon icon={leafOutline} />
                    {tag}
                  </IonChip>
                ))}
              </div>

              <IonButton
                expand="block"
                routerLink={`/explore/producer/${producer.id}`}
              >
                View Producer
              </IonButton>

            </IonCardContent>

          </IonCard>

        ))}

      </IonContent>
    </IonPage>
  );
};

export default Explore;