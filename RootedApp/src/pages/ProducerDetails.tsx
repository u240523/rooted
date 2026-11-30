import {
  IonBackButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar
} from '@ionic/react';

import { useParams } from 'react-router-dom';

const ProducerDetails: React.FC = () => {

  const { id } = useParams<{ id: string }>();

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
        <h1>Producer Details</h1>
        <p>Producer ID: {id}</p>

        {/* Producer image */}

        {/* Producer name */}

        {/* Producer description */}

        {/* Available produce */}

        {/* Opening hours */}

        {/* Address and contact information */}

        {/* Sustainability practices */}

        {/* Add to favourites button */}

        {/* Get directions button */}

      </IonContent>
    </IonPage>
  );
};

export default ProducerDetails;