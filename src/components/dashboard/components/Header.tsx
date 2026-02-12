import React, { useMemo } from 'react';
import { Text } from '@consta/uikit/Text';
import { ChoiceGroup } from '@consta/uikit/ChoiceGroup';
import { CurrencyOption, CURRENCY_OPTIONS, COLORS } from '../constants';
import { styles } from '../styles';

type HeaderProps = {
  currentCurrency: CurrencyOption;
  onCurrencyChange: (value: CurrencyOption) => void;
};

export const Header: React.FC<HeaderProps> = ({
  currentCurrency,
  onCurrencyChange,
}) => {
  const titleText = useMemo(() => {
    const name = currentCurrency.id.toUpperCase();
    return `${name}, ${currentCurrency.label}/₽`;
  }, [currentCurrency]);

  return (
    <div style={styles.headerRow}>
      <div>
        <Text
          view="secondary"
          size="xs"
          style={{ marginBottom: 8, color: COLORS.secondaryText }}
        >
          Курс валют
        </Text>
        <Text
          as="h2"
          size="2xl"
          weight="bold"
          lineHeight="m"
          style={{ textTransform: 'uppercase' }}
        >
          {titleText}
        </Text>
      </div>

      <ChoiceGroup
        value={currentCurrency}
        onChange={({ value }) => onCurrencyChange(value)}
        items={CURRENCY_OPTIONS}
        getItemLabel={(item) => item.label}
        name="CurrencyChoice"
        view="ghost"
        size="s"
      />
    </div>
  );
};
