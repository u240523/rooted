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
  IonSegment,
  IonSegmentButton,
  IonLabel,
  IonSpinner,
  IonText,
  IonGrid,
  IonRow,
  IonCol,
  IonCard,
  IonCardContent
} from '@ionic/react';

import {
  chevronBackOutline,
  chevronForwardOutline,
  leafOutline
} from 'ionicons/icons';

import { useEffect, useState } from 'react';

import { getSeasonalProduce } from '../services/seasonalProduceService';

import SeasonalProduceCard from '../components/SeasonalProduceCard';

import type { SeasonalProduce } from '../types/SeasonalProduce';

const months = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December'
];

const SeasonalGuide: React.FC = () => {

  const [selectedMonth, setSelectedMonth] = useState(
    new Date().getMonth() + 1
  );

  const [category, setCategory] = useState('All');

  const [produce, setProduce] =
    useState<SeasonalProduce[]>([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState('');

  // Retrieve seasonal produce from Firebase

  useEffect(() => {

    const loadProduce = async () => {

      try {

        const data = await getSeasonalProduce();

        setProduce(data);

      } catch (error) {

        console.error(error);

        setError('Unable to load seasonal produce.');

      } finally {

        setLoading(false);

      }

    };

    loadProduce();

  }, []);

  // Navigate to previous month

  const previousMonth = () => {

    setSelectedMonth(current =>
      current === 1 ? 12 : current - 1
    );

  };

  // Navigate to next month

  const nextMonth = () => {

    setSelectedMonth(current =>
      current === 12 ? 1 : current + 1
    );

  };

  // Return to the current month

  const resetMonth = () => {

    setSelectedMonth(new Date().getMonth() + 1);

  };

  // Filter produce by month and category

  const filteredProduce = produce
    .filter(item => {

      const available =
        item.months.includes(selectedMonth) ||
        item.transitionMonths?.includes(selectedMonth) ||
        item.storageMonths?.includes(selectedMonth);

      const matchesCategory =
        category === 'All' ||
        item.category === category;

      return available && matchesCategory;

    })
    .sort((a, b) => a.name.localeCompare(b.name));

  return (

    <IonPage>

      <IonHeader>

        <IonToolbar>

          <IonButtons slot="start">
            <IonBackButton defaultHref="/home" />
          </IonButtons>

          <IonTitle>Seasonal Guide</IonTitle>

        </IonToolbar>

      </IonHeader>

      <IonContent className="ion-padding">

        <h1>What's in Season?</h1>

        <p>
          Discover seasonal fruit, vegetables and herbs
          available in Ireland.
        </p>

        {/* Month navigation */}

        <IonGrid>

          <IonRow className="ion-align-items-center">

            <IonCol size="2">

              <IonButton
                fill="clear"
                onClick={previousMonth}
                aria-label="Previous month"
              >
                <IonIcon icon={chevronBackOutline} />
              </IonButton>

            </IonCol>

            <IonCol
              size="8"
              className="ion-text-center"
            >

              <h2>{months[selectedMonth - 1]}</h2>

            </IonCol>

            <IonCol size="2">

              <IonButton
                fill="clear"
                onClick={nextMonth}
                aria-label="Next month"
              >
                <IonIcon icon={chevronForwardOutline} />
              </IonButton>

            </IonCol>

          </IonRow>

        </IonGrid>

        <IonButton
          expand="block"
          fill="outline"
          onClick={resetMonth}
        >
          Current Month
        </IonButton>

        {/* Category filters */}

        <IonSegment
          scrollable
          value={category}
          onIonChange={event =>
            setCategory(String(event.detail.value ?? 'All'))
          }
        >

          <IonSegmentButton value="All">
            <IonLabel>All</IonLabel>
          </IonSegmentButton>

          <IonSegmentButton value="Fruit">
            <IonLabel>Fruit</IonLabel>
          </IonSegmentButton>

          <IonSegmentButton value="Vegetables">
            <IonLabel>Vegetables</IonLabel>
          </IonSegmentButton>

          <IonSegmentButton value="Herbs">
            <IonLabel>Herbs</IonLabel>
          </IonSegmentButton>

        </IonSegment>

        {/* Loading state */}

        {loading && (

          <div className="ion-text-center ion-padding">

            <IonSpinner name="crescent" />

            <p>Loading seasonal produce...</p>

          </div>

        )}

        {/* Error state */}

        {error && (

          <IonText color="danger">

            <p>{error}</p>

          </IonText>

        )}

        {/* Produce results */}

        {!loading && !error && (

          <>

            <p>
              {filteredProduce.length} produce items available
            </p>

            {filteredProduce.length === 0 && (

              <p>
                No produce found for this month
                and category.
              </p>

            )}

            <IonGrid>

              <IonRow>

                {filteredProduce.map(item => (

                  <IonCol
                    key={item.id}
                    size="12"
                    sizeMd="6"
                    sizeLg="4"
                  >

                    <SeasonalProduceCard
                      produce={item}
                      month={selectedMonth}
                    />

                  </IonCol>

                ))}

              </IonRow>

            </IonGrid>

          </>

        )}

        {/* Sustainability information */}

        <IonCard>

          <IonCardContent>

            <IonIcon icon={leafOutline} />

            <h2>Why Eat Seasonally?</h2>

            <p>
              Choosing locally grown seasonal produce
              can reduce food miles, support local
              farmers and reduce the need for
              energy-intensive growing methods.
            </p>

          </IonCardContent>

        </IonCard>

      </IonContent>

    </IonPage>

  );

};

export default SeasonalGuide;