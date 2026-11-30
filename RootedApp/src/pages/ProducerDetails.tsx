import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonBackButton,
  IonButton,
  IonIcon,
  IonChip,
  IonCard,
  IonCardContent,
  IonSpinner,
  IonText
} from '@ionic/react';
import FavouriteButton from '../components/FavouriteButton';
import {
  locationOutline,
  timeOutline,
  globeOutline,
  callOutline,
  leafOutline,
  navigateOutline,
  storefrontOutline
} from 'ionicons/icons';

import { getProducerById } from '../services/producerService';
import type { Producer } from '../types/Producer';

const ProducerDetails: React.FC = () => {

  const { id } = useParams<{ id: string }>();

  const [producer, setProducer] = useState<Producer | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {

    const loadProducer = async () => {
      setLoading(true);
      setError('');
      setProducer(null);

      try {
        if (!id) {
          setError('Producer ID not found.');
          return;
        }

        const data = await getProducerById(id);

        if (!data) {
          setError('Producer not found.');
        } else {
          setProducer(data);
        }

      } catch (err) {
        console.error(err);
        setError('Unable to load producer details.');
      } finally {
        setLoading(false);
      }
    };

    loadProducer();

  }, [id]);

  const openDirections = () => {
    if (!producer) return;

    const url =
      `https://www.google.com/maps/dir/?api=1&destination=${producer.latitude},${producer.longitude}`;

    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <IonPage>

      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonBackButton defaultHref="/explore" />
          </IonButtons>

          <IonTitle>Producer Details</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">

        {loading && (
          <div className="ion-text-center">
            <IonSpinner />
            <p>Loading producer...</p>
          </div>
        )}

        {error && (
          <IonText color="danger">
            <p>{error}</p>
          </IonText>
        )}

        {!loading && producer && (

          <>

            {/* Producer image */}

            {producer.imageUrl ? (
              <img
                src={producer.imageUrl}
                alt={producer.name}
                style={{
                  width: '100%',
                  height: '220px',
                  objectFit: 'cover',
                  borderRadius: '12px'
                }}
              />
            ) : (
              <div
                style={{
                  height: '180px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'var(--ion-color-light)',
                  borderRadius: '12px'
                }}
              >
                <IonIcon
                  icon={storefrontOutline}
                  style={{ fontSize: '64px' }}
                />
              </div>
            )}

            {/* General information */}

            <h1>{producer.name}</h1>
            <FavouriteButton producerId={producer.id} />

            <IonChip color="success">
              {producer.type}
            </IonChip>

            <p>{producer.description}</p>

            {/* Contact information */}

            <h2>Visit this producer</h2>

            <IonCard>
              <IonCardContent>

                <p>
                  <IonIcon icon={locationOutline} />
                  {' '}{producer.address}, {producer.county}
                </p>

                <p>
                  <IonIcon icon={timeOutline} />
                  {' '}{producer.openingHours || 'Not available'}
                </p>

                {producer.phone && (
                  <p>
                    <IonIcon icon={callOutline} />
                    {' '}
                    <a href={`tel:${producer.phone}`}>
                      {producer.phone}
                    </a>
                  </p>
                )}

                {producer.website && (
                  <p>
                    <IonIcon icon={globeOutline} />
                    {' '}
                    <a
                      href={producer.website}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Visit website
                    </a>
                  </p>
                )}

              </IonCardContent>
            </IonCard>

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

            {/* Available produce */}

            <h2>Available Produce</h2>

            {producer.categories.map(category => (
              <IonChip key={category}>
                {category}
              </IonChip>
            ))}

            {/* Sustainability information */}

            <h2>Sustainability</h2>

            <p>
              Discover how this producer supports
              a more sustainable food system.
            </p>

            {producer.sustainabilityTags.map(tag => (
              <IonChip key={tag} color="success">
                <IonIcon icon={leafOutline} />
                {tag}
              </IonChip>
            ))}

          </>

        )}

      </IonContent>

    </IonPage>
  );
};

export default ProducerDetails;