export type ScenarioId = 'normal' | 'possible' | 'official';
export const scenarios = {
  normal: { temperature: 28, humidity: 48, smoke: false, title: 'Κανονικές συνθήκες', status: 'Χαμηλός κίνδυνος', short: 'Όλα είναι καλά', message: 'Δεν ανιχνεύτηκε καπνός. Οι συνθήκες στις Μουρνιές είναι κανονικές.', label: 'Κανονική λειτουργία – Προσομοίωση', tone: 'safe', alertTitle: 'Κανονικές συνθήκες', area: 'Καμία ένδειξη καπνού στην περιοχή Μουρνιών', level: 'Επίπεδο κινδύνου: Χαμηλό (βάσει αισθητήρων)', confirmation: 'Κανένα ενεργό συμβάν – Προσομοίωση' },
  possible: { temperature: 39, humidity: 19, smoke: true, title: 'Πιθανή πυρκαγιά', status: 'Αυξημένος κίνδυνος', short: 'Ανίχνευση καπνού', message: 'Οι αισθητήρες ανίχνευσαν καπνό στις Μουρνιές. Η ένδειξη δεν έχει επιβεβαιωθεί από τις αρχές.', label: 'Μη επιβεβαιωμένη ένδειξη αισθητήρων – Προσομοίωση', tone: 'warning', alertTitle: 'Πιθανός κίνδυνος πυρκαγιάς', area: 'Ένδειξη καπνού στις Μουρνιές (φανταστικό σενάριο)', level: 'Επίπεδο κινδύνου: Αυξημένο (βάσει αισθητήρων)', confirmation: 'Μη επιβεβαιωμένο συμβάν – Προσομοίωση' },
  official: { temperature: 39, humidity: 19, smoke: true, title: 'Επίσημη προειδοποίηση', status: 'Υψηλός κίνδυνος', short: 'Προειδοποίηση έκτακτης ανάγκης', message: 'Φανταστική επίσημη προειδοποίηση: πυρκαγιά στις Μουρνιές. Ακολουθήστε τις οδηγίες προστασίας.', label: 'Φανταστική επίσημη προειδοποίηση – Προσομοίωση', tone: 'danger', alertTitle: 'Επίσημη προειδοποίηση πυρκαγιάς', area: 'Πυρκαγιά στην περιοχή Μουρνιές (φανταστικό σενάριο)', level: 'Επίπεδο κινδύνου: Υψηλό', confirmation: 'Επιβεβαιωμένο συμβάν – Προσομοίωση' },
} as const;
export const stations = [
  { id: 2, name: 'Μουρνιές', description: 'Νότια Μουρνιών', lat: 35.477, lng: 24.020, code: 'FA-02' },
] as const;
export const volunteerStation = stations[0];
export const volunteerLocation = { lat: 35.482, lng: 24.012, label: 'Θέση Νίκου' } as const;
export const mapCenter: [number, number] = [35.4795, 24.016];
export function getMeasurements(scenario: ScenarioId) {
  const { temperature, humidity, smoke } = scenarios[scenario];
  return { temperature, humidity, smoke };
}
export type PhoneScreen = 'home' | 'map' | 'safety' | 'warnings';
export const phoneSafety = [
  'Παραμείνετε σε ασφαλή θέση, μακριά από τη φωτιά και τον καπνό.',
  'Μην προσεγγίζετε την πυρκαγιά χωρίς εντολή από τους αρμόδιους.',
  'Ενημερώστε άμεσα τον υπεύθυνο της εθελοντικής ομάδας.',
  'Ακολουθήστε τις οδηγίες της Πυροσβεστικής και της Πολιτικής Προστασίας.',
  'Σε περίπτωση άμεσου κινδύνου, απομακρυνθείτε και καλέστε το 112.',
];
export interface SimulationState {
  scenario: ScenarioId;
  acknowledged: boolean;
  notificationVersion: number;
  timestamp: string;
}
export const initialSimulationState: SimulationState = { scenario: 'official', acknowledged: false, notificationVersion: 0, timestamp: '13:20:00' };
export type SimulationAction = { type: 'acknowledge' } | { type: 'scenario'; scenario: ScenarioId; timestamp: string };
export function simulationReducer(state: SimulationState, action: SimulationAction): SimulationState {
  if (action.type === 'acknowledge') return { ...state, acknowledged: true };
  return { scenario: action.scenario, acknowledged: false, notificationVersion: state.notificationVersion + 1, timestamp: action.timestamp };
}
