import { EquipmentType, Stop, Booking, EquipmentMovement } from './bookingDomain';

// Equipment Types
export const equipmentTypes: EquipmentType[] = [
  {
    id: 'eur-pallet',
    name: 'EURO Pallet',
    shortName: 'EUR',
    isPooled: true,
    standardValue: 8.0,
  },
  {
    id: 'h1-pallet',
    name: 'H1 Plastic Pallet',
    shortName: 'H1',
    isPooled: true,
    standardValue: 25.0,
  },
  {
    id: 'cage',
    name: 'Roll Cage',
    shortName: 'CAGE',
    isPooled: true,
    standardValue: 45.0,
  },
  {
    id: 'chep-pallet',
    name: 'CHEP Blue Pallet',
    shortName: 'CHEP',
    isPooled: false, // serialized
    standardValue: 12.0,
  },
];

// Sample Stops for a route
export const sampleStops: Stop[] = [
  {
    id: 'stop-1',
    sequence: 1,
    locationName: 'BMW Warehouse Munich',
    stopType: 'pickup',
    timeWindow: { from: '08:00', to: '09:00' },
  },
  {
    id: 'stop-2',
    sequence: 2,
    locationName: 'BASF Distribution Center',
    stopType: 'exchange',
    timeWindow: { from: '10:30', to: '11:30' },
  },
  {
    id: 'stop-3',
    sequence: 3,
    locationName: 'Siemens Factory Berlin',
    stopType: 'delivery',
    timeWindow: { from: '14:00', to: '15:00' },
  },
  {
    id: 'stop-4',
    sequence: 4,
    locationName: 'Customer Warehouse Hamburg',
    stopType: 'delivery',
    timeWindow: { from: '17:00', to: '18:00' },
  },
];

// Sample movements
export const sampleMovements: EquipmentMovement[] = [
  // Stop 1: Pick up 50 EUR pallets (Grade A)
  {
    stopId: 'stop-1',
    equipmentTypeId: 'eur-pallet',
    deliver: 0,
    pickUp: 50,
    pickUpGrade: 'A',
  },
  {
    stopId: 'stop-1',
    equipmentTypeId: 'cage',
    deliver: 0,
    pickUp: 10,
    pickUpGrade: 'A',
  },
  // Stop 2: Exchange - deliver 20 Grade A, pick up 15 Grade B
  {
    stopId: 'stop-2',
    equipmentTypeId: 'eur-pallet',
    deliver: 20,
    deliverGrade: 'A',
    pickUp: 15,
    pickUpGrade: 'B',
  },
  {
    stopId: 'stop-2',
    equipmentTypeId: 'cage',
    deliver: 5,
    deliverGrade: 'A',
    pickUp: 3,
    pickUpGrade: 'A',
  },
  // Stop 3: Deliver 25 EUR pallets (mixed grades from truck)
  {
    stopId: 'stop-3',
    equipmentTypeId: 'eur-pallet',
    deliver: 25,
    deliverGrade: 'mixed',
    pickUp: 0,
  },
  {
    stopId: 'stop-3',
    equipmentTypeId: 'cage',
    deliver: 5,
    deliverGrade: 'A',
    pickUp: 0,
  },
  // Stop 4: Deliver remaining
  {
    stopId: 'stop-4',
    equipmentTypeId: 'eur-pallet',
    deliver: 20,
    deliverGrade: 'B',
    pickUp: 0,
  },
  {
    stopId: 'stop-4',
    equipmentTypeId: 'cage',
    deliver: 3,
    deliverGrade: 'A',
    pickUp: 0,
  },
];

// Sample booking
export const sampleBooking: Booking = {
  id: 'booking-001',
  tripId: 'trip-2026-001',
  carrierName: 'Dachser SE',
  vehicleId: 'TRK-456',
  driverName: 'Hans Schmidt',
  stops: sampleStops,
  movements: sampleMovements,
  initialTruckState: {
    'eur-pallet': 0,
    'h1-pallet': 0,
    'cage': 0,
    'chep-pallet': 0,
  },
  initialTruckGrades: {
    'eur-pallet': undefined,
    'h1-pallet': undefined,
    'cage': undefined,
    'chep-pallet': undefined,
  },
  createdAt: '2026-01-23T08:00:00Z',
  createdBy: 'roman.w@logistikbude.de',
  version: 1,
  dataSource: 'manual',
  sourceDocuments: [],
};

// Example imported from TMS
export const tmsImportedBooking: Booking = {
  ...sampleBooking,
  id: 'booking-tms-001',
  dataSource: 'tms_sync',
  sourceDocuments: [
    {
      id: 'doc-001',
      type: 'cmr',
      filename: 'CMR_2026_001.pdf',
      uploadedAt: '2026-01-23T07:00:00Z',
      uploadedBy: 'system@tms.com',
      url: '/documents/cmr_001.pdf',
    },
  ],
  importMetadata: {
    tmsSystem: 'SAP TM',
    importedAt: '2026-01-23T07:05:00Z',
    originalId: 'SAP-TRP-2026-001',
  },
};

// Example from CSV import
export const csvImportedBooking: Booking = {
  ...sampleBooking,
  id: 'booking-csv-001',
  dataSource: 'csv_import',
  sourceDocuments: [
    {
      id: 'doc-002',
      type: 'csv',
      filename: 'pallet_movements_jan23.csv',
      uploadedAt: '2026-01-23T06:00:00Z',
      uploadedBy: 'roman.w@logistikbude.de',
    },
  ],
  importMetadata: {
    importedAt: '2026-01-23T06:15:00Z',
  },
};

// Example from document scan
export const scannedDocumentBooking: Booking = {
  ...sampleBooking,
  id: 'booking-scan-001',
  dataSource: 'document_scan',
  sourceDocuments: [
    {
      id: 'doc-003',
      type: 'pod',
      filename: 'POD_scan_20260123.jpg',
      uploadedAt: '2026-01-23T18:30:00Z',
      uploadedBy: 'driver@dachser.com',
      url: '/documents/pod_scan.jpg',
    },
  ],
  importMetadata: {
    importedAt: '2026-01-23T18:35:00Z',
    confidence: 0.94, // AI confidence
  },
};

// Example with errors (for demonstration)
export const problematicMovements: EquipmentMovement[] = [
  // Stop 1: Deliver 10 EUR pallets (but truck is empty!)
  {
    stopId: 'stop-1',
    equipmentTypeId: 'eur-pallet',
    deliver: 10,
    pickUp: 5,
  },
  // Stop 2: Pick up 20
  {
    stopId: 'stop-2',
    equipmentTypeId: 'eur-pallet',
    deliver: 0,
    pickUp: 20,
  },
  // Stop 3: Deliver 30 (more than we have!)
  {
    stopId: 'stop-3',
    equipmentTypeId: 'eur-pallet',
    deliver: 30,
    pickUp: 0,
  },
];

export const problematicBooking: Booking = {
  ...sampleBooking,
  id: 'booking-002',
  movements: problematicMovements,
};