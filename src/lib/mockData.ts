// Mock data structures matching Airtable schema

export interface Company {
  company_id: string;
  name: string;
  type: 'SHIPPER' | 'CONSIGNEE' | 'CARRIER' | 'POOL_PROVIDER';
  contact_email?: string;
}

export interface Location {
  location_id: string;
  name: string;
  address: string;
  city: string;
  country: string;
}

export interface Trip {
  trip_id: string;
  shipper_company_id: string;
  consignee_company_id: string;
  carrier_company_id: string;
  planned_date: string;
  status: 'PLANNED' | 'IN_TRANSIT' | 'COMPLETED';
}

export interface Stop {
  stop_id: string;
  trip_id: string;
  location_id: string;
  sequence: number;
  stop_type: 'PICKUP' | 'DELIVERY';
  planned_time?: string;
}

export interface PalletRequirement {
  req_id: string;
  trip_id: string;
  stop_id: string;
  pallet_type: string;
  quality: 'A' | 'B' | 'C' | 'Mixed';
  qty: number;
  exchange_required: boolean;
  exchange_type?: 'Cologne' | 'Bonner';
  immediate?: boolean;
}

export interface DocumentNote {
  document_id: string;
  doc_type: 'NOTE';
  issuer_company_id: string;
  receiver_company_id: string;
  trip_id?: string;
  stop_id?: string;
  external_ref?: string;
  date: string;
  qty: number;
  pallet_type: string;
  quality: string;
}

export interface DocumentVoucher {
  document_id: string;
  doc_type: 'VOUCHER';
  issuer_company_id: string;
  receiver_company_id: string;
  trip_id?: string;
  stop_id?: string;
  external_ref?: string;
  date: string;
  qty: number;
  pallet_type: string;
  quality: string;
  status: 'OPEN' | 'PARTIAL' | 'CLOSED';
  remaining_qty: number;
}

export interface ReconciliationLink {
  recon_id: string;
  voucher_document_id: string;
  applied_document_id: string;
  qty_applied: number;
}

export interface CarrierIOU {
  ciou_id: string;
  carrier_company_id: string;
  trip_id: string;
  qty: number;
  pallet_type: string;
  quality: string;
  status: 'OPEN' | 'SETTLED';
  settlement_type?: 'PHYSICAL' | 'MONETARY';
  settlement_doc_id?: string;
  created_date: string;
}

export interface Contract {
  contract_id: string;
  company_id: string;
  contract_type: 'PALLET_EXCHANGE' | 'TRANSPORT' | 'POOLING';
  start_date: string;
  end_date?: string;
  terms: string;
}

export interface ReasonCode {
  reason_id: string;
  category: 'SHORTAGE' | 'DAMAGE' | 'QUALITY' | 'DELAY' | 'OTHER';
  description: string;
}

// Initial mock data
export const companies: Company[] = [
  { company_id: 'C-ROM', name: 'Roman Logistics', type: 'SHIPPER' },
  { company_id: 'C-LINA', name: 'Lina Transport', type: 'CARRIER' },
  { company_id: 'C-DPL', name: 'DPL Pallet Pool', type: 'POOL_PROVIDER' },
  { company_id: 'C-JACK', name: 'Jack Carrier', type: 'CARRIER' },
  { company_id: 'C-REWE', name: 'REWE Distribution', type: 'CONSIGNEE' },
];

export const locations: Location[] = [
  { location_id: 'L-001', name: 'DPL Depot Berlin', address: 'Hauptstr 1', city: 'Berlin', country: 'DE' },
  { location_id: 'L-002', name: 'REWE Warehouse Munich', address: 'Industrieweg 15', city: 'Munich', country: 'DE' },
  { location_id: 'L-003', name: 'Roman Hub Frankfurt', address: 'Logistikpark 3', city: 'Frankfurt', country: 'DE' },
];

export const contracts: Contract[] = [
  {
    contract_id: 'CNT-001',
    company_id: 'C-DPL',
    contract_type: 'POOLING',
    start_date: '2025-01-01',
    terms: 'EUR pallets, Quality B minimum, Cologne exchange',
  },
  {
    contract_id: 'CNT-002',
    company_id: 'C-JACK',
    contract_type: 'TRANSPORT',
    start_date: '2025-01-01',
    end_date: '2025-12-31',
    terms: 'Standard freight agreement with pallet exchange',
  },
];

export const reasonCatalog: ReasonCode[] = [
  { reason_id: 'R-001', category: 'SHORTAGE', description: 'Pallets missing at pickup' },
  { reason_id: 'R-002', category: 'DAMAGE', description: 'Damaged pallets not exchangeable' },
  { reason_id: 'R-003', category: 'QUALITY', description: 'Quality below agreed standard' },
  { reason_id: 'R-004', category: 'DELAY', description: 'Exchange delayed due to driver wait time' },
  { reason_id: 'R-005', category: 'OTHER', description: 'Carrier used own pallets' },
];

export const trips: Trip[] = [
  {
    trip_id: 'T-991',
    shipper_company_id: 'C-ROM',
    consignee_company_id: 'C-REWE',
    carrier_company_id: 'C-JACK',
    planned_date: '2025-11-20',
    status: 'PLANNED',
  },
  {
    trip_id: 'T-992',
    shipper_company_id: 'C-ROM',
    consignee_company_id: 'C-REWE',
    carrier_company_id: 'C-LINA',
    planned_date: '2025-11-21',
    status: 'PLANNED',
  },
];

export const stops: Stop[] = [
  { stop_id: 'S-991-1', trip_id: 'T-991', location_id: 'L-001', sequence: 1, stop_type: 'PICKUP' },
  { stop_id: 'S-991-2', trip_id: 'T-991', location_id: 'L-002', sequence: 2, stop_type: 'DELIVERY' },
  { stop_id: 'S-992-1', trip_id: 'T-992', location_id: 'L-003', sequence: 1, stop_type: 'PICKUP' },
  { stop_id: 'S-992-2', trip_id: 'T-992', location_id: 'L-002', sequence: 2, stop_type: 'DELIVERY' },
];

export const palletRequirements: PalletRequirement[] = [
  {
    req_id: 'REQ-001',
    trip_id: 'T-991',
    stop_id: 'S-991-1',
    pallet_type: 'EUR',
    quality: 'B',
    qty: 23,
    exchange_required: true,
    exchange_type: 'Cologne',
    immediate: true,
  },
  {
    req_id: 'REQ-002',
    trip_id: 'T-991',
    stop_id: 'S-991-2',
    pallet_type: 'EUR',
    quality: 'B',
    qty: 33,
    exchange_required: true,
    exchange_type: 'Bonner',
    immediate: false,
  },
];

export let documentsNotes: DocumentNote[] = [];

export let documentsVouchers: DocumentVoucher[] = [];

export let reconciliationLinks: ReconciliationLink[] = [];

export let carrierIOUs: CarrierIOU[] = [];

// Helper functions to mutate mock data
export const addNote = (note: DocumentNote) => {
  documentsNotes = [...documentsNotes, note];
};

export const addVoucher = (voucher: DocumentVoucher) => {
  documentsVouchers = [...documentsVouchers, voucher];
};

export const addReconciliationLink = (link: ReconciliationLink) => {
  reconciliationLinks = [...reconciliationLinks, link];
  updateVoucherStatus();
};

export const addCarrierIOU = (iou: CarrierIOU) => {
  carrierIOUs = [...carrierIOUs, iou];
};

export const updateCarrierIOU = (ciou_id: string, updates: Partial<CarrierIOU>) => {
  carrierIOUs = carrierIOUs.map(iou =>
    iou.ciou_id === ciou_id ? { ...iou, ...updates } : iou
  );
};

// Calculate remaining qty and status for vouchers
export const updateVoucherStatus = () => {
  documentsVouchers = documentsVouchers.map(voucher => {
    const appliedQty = reconciliationLinks
      .filter(link => link.voucher_document_id === voucher.document_id)
      .reduce((sum, link) => sum + link.qty_applied, 0);
    
    const remaining = voucher.qty - appliedQty;
    let status: 'OPEN' | 'PARTIAL' | 'CLOSED' = 'OPEN';
    
    if (remaining === 0) {
      status = 'CLOSED';
    } else if (appliedQty > 0) {
      status = 'PARTIAL';
    }
    
    return {
      ...voucher,
      remaining_qty: remaining,
      status,
    };
  });
};

export const getNotesData = () => documentsNotes;
export const getVouchersData = () => documentsVouchers;
export const getReconciliationLinksData = () => reconciliationLinks;
export const getCarrierIOUsData = () => carrierIOUs;