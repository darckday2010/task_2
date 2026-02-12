import React, { useMemo } from 'react';
import { Text } from '@consta/uikit/Text';

import { ReactECharts } from '../../Echarts/ReactECharts';
import { CurrencyType } from '../../types';

import { getChartOption } from './helpers';
import { styles } from './styles';
import { CurrencyModel } from '../../api/types';

type Props = {
  data: CurrencyModel[];
  currency: CurrencyType;
};

export const CurrencyChart: React.FC<Props> = ({ data, currency }) => {
  const option = useMemo(
    () => getChartOption(data, currency),
    [data, currency]
  );

  if (data.length === 0) {
    return (
      <div style={styles.emptyContainer}>
        <Text view="secondary">Нет данных</Text>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <ReactECharts option={option} theme="light" forceResize={false} />
    </div>
  );
};
