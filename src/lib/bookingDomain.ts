// Domain types for the Booking & Equipment Expectation system

export type StopType = 'pickup' | 'delivery' | 'exchange' | 'depot';
export type EquipmentGrade = 'A' | 'B' | 'C' | 'mixed' | 'unknown';
export type DataSource = 'manual' | 'csv_import' | 'tms_sync' | 'document_scan' | 'api';

export interface Stop {
  id: string;
  sequence: number;
  locationName: string;
  stopType: StopType;
  timeWindow?: {
    from: string;
    to: string;
  };
}

export interface EquipmentType {
  id: string;
  name: string;
  shortName: string;
  isPooled: boolean; // true = pooled (EUR pallets), false = serialized
  standardValue?: number;
}

export interface EquipmentMovement {
  stopId: string;
  equipmentTypeId: string;
  deliver: number; // equipment leaving the truck
  deliverGrade?: EquipmentGrade; // quality of delivered equipment
  pickUp: number; // equipment entering the truck
  pickUpGrade?: EquipmentGrade; // quality of picked up equipment
  exchange?: number; // explicit 1-for-1 exchange
  exchangeGrade?: EquipmentGrade;
}

export interface EquipmentState {
  stopId: string;
  equipmentTypeId: string;
  onTruckBefore: number; // calculated
  onTruckBeforeGrade?: EquipmentGrade;
  deliver: number; // editable
  deliverGrade?: EquipmentGrade;
  pickUp: number; // editable
  pickUpGrade?: EquipmentGrade;
  exchange?: number; // optional
  exchangeGrade?: EquipmentGrade;
  onTruckAfter: number; // calculated
  onTruckAfterGrade?: EquipmentGrade;
  hasError: boolean; // true if onTruckAfter < 0
}

export interface SourceDocument {
  id: string;
  type: 'cmr' | 'pod' | 'invoice' | 'csv' | 'email' | 'other';
  filename: string;
  uploadedAt: string;
  uploadedBy: string;
  url?: string;
}

export interface Booking {
  id: string;
  tripId: string;
  carrierName: string;
  vehicleId?: string;
  driverName?: string;
  stops: Stop[];
  movements: EquipmentMovement[];
  initialTruckState: Record<string, number>; // equipmentTypeId -> quantity
  initialTruckGrades?: Record<string, EquipmentGrade>; // equipmentTypeId -> grade
  createdAt: string;
  createdBy: string;
  version: number;
  dataSource: DataSource;
  sourceDocuments?: SourceDocument[];
  importMetadata?: {
    tmsSystem?: string;
    importedAt?: string;
    originalId?: string;
    confidence?: number; // for document scans
  };
}

export interface TruckSummary {
  equipmentTypeId: string;
  finalQuantity: number;
  netChange: number; // vs initial state
}

// Calculation functions
export function calculateEquipmentStates(
  stops: Stop[],
  movements: EquipmentMovement[],
  equipmentTypeId: string,
  initialQuantity: number,
  initialGrade?: EquipmentGrade
): EquipmentState[] {
  const states: EquipmentState[] = [];
  let currentOnTruck = initialQuantity;
  let currentGrade = initialGrade;

  for (const stop of stops) {
    const movement = movements.find(
      (m) => m.stopId === stop.id && m.equipmentTypeId === equipmentTypeId
    ) || { stopId: stop.id, equipmentTypeId, deliver: 0, pickUp: 0 };

    const deliver = movement.deliver || 0;
    const pickUp = movement.pickUp || 0;
    const exchange = movement.exchange || 0;

    const onTruckAfter = currentOnTruck - deliver + pickUp + exchange;

    // Grade logic: if mixing grades, mark as "mixed"
    let afterGrade = currentGrade;
    if (pickUp > 0 && movement.pickUpGrade && movement.pickUpGrade !== currentGrade) {
      afterGrade = 'mixed';
    }

    states.push({
      stopId: stop.id,
      equipmentTypeId,
      onTruckBefore: currentOnTruck,
      onTruckBeforeGrade: currentGrade,
      deliver,
      deliverGrade: movement.deliverGrade,
      pickUp,
      pickUpGrade: movement.pickUpGrade,
      exchange: movement.exchange,
      exchangeGrade: movement.exchangeGrade,
      onTruckAfter,
      onTruckAfterGrade: afterGrade,
      hasError: onTruckAfter < 0,
    });

    currentOnTruck = onTruckAfter;
    currentGrade = afterGrade;
  }

  return states;
}

export function calculateTruckSummary(
  equipmentTypes: EquipmentType[],
  stops: Stop[],
  movements: EquipmentMovement[],
  initialTruckState: Record<string, number>
): TruckSummary[] {
  return equipmentTypes.map((type) => {
    const initial = initialTruckState[type.id] || 0;
    const states = calculateEquipmentStates(stops, movements, type.id, initial);
    const finalState = states[states.length - 1];

    return {
      equipmentTypeId: type.id,
      finalQuantity: finalState?.onTruckAfter || initial,
      netChange: (finalState?.onTruckAfter || initial) - initial,
    };
  });
}

export interface ValidationWarning {
  type: 'info' | 'warning' | 'risk';
  message: string;
  stopId?: string;
  equipmentTypeId?: string;
}

export function validateBooking(
  stops: Stop[],
  movements: EquipmentMovement[],
  equipmentTypes: EquipmentType[],
  initialTruckState: Record<string, number>,
  initialGrades?: Record<string, EquipmentGrade>
): ValidationWarning[] {
  const warnings: ValidationWarning[] = [];

  equipmentTypes.forEach((type) => {
    const initial = initialTruckState[type.id] || 0;
    const initialGrade = initialGrades?.[type.id];
    const states = calculateEquipmentStates(stops, movements, type.id, initial, initialGrade);

    // Check for negative values
    states.forEach((state, index) => {
      if (state.hasError) {
        warnings.push({
          type: 'risk',
          message: `${type.name}: Cannot have negative quantity on truck at ${stops[index].locationName}`,
          stopId: state.stopId,
          equipmentTypeId: type.id,
        });
      }
    });

    // Check for delivery before pickup
    states.forEach((state, index) => {
      if (state.deliver > 0 && state.onTruckBefore === 0) {
        warnings.push({
          type: 'warning',
          message: `${type.name}: Delivering ${state.deliver} units at ${stops[index].locationName} but truck is empty`,
          stopId: state.stopId,
          equipmentTypeId: type.id,
        });
      }
    });

    // Check for grade downgrades (financial impact)
    states.forEach((state, index) => {
      if (state.deliverGrade && state.onTruckBeforeGrade) {
        const gradeOrder = { A: 3, B: 2, C: 1 };
        if (gradeOrder[state.deliverGrade] < gradeOrder[state.onTruckBeforeGrade as 'A' | 'B' | 'C']) {
          warnings.push({
            type: 'risk',
            message: `${type.name}: Grade downgrade at ${stops[index].locationName} (${state.onTruckBeforeGrade} → ${state.deliverGrade}) - financial impact`,
            stopId: state.stopId,
            equipmentTypeId: type.id,
          });
        }
      }
    });

    // Check for mixed grades on truck
    states.forEach((state, index) => {
      if (state.onTruckAfterGrade === 'mixed') {
        warnings.push({
          type: 'info',
          message: `${type.name}: Mixed grades on truck after ${stops[index].locationName} - may require sorting`,
          stopId: state.stopId,
          equipmentTypeId: type.id,
        });
      }
    });

    // Check for leftovers
    const finalState = states[states.length - 1];
    if (finalState && finalState.onTruckAfter > 0) {
      warnings.push({
        type: 'info',
        message: `${type.name}: ${finalState.onTruckAfter} units remain on truck after final stop`,
        equipmentTypeId: type.id,
      });
    }

    // Check for net deficit
    const netChange = (finalState?.onTruckAfter || initial) - initial;
    if (netChange < 0) {
      warnings.push({
        type: 'risk',
        message: `${type.name}: Net deficit of ${Math.abs(netChange)} units (financial exposure)`,
        equipmentTypeId: type.id,
      });
    }
  });

  return warnings;
}