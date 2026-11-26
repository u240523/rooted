import {
  IonBackButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar
} from '@ionic/react';

const SeasonalGuide: React.FC = () => {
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
        <p>Discover fresh, seasonal produce grown in Ireland.</p>

        {/* Current month */}

        {/* Month selector */}

        {/* Seasonal fruit */}

        {/* Seasonal vegetables */}

        {/* Sustainability information */}

        {/* Related local producers */}

      </IonContent>
    </IonPage>
  );
};

export default SeasonalGuide;