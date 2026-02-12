import React from 'react';
import { Text } from '@consta/uikit/Text';
import { COLORS } from '../constants';
import { styles } from '../styles';

type Props = {
  value: string;
};

export const AverageDisplay: React.FC<Props> = ({ value }) => {
  return (
    <div style={styles.averageWrapper}>
      <Text
        view="secondary"
        size="s"
        style={{ marginBottom: '8px', color: COLORS.secondaryText }}
      >
        Среднее за период
      </Text>
      <div style={styles.averageValueRow}>
        <Text size="4xl" weight="regular" style={styles.averageValueText}>
          {value}
        </Text>
        <Text
          size="xl"
          view="secondary"
          style={{ color: COLORS.secondaryText }}
        >
          ₽
        </Text>
      </div>
    </div>
  );
};
