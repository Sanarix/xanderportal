export function getNumberValue(quantity: string): number {
  return Number(quantity.replace(/\D/g, ''));
}
