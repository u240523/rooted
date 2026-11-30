import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar
} from '@ionic/react';

const Favourites: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Favourites</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <h1>Your Favourites</h1>
        <p>Keep all your favourite local producers in one place.</p>

        {/* Saved producers */}

        {/* Remove favourite functionality */}

        {/* Empty favourites message */}

      </IonContent>
    </IonPage>
  );
};

export default Favourites;