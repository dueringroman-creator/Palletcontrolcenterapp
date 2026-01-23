// Realistic mock data for Logistikbude MVP

export interface Company {
  id: string;
  name: string;
  type: 'facility' | 'carrier' | 'both';
  location: string;
  contact: string;
}

export interface PalletType {
  id: string;
  name: string;
  value: number;
}

export interface TransportNode {
  id: string;
  type: 'origin' | 'handoff' | 'destination';
  facilityId: string;
  facilityName: string;
  location: string;
  contact: string;
  expectedTime: string;
  actualTime?: string;
  status: 'pending' | 'confirmed' | 'in-progress' | 'completed' | 'delayed';
  pallets: {
    type: string;
    quantity: number;
    grade: 'A' | 'B' | 'C';
  };
  documents?: string[];
}

export interface Transport {
  id: string;
  carrierId: string;
  carrierName: string;
  bolNumber?: string;
  pspCharge: number;
  estimatedDuration: string;
  currentLocation?: string;
  eta?: string;
  status: 'scheduled' | 'in-transit' | 'delivered' | 'delayed';
}

export interface Exchange {
  id: string;
  tripId: string;
  createdAt: string;
  status: 'active' | 'completed' | 'discrepancy' | 'pending-confirmation';
  nodes: TransportNode[];
  transports: Transport[];
  expectedPallets: {
    type: string;
    quantity: number;
    grade: 'A' | 'B' | 'C';
  };
  actualPallets?: {
    type: string;
    quantity: number;
    grade: 'A' | 'B' | 'C';
  };
  discrepancy?: {
    quantityDiff: number;
    qualityDowngrade: boolean;
    liableParty: string;
    financialImpact: number;
  };
}

export interface Balance {
  companyId: string;
  companyName: string;
  companyType: 'facility' | 'carrier';
  eurPallets: number;
  h1Pallets: number;
  gridBoxes: number;
  totalValue: number;
  status: 'balanced' | 'owes-us' | 'we-owe' | 'overdue';
  daysOverdue?: number;
  lastExchange?: string;
}

// Companies
export const companies: Company[] = [
  { id: 'bmw', name: 'BMW AG', type: 'facility', location: 'Munich, Bavaria, Germany', contact: 'Hans Schmidt' },
  { id: 'basf', name: 'BASF SE', type: 'facility', location: 'Ludwigshafen, Germany', contact: 'Klaus Becker' },
  { id: 'siemens', name: 'Siemens AG', type: 'facility', location: 'Berlin, Germany', contact: 'Anna Mueller' },
  { id: 'vw', name: 'Volkswagen AG', type: 'facility', location: 'Wolfsburg, Germany', contact: 'Stefan Weber' },
  { id: 'customer-hh', name: 'Customer Warehouse Hamburg', type: 'facility', location: 'Hamburg, Germany', contact: 'Peter Weber' },
  { id: 'supplier-nordic', name: 'Supplier Nordic AB', type: 'facility', location: 'Stockholm, Sweden', contact: 'Erik Svensson' },
  { id: 'dachser', name: 'Dachser SE', type: 'carrier', location: 'Kempten, Bavaria, Germany', contact: 'Maria Müller' },
  { id: 'db-schenker', name: 'DB Schenker', type: 'carrier', location: 'Essen, Germany', contact: 'Thomas Klein' },
  { id: 'regional', name: 'Regional Transport GmbH', type: 'carrier', location: 'Stuttgart, Germany', contact: 'Michael Berg' },
  { id: 'carrier-x', name: 'Carrier X GmbH', type: 'carrier', location: 'Frankfurt, Germany', contact: 'Julia Hoffmann' },
  { id: 'dhl', name: 'DHL Freight', type: 'carrier', location: 'Bonn, Germany', contact: 'Robert Fischer' },
];

// Pallet Types
export const palletTypes: PalletType[] = [
  { id: 'eur', name: 'EUR Pallet', value: 8.00 },
  { id: 'h1', name: 'H1 Plastic Pallet', value: 25.00 },
  { id: 'epal', name: 'EPAL Pallet', value: 8.50 },
  { id: 'grid', name: 'Grid Box', value: 350.00 },
];

// Active Exchanges
export const exchanges: Exchange[] = [
  {
    id: '3421',
    tripId: 'T-991',
    createdAt: '2026-01-22T08:00:00',
    status: 'active',
    nodes: [
      {
        id: 'n1',
        type: 'origin',
        facilityId: 'bmw',
        facilityName: 'BMW Munich Warehouse',
        location: 'Munich, Bavaria, Germany',
        contact: 'Hans Schmidt',
        expectedTime: '08:00',
        actualTime: '08:15',
        status: 'completed',
        pallets: { type: 'EUR Pallet', quantity: 25, grade: 'A' },
        documents: ['Loading list uploaded'],
      },
      {
        id: 'n2',
        type: 'handoff',
        facilityId: 'dachser',
        facilityName: 'Dachser Depot Kempten',
        location: 'Kempten, Bavaria, Germany',
        contact: 'Maria Müller',
        expectedTime: '10:30',
        status: 'in-progress',
        pallets: { type: 'EUR Pallet', quantity: 25, grade: 'A' },
      },
      {
        id: 'n3',
        type: 'destination',
        facilityId: 'customer-hh',
        facilityName: 'Customer Hamburg Warehouse',
        location: 'Hamburg, Germany',
        contact: 'Peter Weber',
        expectedTime: '14:30',
        status: 'pending',
        pallets: { type: 'EUR Pallet', quantity: 25, grade: 'A' },
      },
    ],
    transports: [
      {
        id: 't1',
        carrierId: 'dachser',
        carrierName: 'Dachser SE',
        bolNumber: 'DA-20260122-3421',
        pspCharge: 180,
        estimatedDuration: '2h 30m',
        currentLocation: 'A8 near Augsburg',
        eta: '10:30',
        status: 'in-transit',
      },
      {
        id: 't2',
        carrierId: 'regional',
        carrierName: 'Regional Transport',
        pspCharge: 120,
        estimatedDuration: '4h',
        status: 'scheduled',
      },
    ],
    expectedPallets: { type: 'EUR Pallet', quantity: 25, grade: 'A' },
  },
  {
    id: '3420',
    tripId: 'T-990',
    createdAt: '2026-01-22T06:00:00',
    status: 'pending-confirmation',
    nodes: [
      {
        id: 'n1',
        type: 'origin',
        facilityId: 'basf',
        facilityName: 'BASF Ludwigshafen',
        location: 'Ludwigshafen, Germany',
        contact: 'Klaus Becker',
        expectedTime: '06:30',
        actualTime: '06:30',
        status: 'completed',
        pallets: { type: 'H1 Plastic Pallet', quantity: 30, grade: 'A' },
      },
      {
        id: 'n2',
        type: 'destination',
        facilityId: 'customer-hh',
        facilityName: 'Hamburg Depot',
        location: 'Hamburg, Germany',
        contact: 'Peter Weber',
        expectedTime: '14:20',
        actualTime: '14:20',
        status: 'completed',
        pallets: { type: 'H1 Plastic Pallet', quantity: 30, grade: 'A' },
        documents: ['POD uploaded', 'AI extracted'],
      },
    ],
    transports: [
      {
        id: 't1',
        carrierId: 'carrier-x',
        carrierName: 'Carrier X',
        pspCharge: 420,
        estimatedDuration: '8h',
        status: 'delivered',
      },
    ],
    expectedPallets: { type: 'H1 Plastic Pallet', quantity: 30, grade: 'A' },
    actualPallets: { type: 'H1 Plastic Pallet', quantity: 30, grade: 'A' },
  },
  {
    id: '3419',
    tripId: 'T-989',
    createdAt: '2026-01-21T14:00:00',
    status: 'discrepancy',
    nodes: [
      {
        id: 'n1',
        type: 'origin',
        facilityId: 'bmw',
        facilityName: 'BMW Munich',
        location: 'Munich, Germany',
        contact: 'Hans Schmidt',
        expectedTime: '14:00',
        actualTime: '14:15',
        status: 'completed',
        pallets: { type: 'EUR Pallet', quantity: 15, grade: 'A' },
      },
      {
        id: 'n2',
        type: 'destination',
        facilityId: 'customer-hh',
        facilityName: 'Hamburg Depot',
        location: 'Hamburg, Germany',
        contact: 'Peter Weber',
        expectedTime: '20:00',
        actualTime: '20:45',
        status: 'completed',
        pallets: { type: 'EUR Pallet', quantity: 13, grade: 'B' },
      },
    ],
    transports: [
      {
        id: 't1',
        carrierId: 'regional',
        carrierName: 'Regional Transport',
        pspCharge: 280,
        estimatedDuration: '6h',
        status: 'delivered',
      },
    ],
    expectedPallets: { type: 'EUR Pallet', quantity: 15, grade: 'A' },
    actualPallets: { type: 'EUR Pallet', quantity: 13, grade: 'B' },
    discrepancy: {
      quantityDiff: -2,
      qualityDowngrade: true,
      liableParty: 'Regional Transport',
      financialImpact: 26.18,
    },
  },
];

// Balances
export const balances: Balance[] = [
  {
    companyId: 'bmw',
    companyName: 'BMW AG',
    companyType: 'facility',
    eurPallets: 150,
    h1Pallets: 20,
    gridBoxes: 0,
    totalValue: 2300,
    status: 'owes-us',
  },
  {
    companyId: 'basf',
    companyName: 'BASF SE',
    companyType: 'facility',
    eurPallets: 45,
    h1Pallets: 10,
    gridBoxes: 0,
    totalValue: 610,
    status: 'owes-us',
  },
  {
    companyId: 'dachser',
    companyName: 'Dachser SE',
    companyType: 'carrier',
    eurPallets: -80,
    h1Pallets: 0,
    gridBoxes: 0,
    totalValue: -640,
    status: 'we-owe',
  },
  {
    companyId: 'regional',
    companyName: 'Regional Transport GmbH',
    companyType: 'carrier',
    eurPallets: -70,
    h1Pallets: -20,
    gridBoxes: 0,
    totalValue: -1060,
    status: 'overdue',
    daysOverdue: 12,
    lastExchange: '12 days ago',
  },
  {
    companyId: 'carrier-x',
    companyName: 'Carrier X GmbH',
    companyType: 'carrier',
    eurPallets: -45,
    h1Pallets: -10,
    gridBoxes: 0,
    totalValue: -610,
    status: 'we-owe',
  },
];

// Urgent alerts for Cockpit
export interface Alert {
  id: string;
  type: 'urgent' | 'pending' | 'review';
  category: 'confirmation' | 'challenge' | 'quality' | 'overdue';
  title: string;
  description: string;
  details: string[];
  actions: string[];
  relatedExchangeId?: string;
  overdueDuration?: string;
}

export const alerts: Alert[] = [
  {
    id: 'a1',
    type: 'urgent',
    category: 'confirmation',
    title: 'BMW → Dachser (#3421) - Awaiting pickup confirm',
    description: 'Expected: Today 08:00',
    details: ['Overdue: 6h 30m'],
    actions: ['View Details', 'Send Reminder'],
    relatedExchangeId: '3421',
    overdueDuration: '6h 30m',
  },
  {
    id: 'a2',
    type: 'urgent',
    category: 'confirmation',
    title: 'BASF → Carrier X (#3418) - POD missing',
    description: 'Delivered: Yesterday 16:20',
    details: ['No signature'],
    actions: ['View Details', 'Contact Carrier'],
  },
  {
    id: 'a3',
    type: 'urgent',
    category: 'confirmation',
    title: 'Regional → Depot (#3415) - Quality unconfirmed',
    description: 'Delivered: 2 days ago',
    details: ['Grade verification due'],
    actions: ['View Details', 'Request Inspection'],
  },
  {
    id: 'a4',
    type: 'pending',
    category: 'challenge',
    title: 'Dachser disputes quantity (#3419)',
    description: 'Claims: Received 25, not 23',
    details: ['Evidence: Photo'],
    actions: ['Review Challenge', 'Analyze Documents'],
    relatedExchangeId: '3419',
  },
  {
    id: 'a5',
    type: 'pending',
    category: 'challenge',
    title: 'Regional contests liability (#3417)',
    description: 'Claims: Damage pre-existing',
    details: ['Needs review'],
    actions: ['Review Challenge', 'View Custody Chain'],
  },
  {
    id: 'a6',
    type: 'review',
    category: 'quality',
    title: 'Supplier Nordic: 10 H1 pallets Grade A→B',
    description: 'Impact: €150 value adjustment',
    details: [],
    actions: ['Accept', 'Dispute', 'Request Re-Inspection'],
  },
];
