export const parsePrice = (value) => Number.parseInt(value, 10) || 0;

export const formatCurrency = (value) => `${value.toLocaleString('ja-JP')}円`;
