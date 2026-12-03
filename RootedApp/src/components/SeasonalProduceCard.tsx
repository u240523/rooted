import {
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonChip,
  IonLabel,
  IonIcon
} from '@ionic/react';

import { leafOutline } from 'ionicons/icons';
import type { SeasonalProduce } from '../types/SeasonalProduce';

interface Props {
  produce: SeasonalProduce;
  month: number;
}

const SeasonalProduceCard: React.FC<Props> = ({
  produce,
  month
}) => {

  const getAvailability = () => {

    if (produce.months.includes(month)) {
      return {
        label: 'In Season',
        color: 'success'
      };
    }

    if (produce.transitionMonths?.includes(month)) {
      return {
        label: 'Transition Season',
        color: 'warning'
      };
    }

    if (produce.storageMonths?.includes(month)) {
      return {
        label: 'Available from Storage',
        color: 'primary'
      };
    }

    return {
      label: 'Out of Season',
      color: 'medium'
    };

  };

  const availability = getAvailability();

  return (
    <IonCard>

      {produce.imageUrl && (
        <img
          src={produce.imageUrl}
          alt={produce.name}
        />
      )}

      <IonCardHeader>

        <IonCardSubtitle>
          {produce.category}
        </IonCardSubtitle>

        <IonCardTitle>
          {produce.name}
        </IonCardTitle>

      </IonCardHeader>

      <IonCardContent>

        <IonChip color={availability.color}>
          <IonIcon icon={leafOutline} />
          <IonLabel>
            {availability.label}
          </IonLabel>
        </IonChip>

        <p>{produce.description}</p>

        <br />

        <strong>Storage Tips</strong>

        <p>{produce.storageTips}</p>

      </IonCardContent>

    </IonCard>
  );
};

export default SeasonalProduceCard;