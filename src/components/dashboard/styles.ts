import { COLORS } from './constants';

export const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '40px 20px',
  },
  loaderContainer: {
    height: '400px',
    display: 'flex',
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
  },
  card: {
    boxShadow:
      '0px 2px 8px rgba(0, 32, 51, 0.08), 0px 8px 24px rgba(0, 32, 51, 0.12)',
    borderRadius: 4,
  },
  headerRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start' as const,
    marginBottom: '40px',
  },
  contentRow: {
    display: 'flex',
    gap: '40px',
  },
  chartWrapper: {
    flex: 1,
  },
  averageWrapper: {
    width: '180px',
    paddingTop: '40px',
  },
  averageValueRow: {
    display: 'flex',
    alignItems: 'baseline' as const,
    gap: '8px',
  },
  averageValueText: {
    color: COLORS.primary,
    fontSize: '48px',
    lineHeight: '1',
  },
};
