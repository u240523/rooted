import {
  IonApp,
  IonIcon,
  IonLabel,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonTabs,
  setupIonicReact
} from '@ionic/react';

import { IonReactRouter } from '@ionic/react-router';
import { Navigate, Route } from 'react-router-dom';

import { auth, db } from './services/firebase';

console.log('Firebase Auth:', auth);
console.log('Firebase Database:', db);
import { AuthProvider } from './context/AuthContext';

import {
  homeOutline,
  searchOutline,
  mapOutline,
  heartOutline,
  personOutline
} from 'ionicons/icons';

// Rooted pages
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import Explore from './pages/Explore';
import Map from './pages/Map';
import Favourites from './pages/Favourites';
import Profile from './pages/Profile';
import SeasonalGuide from './pages/SeasonalGuide';
import ProducerDetails from './pages/ProducerDetails';

// Ionic CSS
import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
import '@ionic/react/css/padding.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

// Rooted theme
import './theme/variables.css';

setupIonicReact();

const App: React.FC = () => (
  <AuthProvider>
  <IonApp>
    <IonReactRouter>
      <IonTabs>

        <IonRouterOutlet>

          <Route path="/home" element={<Home />} />

          <Route path="/explore" element={<Explore />} />

          <Route path="/map" element={<Map />} />

          <Route path="/favourites" element={<Favourites />} />

          <Route path="/profile" element={<Profile />} />

          <Route
            path="/home/seasonal"
            element={<SeasonalGuide />}
          />

          <Route
            path="/explore/producer/:id"
            element={<ProducerDetails />}
          />

          <Route
            path="/"
            element={<Navigate to="/home" replace />}
          />

          <Route path="/login" element={<Login />} />

          <Route path="/register" element={<Register />} />

        </IonRouterOutlet>

        <IonTabBar slot="bottom">

          <IonTabButton tab="home" href="/home">
            <IonIcon icon={homeOutline} />
            <IonLabel>Home</IonLabel>
          </IonTabButton>

          <IonTabButton tab="explore" href="/explore">
            <IonIcon icon={searchOutline} />
            <IonLabel>Explore</IonLabel>
          </IonTabButton>

          <IonTabButton tab="map" href="/map">
            <IonIcon icon={mapOutline} />
            <IonLabel>Map</IonLabel>
          </IonTabButton>

          <IonTabButton tab="favourites" href="/favourites">
            <IonIcon icon={heartOutline} />
            <IonLabel>Saved</IonLabel>
          </IonTabButton>

          <IonTabButton tab="profile" href="/profile">
            <IonIcon icon={personOutline} />
            <IonLabel>Profile</IonLabel>
          </IonTabButton>

        </IonTabBar>

      </IonTabs>
    </IonReactRouter>

  </IonApp>
  </AuthProvider>
);

export default App;