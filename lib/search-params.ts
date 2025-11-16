export type SearchParam = string | string[] | undefined;

export function getSingleValue(value?: SearchParam) {
  if (Array.isArray(value)) {
    return value[0];
  }
  return value;
}

export function todayIso() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return today.toISOString().slice(0, 10);
}
