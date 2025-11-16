export type PatientProfile = {
  cardNumber: string;
  dateOfBirth: string;
  fullName: string;
};

const FALLBACK_PATIENT: PatientProfile = {
  cardNumber: "A0001",
  dateOfBirth: "1980-01-01",
  fullName: "山田 花子",
};

type SearchParamValue = string | string[] | undefined;

type SearchParamsRecord = Record<string, SearchParamValue> | undefined;

function toSingleValue(value: SearchParamValue): string {
  if (Array.isArray(value)) {
    return value[0] ?? "";
  }
  return value ?? "";
}

export function resolvePatientFromParams(
  params?: SearchParamsRecord,
): PatientProfile {
  const cardNumberInput = toSingleValue(params?.cardNumber);
  const dateOfBirthInput = toSingleValue(params?.dateOfBirth);

  return {
    cardNumber: cardNumberInput.trim() || FALLBACK_PATIENT.cardNumber,
    dateOfBirth: dateOfBirthInput.trim() || FALLBACK_PATIENT.dateOfBirth,
    fullName: FALLBACK_PATIENT.fullName,
  };
}

export function getDefaultPatientInputs() {
  return {
    cardNumber: FALLBACK_PATIENT.cardNumber,
    dateOfBirth: FALLBACK_PATIENT.dateOfBirth,
  };
}
