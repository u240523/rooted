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
  IonButtons,
  IonBackButton,
  IonIcon
} from '@ionic/react';

import { logoGoogle } from 'ionicons/icons';

import {
  loginUser,
  resetPassword,
  loginWithGoogle
} from '../services/authServices';

const Login: React.FC = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  // Email and password login
  const handleLogin = async () => {
    setError('');
    setMessage('');

    if (!email.trim() || !password) {
      setError('Please enter your email and password.');
      return;
    }

    setLoading(true);

    try {
      await loginUser(email.trim(), password);
      navigate('/profile', { replace: true });
    } catch (err) {
      console.error(err);
      setError('Unable to log in. Check your email and password.');
    } finally {
      setLoading(false);
    }
  };

  // Google login
  const handleGoogleLogin = async () => {
    setError('');
    setMessage('');
    setLoading(true);

    try {
      await loginWithGoogle();
      navigate('/profile', { replace: true });
    } catch (err) {
      console.error(err);
      setError('Unable to sign in with Google.');
    } finally {
      setLoading(false);
    }
  };

  // Password reset
  const handlePasswordReset = async () => {
    setError('');
    setMessage('');

    if (!email.trim()) {
      setError('Enter your email address first.');
      return;
    }

    setLoading(true);

    try {
      await resetPassword(email.trim());
      setMessage(
        'If an account exists, a password reset email will be sent.'
      );
    } catch (err) {
      console.error(err);
      setError('Unable to request a password reset.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonBackButton defaultHref="/profile" />
          </IonButtons>
          <IonTitle>Login</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">

        <h1>Welcome Back</h1>
        <p>Log in to your Rooted account.</p>

        <IonInput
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

        {error && (
          <IonText color="danger">
            <p>{error}</p>
          </IonText>
        )}

        {message && (
          <IonText color="success">
            <p>{message}</p>
          </IonText>
        )}

        <IonButton
          className="ion-margin-top"
          expand="block"
          onClick={handleLogin}
          disabled={loading}
        >
          {loading ? <IonSpinner /> : 'Log In'}
        </IonButton>

        <IonButton
          expand="block"
          fill="clear"
          onClick={handlePasswordReset}
          disabled={loading}
        >
          Forgot Password?
        </IonButton>

        <p className="ion-text-center">
          or continue with
        </p>

        <IonButton
          expand="block"
          fill="outline"
          color="medium"
          onClick={handleGoogleLogin}
          disabled={loading}
        >
          <IonIcon slot="start" icon={logoGoogle} />
          Continue with Google
        </IonButton>

        <IonButton
          expand="block"
          fill="outline"
          routerLink="/register"
        >
          Create an Account
        </IonButton>

      </IonContent>
    </IonPage>
  );
};

export default Login;