import {
  IonButton,
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar
} from '@ionic/react';

const Home: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Rooted</IonTitle>
        </IonToolbar>
      </IonHeader>

     <IonContent fullscreen>

  <h1>Welcome to Rooted</h1>

  <p>Discover local and sustainable produce.</p>

  <IonButton routerLink="/explore">
    Explore Producers
  </IonButton>

  <IonButton routerLink="/home/seasonal">
    Seasonal Guide
  </IonButton>

</IonContent>
      
    </IonPage>
  );
};

export default Home;