import React, { useState, useMemo } from 'react';
import { Card } from '@consta/uikit/Card';
import { Loader } from '@consta/uikit/Loader';
import { Text } from '@consta/uikit/Text';
import { CurrencyChart } from '../currency-chart';
import { useCurrencyData } from './hooks/useCurrencyData';
import { Header } from './components/Header';
import { AverageDisplay } from './components/AverageDisplay';
import { CURRENCY_OPTIONS, CurrencyOption } from './constants';
import { styles } from './styles';

export const Dashboard: React.FC = () => {
  const { data: allData, loading, error } = useCurrencyData();
  const [selectedCurrency, setSelectedCurrency] = useState<CurrencyOption>(
    CURRENCY_OPTIONS[0]
  );

  const filteredData = useMemo(() => {
    return allData.filter((item) => item.currencyName === selectedCurrency.id);
  }, [allData, selectedCurrency]);

  const averageValue = useMemo(() => {
    if (!filteredData.length) return '0';
    const sum = filteredData.reduce((acc, curr) => acc + curr.value, 0);
    return (sum / filteredData.length).toFixed(1).replace('.', ',');
  }, [filteredData]);

  if (loading) {
    return (
      <div style={styles.container}>
        <div style={styles.loaderContainer}>
          <Loader size="m" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.container}>
        <Text view="alert" size="l">
          {error}
        </Text>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <Card
        verticalSpace="2xl"
        horizontalSpace="2xl"
        shadow={false}
        style={styles.card}
      >
        <Header
          currentCurrency={selectedCurrency}
          onCurrencyChange={setSelectedCurrency}
        />

        <div style={styles.contentRow}>
          <div style={styles.chartWrapper}>
            <CurrencyChart data={filteredData} currency={selectedCurrency.id} />
          </div>

          <AverageDisplay value={averageValue} />
        </div>
      </Card>
    </div>
  );
};
