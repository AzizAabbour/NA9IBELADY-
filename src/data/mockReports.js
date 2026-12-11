export const CASABLANCA_CENTER = [33.5731, -7.5898];

export const MOCK_REPORTS = [
  {
    id: 'NQB-2026-1042',
    title: 'Deep pothole on Boulevard Zerktouni near Twin Center',
    category: 'road-damage',
    description:
      'A large pothole has formed in the right-hand lane heading toward Maarif. It poses a serious hazard for motorcycles and cars, especially during evening rush hour.',
    location: 'Boulevard Zerktouni, Maarif, Casablanca',
    coordinates: [33.5865, -7.6326],
    date: '2026-12-08',
    status: 'in-progress',
    userId: 'user-citizen-1',
    authorName: 'Youssef Benali',
    images: [
      'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&w=900&q=80',
    ],
    timeline: [
      {
        status: 'pending',
        date: '2026-12-08 09:15',
        note: 'Report submitted by citizen.',
      },
      {
        status: 'in-progress',
        date: '2026-12-09 14:30',
        note: 'Assigned to Casablanca Road Maintenance Unit.',
      },
    ],
  },
  {
    id: 'NQB-2026-1041',
    title: 'Overflowing waste containers behind Marché Central',
    category: 'waste-management',
    description:
      'Three municipal waste containers have been overflowing for 48 hours, causing unpleasant odors and blocking part of the pedestrian walkway.',
    location: 'Rue Allal Ben Abdellah, Centre Ville, Casablanca',
    coordinates: [33.5944, -7.6114],
    date: '2026-12-07',
    status: 'resolved',
    userId: 'user-citizen-1',
    authorName: 'Youssef Benali',
    images: [
      'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=900&q=80',
    ],
    timeline: [
      {
        status: 'pending',
        date: '2026-12-07 11:00',
        note: 'Report submitted by citizen.',
      },
      {
        status: 'in-progress',
        date: '2026-12-07 16:20',
        note: 'Sanitation crew dispatched.',
      },
      {
        status: 'resolved',
        date: '2026-12-08 08:45',
        note: 'Area cleaned and containers emptied.',
      },
    ],
  },
  {
    id: 'NQB-2026-1040',
    title: 'Non-functioning streetlights along Corniche Ain Diab',
    category: 'street-lighting',
    description:
      'Five consecutive streetlamps along the pedestrian promenade are completely out, leaving the area dark after sunset.',
    location: 'Boulevard de la Corniche, Ain Diab, Casablanca',
    coordinates: [33.5982, -7.6675],
    date: '2026-12-06',
    status: 'pending',
    userId: 'user-other-2',
    authorName: 'Karim Tazi',
    images: [
      'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=900&q=80',
    ],
    timeline: [
      {
        status: 'pending',
        date: '2026-12-06 20:10',
        note: 'Report submitted by citizen.',
      },
    ],
  },
  {
    id: 'NQB-2026-1039',
    title: 'Water main leak flooding intersection in Bourgogne',
    category: 'water-problems',
    description:
      'Clean water has been leaking continuously from an underground pipe near the corner bakery, creating slippery conditions.',
    location: 'Rue de Bourgogne, Casablanca',
    coordinates: [33.5931, -7.6432],
    date: '2026-12-05',
    status: 'in-progress',
    userId: 'user-other-3',
    authorName: 'Nadia Chraibi',
    images: [
      'https://images.unsplash.com/photo-1584467735815-f778f274e296?auto=format&fit=crop&w=900&q=80',
    ],
    timeline: [
      {
        status: 'pending',
        date: '2026-12-05 08:05',
        note: 'Report submitted by citizen.',
      },
      {
        status: 'in-progress',
        date: '2026-12-05 13:40',
        note: 'Lydec technical team on site for inspection.',
      },
    ],
  },
  {
    id: 'NQB-2026-1038',
    title: 'Broken traffic signal at Rond-Point d’Europe',
    category: 'traffic-safety',
    description:
      'The north-bound traffic light is stuck on flashing amber, causing heavy congestion during peak hours.',
    location: 'Rond-Point d’Europe, Casablanca',
    coordinates: [33.5831, -7.6184],
    date: '2026-12-04',
    status: 'resolved',
    userId: 'user-citizen-1',
    authorName: 'Youssef Benali',
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80',
    ],
    timeline: [
      {
        status: 'pending',
        date: '2026-12-04 17:30',
        note: 'Report submitted by citizen.',
      },
      {
        status: 'resolved',
        date: '2026-12-05 10:15',
        note: 'Signal controller replaced and tested.',
      },
    ],
  },
  {
    id: 'NQB-2026-1037',
    title: 'Damaged sidewalk tiles near Parc de la Ligue Arabe',
    category: 'public-infrastructure',
    description:
      'Several concrete paving slabs are cracked and uplifted by tree roots, creating a tripping hazard for pedestrians and wheelchair users.',
    location: 'Avenue Hassan II, Casablanca',
    coordinates: [33.5887, -7.6199],
    date: '2026-12-02',
    status: 'pending',
    userId: 'user-other-4',
    authorName: 'Amine Berrada',
    images: [
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80',
    ],
    timeline: [
      {
        status: 'pending',
        date: '2026-12-02 15:20',
        note: 'Report submitted by citizen.',
      },
    ],
  },
  {
    id: 'NQB-2026-1036',
    title: 'Illegal construction debris dumped in Sidi Maarouf',
    category: 'waste-management',
    description:
      'A pile of rubble and renovation waste was dumped overnight on the vacant lot next to the tramway stop.',
    location: 'Boulevard Al Qods, Sidi Maarouf, Casablanca',
    coordinates: [33.5356, -7.6382],
    date: '2026-11-29',
    status: 'pending',
    userId: 'user-other-5',
    authorName: 'Hassan Mansouri',
    images: [
      'https://images.unsplash.com/photo-1503596476-1c12a8ba09a9?auto=format&fit=crop&w=900&q=80',
    ],
    timeline: [
      {
        status: 'pending',
        date: '2026-11-29 09:50',
        note: 'Report submitted by citizen.',
      },
    ],
  },
  {
    id: 'NQB-2026-1035',
    title: 'Faded pedestrian crosswalk outside Lycée Lyautey',
    category: 'traffic-safety',
    description:
      'The zebra crossing markings are barely visible, making it unsafe for students crossing in the morning.',
    location: 'Boulevard Ziraoui, Casablanca',
    coordinates: [33.5956, -7.6311],
    date: '2026-11-25',
    status: 'resolved',
    userId: 'user-other-2',
    authorName: 'Karim Tazi',
    images: [
      'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=900&q=80',
    ],
    timeline: [
      {
        status: 'pending',
        date: '2026-11-25 08:10',
        note: 'Report submitted by citizen.',
      },
      {
        status: 'resolved',
        date: '2026-11-28 11:00',
        note: 'Crosswalk repainted with reflective paint.',
      },
    ],
  },
];
