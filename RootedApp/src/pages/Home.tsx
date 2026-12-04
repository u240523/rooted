import { useEffect, useState } from 'react';
import './home.css';
import {
  IonButton,
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonGrid,
  IonRow,
  IonCol,
  IonIcon,
  IonSpinner,
  IonChip,
  IonText
} from '@ionic/react';

import {
  leafOutline,
  storefrontOutline,
  calendarOutline,
  heartOutline
} from 'ionicons/icons';

import { getProducers } from '../services/producerService';
import { getSeasonalProduce } from '../services/seasonalProduceService';

import type { Producer } from '../types/Producer';
import type { SeasonalProduce } from '../types/SeasonalProduce';

import { useAuth } from '../context/AuthContext';

const sustainabilityTips = [
  'Choose locally grown seasonal produce whenever possible.',
  'Bring reusable bags when shopping at farmers markets.',
  'Plan your meals to reduce unnecessary food waste.',
  'Support local farmers and independent food producers.',
  'Store fruit and vegetables correctly to keep them fresh.',
  'Try growing your own herbs at home.',
  'Use leftover vegetables to make soups or stocks.',
  'Choose loose produce to reduce unnecessary packaging.',
  'Freeze surplus fruit and vegetables for later use.',
  'Buy only what you need to reduce household food waste.'
];

const Home: React.FC = () => {
  
  const { user, loading: authLoading } = useAuth();


  const [producers, setProducers] =
    useState<Producer[]>([]);

  const [seasonalProduce, setSeasonalProduce] =
    useState<SeasonalProduce[]>([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState('');

  const currentDate = new Date();

  const currentMonth = currentDate.getMonth() + 1;

  const monthName = currentDate.toLocaleString(
    'en-IE',
    { month: 'long' }
  );

  // Select a different sustainability tip each day

  const dayNumber = Math.floor(
    Date.UTC(
      currentDate.getFullYear(),
      currentDate.getMonth(),
      currentDate.getDate()
    ) / 86400000
  );

  const dailyTip =
    sustainabilityTips[
      dayNumber % sustainabilityTips.length
    ];

  // Load homepage data from Firestore

  useEffect(() => {

    const loadHomeData = async () => {

      try {

        const [producerData, seasonalData] =
          await Promise.all([
            getProducers(),
            getSeasonalProduce()
          ]);

        setProducers(producerData);

        setSeasonalProduce(seasonalData);

      } catch (err) {

        console.error(err);

        setError('Unable to load homepage content.');

      } finally {

        setLoading(false);

      }

    };

    loadHomeData();

  }, []);

  // Select produce currently in season

  const currentSeasonalProduce = seasonalProduce
    .filter(item =>
      item.months?.includes(currentMonth)
    )
    .sort((a, b) => a.name.localeCompare(b.name))
    .slice(0, 3);

  // Select three featured producers

  const featuredProducers = producers
    .sort((a, b) => a.name.localeCompare(b.name))
    .slice(0, 3);

  // Personalised greeting

  const firstName = user?.displayName
    ?.trim()
    .split(' ')[0];

  return (

    <IonPage>

      <IonHeader>
        <IonToolbar>
          <IonTitle>Rooted</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding rooted-home">

        {/* Welcome section */}

      <h1>
  {authLoading
    ? 'Welcome!'
    : firstName
      ? `Welcome, ${firstName}!`
      : 'Welcome to Rooted!'}
</h1>

        <p>
          Discover local food. Eat seasonally.
          Live sustainably.
        </p>

        {/* Quick navigation */}

        <IonGrid>

          <IonRow>

            <IonCol size="6">

              <IonButton
                expand="block"
                routerLink="/explore"
              >
                <IonIcon
                  slot="start"
                  icon={storefrontOutline}
                />
                Explore
              </IonButton>

            </IonCol>

            <IonCol size="6">

              <IonButton
                expand="block"
                routerLink="/home/seasonal"
              >
                <IonIcon
                  slot="start"
                  icon={calendarOutline}
                />
                Seasonal
              </IonButton>

            </IonCol>

          </IonRow>

          <IonRow>

            <IonCol size="12">

              <IonButton
                expand="block"
                fill="outline"
                routerLink="/favourites"
              >
                <IonIcon
                  slot="start"
                  icon={heartOutline}
                />
                My Favourites
              </IonButton>

            </IonCol>

          </IonRow>

        </IonGrid>

        {/* Loading state */}

        {loading && (

          <div className="ion-text-center ion-padding">

            <IonSpinner name="crescent" />

            <p>Loading your homepage...</p>

          </div>

        )}

        {/* Error state */}

        {error && (

          <IonText color="danger">
            <p>{error}</p>
          </IonText>

        )}

        {!loading && !error && (

          <>

            {/* Seasonal produce section */}

            <h2>In Season This {monthName}</h2>

            <p>
              Discover what's growing in Ireland
              this month.
            </p>

            {currentSeasonalProduce.length === 0 && (
              <p>No seasonal produce currently listed.</p>
            )}

            <IonGrid>

              <IonRow>

                {currentSeasonalProduce.map(item => (

                  <IonCol
                    key={item.id}
                    size="12"
                    sizeMd="4"
                  >

                    <IonCard>

                      {item.imageUrl && (

                        <img
                          src={item.imageUrl}
                          alt={item.name}
                        />

                      )}

                      <IonCardHeader>

                        <IonCardSubtitle>
                          {item.category}
                        </IonCardSubtitle>

                        <IonCardTitle>
                          {item.name}
                        </IonCardTitle>

                      </IonCardHeader>

                      <IonCardContent>

                        <IonChip color="success">

                          <IonIcon icon={leafOutline} />

                          In Season

                        </IonChip>

                        <p>{item.description}</p>

                      </IonCardContent>

                    </IonCard>

                  </IonCol>

                ))}

              </IonRow>

            </IonGrid>

            <IonButton
              expand="block"
              fill="outline"
              routerLink="/home/seasonal"
            >
              View Full Seasonal Guide
            </IonButton>

            {/* Featured producers section */}

            <h2>Featured Producers</h2>

            <p>
              Discover local food producers
              across Ireland.
            </p>

            {featuredProducers.length === 0 && (
              <p>No producers currently available.</p>
            )}

            {featuredProducers.map(producer => (

              <IonCard key={producer.id}>

                {producer.imageUrl && (

                  <img
                    src={producer.imageUrl}
                    alt={producer.name}
                  />

                )}

                <IonCardHeader>

                  <IonCardSubtitle>
                    {producer.county}
                  </IonCardSubtitle>

                  <IonCardTitle>
                    {producer.name}
                  </IonCardTitle>

                </IonCardHeader>

                <IonCardContent>

                  <IonChip color="success">
                    {producer.type}
                  </IonChip>

                  <p>{producer.description}</p>

                  <IonButton
                    expand="block"
                    fill="outline"
                    routerLink={
                      `/explore/producer/${producer.id}`
                    }
                  >
                    View Producer
                  </IonButton>

                </IonCardContent>

              </IonCard>

            ))}

            <IonButton
              expand="block"
              routerLink="/explore"
            >
              Explore All Producers
            </IonButton>

          </>

        )}

        {/* Sustainability tip */}

        <IonCard>

          <IonCardHeader>

            <IonCardTitle>

              <IonIcon icon={leafOutline} />

              {' '}Sustainability Tip of the Day

            </IonCardTitle>

          </IonCardHeader>

          <IonCardContent>

            <p>{dailyTip}</p>

          </IonCardContent>

        </IonCard>

      </IonContent>

    </IonPage>

  );

};

export default Home;