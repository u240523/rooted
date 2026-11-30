import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonInput,
  IonButton,
  IonText,
  IonSpinner,
  IonBackButton,
  IonButtons,
  IonIcon
} from '@ionic/react';

import { logoGoogle } from 'ionicons/icons';

import {
  registerUser,
  loginWithGoogle
} from '../services/authServices';

const Register: React.FC = () => {
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    setError('');

    if (!name.trim() || !email.trim() || !password) {
      setError('Please complete all fields.');
      return;
    }

    if (password.length < 6) {
      setError('Password must contain at least 6 characters.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);

    try {
      await registerUser(name.trim(), email.trim(), password);
      navigate('/profile', { replace: true });
    } catch (err) {
      console.error(err);
      setError(
        'Registration could not be completed. If your account was created, try logging in.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleRegister = async () => {
  setError('');
  setLoading(true);

  try {
    await loginWithGoogle();
    navigate('/profile', { replace: true });
  } catch (err) {
    console.error(err);
    setError('Unable to continue with Google.');
  } finally {
    setLoading(false);
  }
};

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonBackButton defaultHref="/login" />
          </IonButtons>
          <IonTitle>Create Account</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">

        <h1>Join Rooted</h1>
        <p>Discover local produce and support your community.</p>

        <IonInput
          label="Full Name"
          labelPlacement="stacked"
          fill="outline"
          value={name}
          onIonInput={e => setName(e.detail.value ?? '')}
        />

        <IonInput
          className="ion-margin-top"
          label="Email"
          labelPlacement="stacked"
          fill="outline"
          type="email"
          value={email}
          onIonInput={e => setEmail(e.detail.value ?? '')}
        />

        <IonInput
          className="ion-margin-top"
          label="Password"
          labelPlacement="stacked"
          fill="outline"
          type="password"
          value={password}
          onIonInput={e => setPassword(e.detail.value ?? '')}
        />

        <IonInput
          className="ion-margin-top"
          label="Confirm Password"
          labelPlacement="stacked"
          fill="outline"
          type="password"
          value={confirmPassword}
          onIonInput={e =>
            setConfirmPassword(e.detail.value ?? '')
          }
        />

        {error && (
          <IonText color="danger">
            <p>{error}</p>
          </IonText>
        )}

        <IonButton
          className="ion-margin-top"
          expand="block"
          onClick={handleRegister}
          disabled={loading}
        >
          {loading ? <IonSpinner /> : 'Create Account'}
        </IonButton>
        <p className="ion-text-center">
  or continue with
</p>

<IonButton
  expand="block"
  fill="outline"
  color="medium"
  onClick={handleGoogleRegister}
  disabled={loading}
>
  <IonIcon slot="start" icon={logoGoogle} />
  Continue with Google
</IonButton>
        <IonButton
          expand="block"
          fill="clear"
          routerLink="/login"
        >
          Already have an account? Log in
        </IonButton>

        </IonContent>
    </IonPage>
  );
};

export default Register;
