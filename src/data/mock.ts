export const athlete = {
  name: 'Camille Durand',
  sport: 'Trail longue distance',
  level: 'Confirmé',
  weight: 68,
  product: 'FuelMix Endurance',
  carbsPerScoop: 45,
  sodiumPerScoop: 320,
  avatar:
    'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=200&q=80',
};

export const nextSession = {
  title: 'Sortie vallonnée — Col de la Forclaz',
  date: 'Samedi 6 déc.',
  time: '07:30',
  place: 'Annecy · 42 km',
  duration: '4 h 30',
  intensity: 'Élevée',
  image:
    'https://images.unsplash.com/photo-1551632811-561732d1e306?w=1200&q=80',
};

export const weather = {
  temp: 12,
  humidity: 68,
  condition: 'Couvert, léger vent',
  wind: '18 km/h',
};

export const dosagePlan = [
  { slot: '0–45 min', carbs: 35, powder: 18, frequency: '1 dose' },
  { slot: '45–90 min', carbs: 45, powder: 22, frequency: '1 dose' },
  { slot: '90–150 min', carbs: 55, powder: 28, frequency: 'toutes 30 min' },
  { slot: '150–210 min', carbs: 60, powder: 30, frequency: 'toutes 25 min' },
  { slot: '210–270 min', carbs: 50, powder: 25, frequency: '1 dose' },
];

export const history = [
  {
    id: 1,
    title: 'Semi-marathon lac',
    date: '24 nov.',
    distance: '21,1 km',
    mode: 'Automatique',
    carbs: 165,
    image:
      'https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?w=600&q=80',
  },
  {
    id: 2,
    title: 'Tempo seuil',
    date: '18 nov.',
    distance: '16 km',
    mode: 'Manuel',
    carbs: 90,
    image:
      'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=600&q=80',
  },
  {
    id: 3,
    title: 'Long run forêt',
    date: '10 nov.',
    distance: '28 km',
    mode: 'Automatique',
    carbs: 210,
    image:
      'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=600&q=80',
  },
];

export const alerts = [
  {
    id: 1,
    type: 'cartouche',
    title: 'Cartouche à 18 %',
    message: 'Remplacez la poudre avant la prochaine sortie longue.',
  },
  {
    id: 2,
    type: 'nettoyage',
    title: 'Nettoyage recommandé',
    message: 'Dernier rinçage il y a 6 jours — cycle express conseillé.',
  },
];

export const bleStatus = {
  connected: true,
  battery: 74,
  ringName: 'RingDose Pro · RD-204',
  lastSync: 'il y a 2 min',
};

export const navLinks = [
  { id: 'accueil', label: 'Accueil' },
  { id: 'seance', label: 'Séance' },
  { id: 'plan', label: 'Plan' },
  { id: 'historique', label: 'Historique' },
  { id: 'alertes', label: 'Alertes' },
];

export const socialLinks = [
  { id: 'ig', label: 'Instagram' },
  { id: 'yt', label: 'YouTube' },
  { id: 'x', label: 'X' },
];
