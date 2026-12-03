import { useState } from 'react';

import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonIcon,
  IonSpinner,
  IonText,
  IonButtons,
  IonBackButton
} from '@ionic/react';

import {
  personCircleOutline,
  heartOutline,
  logOutOutline
} from 'ionicons/icons';

import { useAuth } from '../context/AuthContext';
import { logoutUser } from '../services/authServices';

const Profile: React.FC = () => {
  const { user, loading } = useAuth();
  const [error, setError] = useState('');

  const handleLogout = async () => {
    setError('');

    try {
      await logoutUser();
    } catch (err) {
      console.error(err);
      setError('Unable to log out.');
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
                    <IonBackButton defaultHref="/home" />
                  </IonButtons>
          <IonTitle>Profile</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">

        {loading ? (
          <IonSpinner />
        ) : user ? (
          <>

            <div className="ion-text-center">

              <IonIcon
                icon={personCircleOutline}
                style={{ fontSize: '100px' }}
              />

              <h1>Welcome, {user.displayName || 'User'}</h1>
              <p>{user.email}</p>

            </div>

            <IonButton
              expand="block"
              routerLink="/favourites"
            >
              <IonIcon slot="start" icon={heartOutline} />
              My Favourites
            </IonButton>

            <IonButton
              expand="block"
              fill="outline"
              color="danger"
              onClick={handleLogout}
            >
              <IonIcon slot="start" icon={logOutOutline} />
              Log Out
            </IonButton>

          </>
        ) : (
          <>

            <div className="ion-text-center">

              <IonIcon
                icon={personCircleOutline}
                style={{ fontSize: '100px' }}
              />

              <h1>Welcome to Rooted</h1>

              <p>
                Create an account to save your favourite
                local producers.
              </p>

            </div>

            <IonButton
              expand="block"
              routerLink="/login"
            >
              Log In
            </IonButton>

            <IonButton
              expand="block"
              fill="outline"
              routerLink="/register"
            >
              Create Account
            </IonButton>

          </>
        )}

        {error && (
          <IonText color="danger">
            <p>{error}</p>
          </IonText>
        )}

      </IonContent>
    </IonPage>
  );
};

export default Profile;