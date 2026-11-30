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
import { Redirect, Route } from 'react-router-dom';
import { Navigate, Route } from 'react-router-dom';

import {
  homeOutline,
  searchOutline,
  mapOutline,
  heartOutline,
  personOutline
} from 'ionicons/icons';

// Pages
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

const App: React.FC = () => {
  return (
    <IonApp>
      <IonReactRouter>
        <IonTabs>

          <IonRouterOutlet>

            <Route exact path="/home">
              <Home />
            </Route>

            <Route exact path="/explore">
              <Explore />
            </Route>

            <Route exact path="/map">
              <Map />
            </Route>

            <Route exact path="/favourites">
              <Favourites />
            </Route>

            <Route exact path="/profile">
              <Profile />
            </Route>

            <Route exact path="/home/seasonal">
              <SeasonalGuide />
            </Route>

            <Route exact path="/explore/producer/:id">
              <ProducerDetails />
            </Route>

            <Route exact path="/">
              <Redirect to="/home" />
            </Route>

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
  );
};

export default App;