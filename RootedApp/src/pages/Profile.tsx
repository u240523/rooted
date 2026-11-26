import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar
} from '@ionic/react';

const Profile: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Profile</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <h1>Your Profile</h1>
        <p>Manage your Rooted account and preferences.</p>

        {/* Profile picture */}

        {/* User information */}

        {/* Location preferences */}

        {/* Notification settings */}

        {/* Account settings */}

        {/* Logout button */}

      </IonContent>
    </IonPage>
  );
};

export default Profile;