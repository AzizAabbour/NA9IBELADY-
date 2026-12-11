export const CATEGORIES = [
  {
    id: 'road-damage',
    label: 'Road Damage',
    color: '#D97706',
    bgColor: 'rgba(217, 119, 6, 0.12)',
    description: 'Potholes, cracked asphalt, and damaged pavements.',
  },
  {
    id: 'waste-management',
    label: 'Waste Management',
    color: '#059669',
    bgColor: 'rgba(5, 150, 105, 0.12)',
    description: 'Overflowing bins, illegal dumping, and uncollected waste.',
  },
  {
    id: 'street-lighting',
    label: 'Street Lighting',
    color: '#7C3AED',
    bgColor: 'rgba(124, 58, 237, 0.12)',
    description: 'Broken streetlights, dark alleys, and flickering lamps.',
  },
  {
    id: 'water-problems',
    label: 'Water Problems',
    color: '#0284C7',
    bgColor: 'rgba(2, 132, 199, 0.12)',
    description: 'Burst pipes, water leaks, and blocked storm drains.',
  },
  {
    id: 'public-infrastructure',
    label: 'Public Infrastructure',
    color: '#173B57',
    bgColor: 'rgba(23, 59, 87, 0.12)',
    description: 'Damaged benches, sidewalks, parks, and public buildings.',
  },
  {
    id: 'traffic-safety',
    label: 'Traffic & Safety',
    color: '#DC2626',
    bgColor: 'rgba(220, 38, 38, 0.12)',
    description: 'Broken traffic signals, missing signs, and faded crosswalks.',
  },
  {
    id: 'other',
    label: 'Other',
    color: '#64748B',
    bgColor: 'rgba(100, 116, 139, 0.12)',
    description: 'Other civic or urban maintenance issues.',
  },
];

export const getCategoryById = (id) =>
  CATEGORIES.find((cat) => cat.id === id) || CATEGORIES[CATEGORIES.length - 1];
