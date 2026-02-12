import { CurrencyModel } from '../../api/types';
import { CHART_COLORS, MONTH_NAMES } from './constants';

/**
 * Форматирует дату в строку вида "янв 2016"
 */
const formatDate = (dateString: string): string => {
  const d = new Date(dateString);
  return `${MONTH_NAMES[d.getMonth()]} ${d.getFullYear()}`;
};

/**
 * Генерирует HTML для тултипа
 */
const getTooltipFormatter = (params: any[], currency: string) => {
  const p = params[0];
  const dateLabel = formatDate(p.name);

  return `
    <div style="font-size: 12px; font-weight: bold; margin-bottom: 4px; color: ${CHART_COLORS.textPrimary}; font-family: Inter;">
        ${dateLabel}
    </div>
    <div style="display: flex; justify-content: space-between; align-items: center; width: 140px;">
        <span style="font-size: 12px; display: flex; align-items: center; color: ${CHART_COLORS.textSecondary}; font-family: Inter;">
            <span style="display:inline-block;margin-right:8px;border-radius:50%;width:8px;height:8px;background-color:${CHART_COLORS.primary};"></span>
            ${currency}
        </span>
        <span style="font-size: 14px; font-weight: bold; color: ${CHART_COLORS.textPrimary}; font-family: Inter;">
            ${p.value} ₽
        </span>
    </div>
  `;
};

/**
 * Основная функция генерации опций
 */
export const getChartOption = (data: CurrencyModel[], currency: string) => {
  if (!data.length) return {};

  // Сортировка данных по дате
  const sortedData = [...data].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  const dates = sortedData.map((item) => item.date);
  const values = sortedData.map((item) => item.value);

  return {
    tooltip: {
      trigger: 'axis',
      backgroundColor: CHART_COLORS.tooltipBg,
      borderColor: 'transparent',
      padding: [10, 15],
      extraCssText:
        'box-shadow: 0px 4px 16px rgba(0, 32, 51, 0.15); border-radius: 4px;',
      formatter: (params: any[]) => getTooltipFormatter(params, currency),
    },
    grid: {
      left: '20px',
      right: '20px',
      bottom: '20px',
      top: '20px',
      containLabel: true,
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: dates,
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: {
        margin: 15,
        color: CHART_COLORS.textAxis,
        fontSize: 10,
        fontFamily: 'Inter',
        formatter: (value: string) => formatDate(value),
      },
    },
    yAxis: {
      type: 'value',
      scale: true,
      position: 'left',
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: {
        color: CHART_COLORS.textAxis,
        fontSize: 10,
        fontFamily: 'Inter',
        formatter: '{value}',
      },
      splitLine: {
        lineStyle: {
          type: [3, 4],
          dashOffset: 5,
          color: CHART_COLORS.gridLine,
        },
      },
    },
    series: [
      {
        name: currency,
        type: 'line',
        data: values,
        smooth: false,
        showSymbol: false,
        symbol: 'circle',
        symbolSize: 8,
        itemStyle: {
          color: CHART_COLORS.primary,
          borderColor: CHART_COLORS.pointBorder,
          borderWidth: 2,
        },
        lineStyle: {
          width: 2,
          color: CHART_COLORS.primary,
        },
        emphasis: {
          scale: true,
        },
      },
    ],
  };
};
