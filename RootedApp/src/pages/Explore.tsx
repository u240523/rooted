// Explore.tsx template with Sustainability filter replacing Season Status
// Ready to adapt into project

// NOTE: This file assumes Producer has sustainabilityTags: string[]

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
  IonIcon,
  IonSearchbar,
  IonSelect,
  IonSelectOption,
  IonItem,
  IonLabel,
} from '@ionic/react';
import { locationOutline, menuOutline } from 'ionicons/icons';
import { getProducers } from '../services/producerService';
import type { Producer } from '../types/Producer';

const Explore: React.FC = () => {
  const [producers, setProducers] = useState<Producer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const [selectedCounty, setSelectedCounty] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedSustainability, setSelectedSustainability] = useState('');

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

  const counties = [
    'Antrim',
    'Armagh',
    'Carlow',
    'Cavan',
    'Clare',
    'Cork',
    'Derry',
    'Donegal',
    'Down',
    'Dublin',
    'Fermanagh',
    'Galway',
    'Kerry',
    'Kildare',
    'Kenny',
    'Laois',
    'Leitrim',
    'Limerick',
    'Longford',
    'Louth',
    'Mayo',
    'Meath',
    'Meaghan',
    'Offaly',
    'Roscommon',
    'Sligo',
    'Tipperary',
    'Tyrone',
    'Waterford',
    'Westmeath',
    'Wexford',
    'Wicklow',
  ];

  const categories = [...new Set(producers.flatMap((p) => p.categories))];

  const sustainabilityTags = [...new Set(producers.flatMap((p) => p.sustainabilityTags))];

  const filteredProducers = producers.filter((producer) => {
    const matchesSearch = producer.name.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCounty = selectedCounty === '' || producer.county === selectedCounty;

    const matchesCategory = selectedCategory === '' || producer.categories.includes(selectedCategory);

    const matchesSustainability =
      selectedSustainability === '' || producer.sustainabilityTags.includes(selectedSustainability);

    return matchesSearch && matchesCounty && matchesCategory && matchesSustainability;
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
        <p>Find local farms and producers across Ireland.</p>

        <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '20px' }}>
          <IonSearchbar
            value={searchTerm}
            placeholder="Search producers..."
            onIonInput={(e) => setSearchTerm(e.detail.value || '')}
            style={{
              border: '2px solid #335716',
              borderRadius: '12px',
            }}
          />

          <IonButton
            onClick={() => setShowFilters(!showFilters)}
            style={{ '--background': '#335716', '--color': 'white' } as React.CSSProperties}
          >
            <IonIcon icon={menuOutline} slot="start" />
            Filters
          </IonButton>
        </div>

        {showFilters && (
          <IonCard
            style={{
              border: '2px solid #335716',
              borderRadius: '16px',
            }}
          >
            <IonCardContent>
              <IonItem>
                <IonLabel>County</IonLabel>
                <IonSelect value={selectedCounty} onIonChange={(e) => setSelectedCounty(e.detail.value)}>
                  <IonSelectOption value="">All Counties</IonSelectOption>
                  {counties.map((county) => (
                    <IonSelectOption key={county} value={county}>
                      {county}
                    </IonSelectOption>
                  ))}
                </IonSelect>
              </IonItem>

              <IonItem>
                <IonLabel>Products</IonLabel>
                <IonSelect value={selectedCategory} onIonChange={(e) => setSelectedCategory(e.detail.value)}>
                  <IonSelectOption value="">All Products</IonSelectOption>
                  {categories.map((category) => (
                    <IonSelectOption key={category} value={category}>
                      {category}
                    </IonSelectOption>
                  ))}
                </IonSelect>
              </IonItem>

              <IonItem>
                <IonLabel>Sustainability</IonLabel>
                <IonSelect
                  value={selectedSustainability}
                  onIonChange={(e) => setSelectedSustainability(e.detail.value)}
                >
                  <IonSelectOption value="">All Tags</IonSelectOption>
                  {sustainabilityTags.map((tag) => (
                    <IonSelectOption key={tag} value={tag}>
                      {tag}
                    </IonSelectOption>
                  ))}
                </IonSelect>
              </IonItem>
              <IonButton
                expand="block"
                style={
                  {
                    marginTop: '15px',
                    '--background': '#335716',
                    '--color': 'white',
                  } as React.CSSProperties
                }
                onClick={() => {
                  setSelectedCounty('');
                  setSelectedCategory('');
                  setSelectedSustainability('');
                }}
              >
                Reset Filters
              </IonButton>
            </IonCardContent>
          </IonCard>
        )}

        {loading && <IonSpinner />}

        {error && (
          <IonText color="danger">
            <p>{error}</p>
          </IonText>
        )}

        {filteredProducers.map((producer) => (
          <IonCard
            key={producer.id}
            style={{
              background: '#33491D',
              color: 'white',
              borderRadius: '20px',
              boxShadow: '0 4px 10px rgba(0,0,0,0.25)',
            }}
          >
            <IonCardHeader>
              <IonCardSubtitle style={{ color: 'white', fontWeight: 'bold' }}>{producer.county}</IonCardSubtitle>
              <IonCardTitle style={{ color: 'white' }}>{producer.name}</IonCardTitle>
            </IonCardHeader>

            <IonCardContent>
              <div
                style={{
                  display: 'inline-block',
                  background: '#335422',
                  padding: '10px 18px',
                  borderRadius: '30px',
                  color: 'white',
                  marginBottom: '15px',
                }}
              >
                {producer.type}
              </div>

              <p>
                <IonIcon icon={locationOutline} /> {producer.address}
              </p>
              <p>{producer.description}</p>

              <IonButton
                expand="block"
                fill="outline"
                routerLink={`/explore/producer/${producer.id}`}
                style={{ '--border-color': 'white', '--color': 'white' } as React.CSSProperties}
              >
                VIEW PRODUCER
              </IonButton>
            </IonCardContent>
          </IonCard>
        ))}
      </IonContent>
    </IonPage>
  );
};

export default Explore;
