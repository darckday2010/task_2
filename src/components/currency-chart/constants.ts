import { BRAND_COLORS } from '../../constants';

export const CHART_COLORS = {
  primary: BRAND_COLORS.primary,
  pointBorder: BRAND_COLORS.bg,
  textPrimary: BRAND_COLORS.textMain,
  textSecondary: BRAND_COLORS.secondary,
  textAxis: 'rgba(0, 32, 51, 0.6)',
  gridLine: 'rgba(0, 32, 51, 0.05)',
  tooltipBg: BRAND_COLORS.bg,
};

// Экспортируем массив месяцев, чтобы helpers.ts мог его использовать
export { MONTH_NAMES } from '../../constants';
