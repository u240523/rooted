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
  IonSearchbar,
  IonSelect,
  IonSelectOption,
  IonItem,
  IonLabel,
} from '@ionic/react';

import { locationOutline, leafOutline } from 'ionicons/icons';

import { getProducers } from '../services/producerService';
import type { Producer } from '../types/Producer';

const Explore: React.FC = () => {
  const [producers, setProducers] = useState<Producer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCounty, setSelectedCounty] = useState('');
  const [selectedType, setSelectedType] = useState('');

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

  const counties = [...new Set(producers.map((p) => p.county))];

  const types = [...new Set(producers.map((p) => p.type))];

  const filteredProducers = producers.filter((producer) => {
    const matchesSearch = producer.name.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCounty = selectedCounty === '' || producer.county === selectedCounty;

    const matchesType = selectedType === '' || producer.type === selectedType;

    return matchesSearch && matchesCounty && matchesType;
  });

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Explore</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <h1>Discover Local Producers</h1>

        <p>Find local farms, farm shops and farmers' markets.</p>

        <IonSearchbar
          value={searchTerm}
          placeholder="Search producers..."
          onIonInput={(e) => setSearchTerm(e.detail.value || '')}
        />

        <IonItem>
          <IonLabel>County</IonLabel>

          <IonSelect
            value={selectedCounty}
            placeholder="All Counties"
            onIonChange={(e) => setSelectedCounty(e.detail.value)}
          >
            <IonSelectOption value="">All Counties</IonSelectOption>

            {counties.map((county) => (
              <IonSelectOption key={county} value={county}>
                {county}
              </IonSelectOption>
            ))}
          </IonSelect>
        </IonItem>

        <IonItem>
          <IonLabel>Type</IonLabel>

          <IonSelect value={selectedType} placeholder="All Types" onIonChange={(e) => setSelectedType(e.detail.value)}>
            <IonSelectOption value="">All Types</IonSelectOption>

            {types.map((type) => (
              <IonSelectOption key={type} value={type}>
                {type}
              </IonSelectOption>
            ))}
          </IonSelect>
        </IonItem>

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

        {!loading && !error && filteredProducers.length === 0 && <p>No producers found.</p>}

        {filteredProducers.map((producer) => (
          <IonCard key={producer.id}>
            {producer.imageUrl && <img src={producer.imageUrl} alt={producer.name} />}

            <IonCardHeader>
              <IonCardSubtitle>{producer.type}</IonCardSubtitle>

              <IonCardTitle>{producer.name}</IonCardTitle>
            </IonCardHeader>

            <IonCardContent>
              <p>
                <IonIcon icon={locationOutline} /> {producer.address}, {producer.county}
              </p>

              <p>{producer.description}</p>

              <div className="ion-margin-top">
                {producer.categories.map((category) => (
                  <IonChip key={category}>{category}</IonChip>
                ))}
              </div>

              <div>
                {producer.sustainabilityTags.map((tag) => (
                  <IonChip key={tag} color="success">
                    <IonIcon icon={leafOutline} />
                    {tag}
                  </IonChip>
                ))}
              </div>

              <IonButton expand="block" routerLink={`/explore/producer/${producer.id}`}>
                View Producer
              </IonButton>
            </IonCardContent>
          </IonCard>
        ))}
      </IonContent>gi
    </IonPage>
  );
};

export default Explore;
