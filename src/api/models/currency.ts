export type CurrencyDTO = {
  id?: string;
  date?: string;
  month?: string;
  indicator?: string;
  value?: number;
};

export type CurrencyModel = {
  id: string;
  date: string;
  label: string;
  currencyName: string;
  value: number;
};
