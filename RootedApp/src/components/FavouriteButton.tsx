import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import {
  IonButton,
  IonIcon,
  IonToast
} from '@ionic/react';

import {
  heart,
  heartOutline
} from 'ionicons/icons';

import { useAuth } from '../context/AuthContext';

import {
  addFavourite,
  removeFavourite,
  isFavourite
} from '../services/favouritesService';

interface FavouriteButtonProps {
  producerId: string;
}

const FavouriteButton: React.FC<FavouriteButtonProps> = ({
  producerId
}) => {

  const { user, loading } = useAuth();
  const navigate = useNavigate();

  const [saved, setSaved] = useState(false);
  const [checking, setChecking] = useState(true);
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState('');

  useEffect(() => {

    let active = true;

    setSaved(false);
    setChecking(true);

    const checkFavourite = async () => {
      try {
        if (user) {
          const result = await isFavourite(
            user.uid,
            producerId
          );

          if (active) setSaved(result);
        }
      } catch (error) {
        console.error(error);
        if (active) {
          setToast('Unable to check favourites.');
        }
      } finally {
        if (active) setChecking(false);
      }
    };

    checkFavourite();

    return () => {
      active = false;
    };

  }, [user, producerId]);

  const toggleFavourite = async () => {

    if (!user) {
      navigate('/login');
      return;
    }

    setBusy(true);

    try {

      if (saved) {
        await removeFavourite(user.uid, producerId);
        setSaved(false);
        setToast('Removed from favourites');
      } else {
        await addFavourite(user.uid, producerId);
        setSaved(true);
        setToast('Added to favourites');
      }

    } catch (error) {
      console.error(error);
      setToast('Unable to update favourites.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <IonButton
        fill="outline"
        expand="block"
        color={saved ? 'danger' : 'medium'}
        onClick={toggleFavourite}
        disabled={loading || checking || busy}
      >
        <IonIcon
          slot="start"
          icon={saved ? heart : heartOutline}
        />

        {saved ? 'Remove from Favourites' : 'Add to Favourites'}

      </IonButton>

      <IonToast
        isOpen={toast !== ''}
        message={toast}
        duration={2000}
        onDidDismiss={() => setToast('')}
      />
    </>
  );
};

export default FavouriteButton;