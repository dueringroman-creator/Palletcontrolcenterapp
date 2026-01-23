import { useState, useEffect } from 'react';
import { Plus, Info, AlertTriangle, AlertCircle, HelpCircle, Trash2, FileText, Upload, Database } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import {
  Stop,
  EquipmentMovement,
  EquipmentState,
  EquipmentGrade,
  calculateEquipmentStates,
  calculateTruckSummary,
  validateBooking,
  ValidationWarning,
  DataSource,
} from '../lib/bookingDomain';
import { equipmentTypes, sampleStops, sampleMovements, sampleBooking } from '../lib/bookingMockData';

export default function BookingsPage() {
  const [stops, setStops] = useState<Stop[]>(sampleStops);
  const [movements, setMovements] = useState<EquipmentMovement[]>(sampleMovements);
  const [selectedEquipmentType, setSelectedEquipmentType] = useState(equipmentTypes[0].id);
  const [initialTruckState] = useState<Record<string, number>>({
    'eur-pallet': 0,
    'h1-pallet': 0,
    'cage': 0,
    'chep-pallet': 0,
  });
  const [booking] = useState(sampleBooking);
  const [showTutorial, setShowTutorial] = useState(false);
  const [hoveredStopId, setHoveredStopId] = useState<string | null>(null);

  const selectedType = equipmentTypes.find((t) => t.id === selectedEquipmentType)!;
  const equipmentStates = calculateEquipmentStates(
    stops,
    movements,
    selectedEquipmentType,
    initialTruckState[selectedEquipmentType] || 0
  );
  const truckSummary = calculateTruckSummary(equipmentTypes, stops, movements, initialTruckState);
  const warnings = validateBooking(stops, movements, equipmentTypes, initialTruckState);

  const updateMovement = (stopId: string, field: 'deliver' | 'pickUp' | 'exchange', value: number) => {
    setMovements((prev) => {
      const existing = prev.find((m) => m.stopId === stopId && m.equipmentTypeId === selectedEquipmentType);
      
      if (existing) {
        return prev.map((m) =>
          m.stopId === stopId && m.equipmentTypeId === selectedEquipmentType
            ? { ...m, [field]: Math.max(0, value) }
            : m
        );
      } else {
        return [
          ...prev,
          {
            stopId,
            equipmentTypeId: selectedEquipmentType,
            deliver: field === 'deliver' ? Math.max(0, value) : 0,
            pickUp: field === 'pickUp' ? Math.max(0, value) : 0,
            exchange: field === 'exchange' ? Math.max(0, value) : undefined,
          },
        ];
      }
    });
  };

  const updateGrade = (stopId: string, field: 'deliverGrade' | 'pickUpGrade' | 'exchangeGrade', grade: EquipmentGrade) => {
    setMovements((prev) => {
      const existing = prev.find((m) => m.stopId === stopId && m.equipmentTypeId === selectedEquipmentType);
      
      if (existing) {
        return prev.map((m) =>
          m.stopId === stopId && m.equipmentTypeId === selectedEquipmentType
            ? { ...m, [field]: grade }
            : m
        );
      } else {
        return [
          ...prev,
          {
            stopId,
            equipmentTypeId: selectedEquipmentType,
            deliver: 0,
            pickUp: 0,
            [field]: grade,
          },
        ];
      }
    });
  };

  const getStopTypeColor = (type: string) => {
    switch (type) {
      case 'pickup':
        return 'bg-green-100 text-green-700';
      case 'delivery':
        return 'bg-blue-100 text-blue-700';
      case 'exchange':
        return 'bg-purple-100 text-purple-700';
      case 'depot':
        return 'bg-gray-100 text-gray-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getDataSourceIcon = (source: DataSource) => {
    switch (source) {
      case 'manual':
        return <FileText className="w-4 h-4" />;
      case 'csv_import':
        return <Upload className="w-4 h-4" />;
      case 'tms_sync':
        return <Database className="w-4 h-4" />;
      case 'document_scan':
        return <FileText className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  const getDataSourceLabel = (source: DataSource) => {
    switch (source) {
      case 'manual':
        return 'Manual Entry';
      case 'csv_import':
        return 'CSV Import';
      case 'tms_sync':
        return 'TMS Sync';
      case 'document_scan':
        return 'Document Scan';
      case 'api':
        return 'API';
      default:
        return source;
    }
  };

  const getGradeBadgeColor = (grade?: EquipmentGrade) => {
    if (!grade) return 'bg-gray-100 text-gray-700';
    switch (grade) {
      case 'A':
        return 'bg-green-100 text-green-700';
      case 'B':
        return 'bg-yellow-100 text-yellow-700';
      case 'C':
        return 'bg-red-100 text-red-700';
      case 'mixed':
        return 'bg-purple-100 text-purple-700';
      case 'unknown':
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getWarningIcon = (type: ValidationWarning['type']) => {
    switch (type) {
      case 'info':
        return <Info className="w-4 h-4 text-blue-500" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-yellow-500" />;
      case 'risk':
        return <AlertCircle className="w-4 h-4 text-red-500" />;
    }
  };

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-semibold text-gray-900">Booking & Equipment Expectation</h2>
              <Badge variant="outline" className="flex items-center gap-1">
                {getDataSourceIcon(booking.dataSource)}
                {getDataSourceLabel(booking.dataSource)}
              </Badge>
              {booking.importMetadata?.tmsSystem && (
                <span className="text-sm text-gray-600">via {booking.importMetadata.tmsSystem}</span>
              )}
            </div>
            <p className="text-sm text-gray-600 mt-1">
              Define expected equipment movement through each stop
              {booking.sourceDocuments && booking.sourceDocuments.length > 0 && (
                <span className="ml-2">
                  • {booking.sourceDocuments.length} source document{booking.sourceDocuments.length > 1 ? 's' : ''}
                </span>
              )}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {booking.dataSource === 'document_scan' && booking.importMetadata?.confidence && (
              <div className="text-sm">
                <span className="text-gray-600">AI Confidence:</span>{' '}
                <span className="font-semibold text-gray-900">
                  {(booking.importMetadata.confidence * 100).toFixed(0)}%
                </span>
              </div>
            )}
            <Button variant="outline" size="sm" onClick={() => setShowTutorial(!showTutorial)}>
              <HelpCircle className="w-4 h-4 mr-2" />
              {showTutorial ? 'Hide' : 'Show'} Guide
            </Button>
            {booking.sourceDocuments && booking.sourceDocuments.length > 0 && (
              <Button variant="outline" size="sm">
                <FileText className="w-4 h-4 mr-2" />
                View Documents ({booking.sourceDocuments.length})
              </Button>
            )}
            <Button variant="outline">Save as Draft</Button>
            <Button>Confirm Booking</Button>
          </div>
        </div>
      </div>

      {/* Tutorial Banner */}
      {showTutorial && (
        <div className="bg-blue-50 border-b border-blue-200 px-6 py-4">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <h3 className="font-semibold text-blue-900 mb-2">Understanding this page</h3>
              <div className="text-sm text-blue-800 space-y-2">
                <p>
                  <strong>Core concept:</strong> This page describes what equipment is expected to be on the truck before and after every stop.
                </p>
                <div className="grid grid-cols-3 gap-4 mt-3">
                  <div>
                    <strong>Left:</strong> Your route stops in sequence
                  </div>
                  <div>
                    <strong>Center:</strong> Equipment flow with quantities AND grades (only Deliver and Pick Up are editable)
                  </div>
                  <div>
                    <strong>Right:</strong> Final truck state and net changes
                  </div>
                </div>
                <p className="mt-3 text-xs text-blue-700">
                  💡 <em>Grades matter:</em> Grade A pallets are worth more than Grade B. Grade downgrades trigger financial warnings.
                </p>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={() => setShowTutorial(false)}>
              Dismiss
            </Button>
          </div>
        </div>
      )}

      {/* Main 3-Column Layout */}
      <div className="flex-1 overflow-hidden">
        <div className="h-full grid grid-cols-12 gap-6 p-6">
          {/* LEFT COLUMN - Stops (3 columns) */}
          <div className="col-span-3 space-y-4">
            <Card className="h-full flex flex-col">
              <CardHeader className="border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Route Stops</CardTitle>
                  <Button size="sm" variant="outline">
                    <Plus className="w-4 h-4 mr-1" />
                    Add Stop
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="flex-1 overflow-auto pt-4">
                <div className="space-y-3">
                  {stops.map((stop, index) => (
                    <div
                      key={stop.id}
                      className={`p-4 rounded-lg border-2 transition-all cursor-pointer ${ 
                        hoveredStopId === stop.id
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 bg-white hover:border-gray-300'
                      }`}
                      onMouseEnter={() => setHoveredStopId(stop.id)}
                      onMouseLeave={() => setHoveredStopId(null)}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-gray-900 text-white flex items-center justify-center font-semibold text-sm">
                            {stop.sequence}
                          </div>
                          <div>
                            <div className="font-semibold text-gray-900 text-sm">{stop.locationName}</div>
                          </div>
                        </div>
                      </div>
                      <Badge className={getStopTypeColor(stop.stopType)} variant="outline">
                        {stop.stopType.toUpperCase()}
                      </Badge>
                      {stop.timeWindow && (
                        <div className="text-xs text-gray-600 mt-2">
                          {stop.timeWindow.from} - {stop.timeWindow.to}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* CENTER COLUMN - Equipment Flow Table (6 columns) */}
          <div className="col-span-6 space-y-4">
            <Card className="h-full flex flex-col">
              <CardHeader className="border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Equipment Flow: {selectedType.name}</CardTitle>
                  <Select value={selectedEquipmentType} onValueChange={setSelectedEquipmentType}>
                    <SelectTrigger className="w-48">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {equipmentTypes.map((type) => (
                        <SelectItem key={type.id} value={type.id}>
                          {type.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </CardHeader>
              <CardContent className="flex-1 overflow-auto pt-4">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="border-b-2 border-gray-300">
                        <th className="text-left py-3 px-3 font-semibold text-sm text-gray-700 w-32">Stop</th>
                        <th className="text-center py-3 px-3 font-semibold text-sm text-gray-700 w-28 bg-gray-50 relative group">
                          On Truck Before
                          <div className="text-xs font-normal text-gray-500">(Qty • Grade)</div>
                        </th>
                        <th className="text-center py-3 px-3 font-semibold text-sm text-gray-700 w-28">
                          Deliver
                          <div className="text-xs font-normal text-gray-500">(Qty • Grade)</div>
                        </th>
                        <th className="text-center py-3 px-3 font-semibold text-sm text-gray-700 w-28">
                          Pick Up
                          <div className="text-xs font-normal text-gray-500">(Qty • Grade)</div>
                        </th>
                        <th className="text-center py-3 px-3 font-semibold text-sm text-gray-700 w-24">Exchange</th>
                        <th className="text-center py-3 px-3 font-semibold text-sm text-gray-700 w-28 bg-gray-50 relative group">
                          On Truck After
                          <div className="text-xs font-normal text-gray-500">(Qty • Grade)</div>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {equipmentStates.map((state, index) => {
                        const stop = stops[index];
                        const isHovered = hoveredStopId === stop.id;

                        return (
                          <tr
                            key={state.stopId}
                            className={`border-b border-gray-200 transition-colors ${
                              isHovered ? 'bg-blue-50' : 'hover:bg-gray-50'
                            } ${state.hasError ? 'bg-red-50' : ''}`}
                            onMouseEnter={() => setHoveredStopId(stop.id)}
                            onMouseLeave={() => setHoveredStopId(null)}
                          >
                            <td className="py-3 px-3">
                              <div className="flex items-center gap-2">
                                <div className="w-6 h-6 rounded-full bg-gray-900 text-white flex items-center justify-center font-semibold text-xs">
                                  {stop.sequence}
                                </div>
                                <span className="text-sm font-medium text-gray-900 truncate">{stop.locationName}</span>
                              </div>
                            </td>
                            <td className="py-3 px-3 text-center bg-gray-50">
                              <div className="flex flex-col items-center gap-1">
                                <span className="font-mono font-semibold text-gray-700">
                                  {state.onTruckBefore === 0 ? '—' : state.onTruckBefore}
                                </span>
                                {state.onTruckBeforeGrade && (
                                  <Badge variant="outline" className={`text-xs ${getGradeBadgeColor(state.onTruckBeforeGrade)}`}>
                                    {state.onTruckBeforeGrade}
                                  </Badge>
                                )}
                              </div>
                            </td>
                            <td className="py-3 px-3 text-center">
                              <div className="flex flex-col items-center gap-1">
                                <Input
                                  type="number"
                                  min="0"
                                  value={state.deliver || ''}
                                  onChange={(e) => updateMovement(stop.id, 'deliver', parseInt(e.target.value) || 0)}
                                  className="w-20 text-center font-mono h-9"
                                  placeholder="0"
                                />
                                <Select
                                  value={state.deliverGrade || 'A'}
                                  onValueChange={(value) => updateGrade(stop.id, 'deliverGrade', value as EquipmentGrade)}
                                >
                                  <SelectTrigger className="w-20 h-7 text-xs">
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="A">Grade A</SelectItem>
                                    <SelectItem value="B">Grade B</SelectItem>
                                    <SelectItem value="C">Grade C</SelectItem>
                                    <SelectItem value="mixed">Mixed</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                            </td>
                            <td className="py-3 px-3 text-center">
                              <div className="flex flex-col items-center gap-1">
                                <Input
                                  type="number"
                                  min="0"
                                  value={state.pickUp || ''}
                                  onChange={(e) => updateMovement(stop.id, 'pickUp', parseInt(e.target.value) || 0)}
                                  className="w-20 text-center font-mono h-9"
                                  placeholder="0"
                                />
                                <Select
                                  value={state.pickUpGrade || 'A'}
                                  onValueChange={(value) => updateGrade(stop.id, 'pickUpGrade', value as EquipmentGrade)}
                                >
                                  <SelectTrigger className="w-20 h-7 text-xs">
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="A">Grade A</SelectItem>
                                    <SelectItem value="B">Grade B</SelectItem>
                                    <SelectItem value="C">Grade C</SelectItem>
                                    <SelectItem value="mixed">Mixed</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                            </td>
                            <td className="py-3 px-3 text-center">
                              <Input
                                type="number"
                                min="0"
                                value={state.exchange || ''}
                                onChange={(e) => updateMovement(stop.id, 'exchange', parseInt(e.target.value) || 0)}
                                className="w-20 text-center font-mono h-9"
                                placeholder="—"
                              />
                            </td>
                            <td className={`py-3 px-3 text-center bg-gray-50 ${state.hasError ? 'bg-red-100' : ''}`}>
                              <div className="flex flex-col items-center gap-1">
                                <span className={`font-mono font-bold ${state.hasError ? 'text-red-700' : 'text-gray-900'}`}>
                                  {state.onTruckAfter === 0 ? '—' : state.onTruckAfter}
                                  {state.hasError && <span className="ml-1">⚠️</span>}
                                </span>
                                {state.onTruckAfterGrade && (
                                  <Badge variant="outline" className={`text-xs ${getGradeBadgeColor(state.onTruckAfterGrade)}`}>
                                    {state.onTruckAfterGrade}
                                  </Badge>
                                )}
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Calculation Formula Helper */}
                <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="text-sm text-gray-700">
                    <strong>Calculation:</strong> On Truck After = On Truck Before - Deliver + Pick Up
                  </div>
                  <div className="text-xs text-gray-600 mt-1">
                    Updates happen instantly as you type • Grade changes may trigger financial warnings
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* RIGHT COLUMN - Truck Summary (3 columns) */}
          <div className="col-span-3 space-y-4">
            <Card>
              <CardHeader className="border-b border-gray-200">
                <CardTitle className="text-lg">Truck State Summary</CardTitle>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-sm text-gray-700 mb-3">After Final Stop:</h4>
                    <div className="space-y-2">
                      {truckSummary.map((summary) => {
                        const type = equipmentTypes.find((t) => t.id === summary.equipmentTypeId)!;
                        return (
                          <div key={summary.equipmentTypeId} className="flex items-center justify-between py-2 border-b border-gray-100">
                            <span className="text-sm text-gray-700">{type.shortName}:</span>
                            <span className="font-mono font-semibold text-gray-900">{summary.finalQuantity}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-sm text-gray-700 mb-3">Net Change vs Start:</h4>
                    <div className="space-y-2">
                      {truckSummary.map((summary) => {
                        const type = equipmentTypes.find((t) => t.id === summary.equipmentTypeId)!;
                        const isPositive = summary.netChange > 0;
                        const isNegative = summary.netChange < 0;

                        return (
                          <div key={summary.equipmentTypeId} className="flex items-center justify-between py-2 border-b border-gray-100">
                            <span className="text-sm text-gray-700">{type.shortName}:</span>
                            <span
                              className={`font-mono font-semibold ${
                                isPositive ? 'text-green-700' : isNegative ? 'text-red-700' : 'text-gray-500'
                              }`}
                            >
                              {isPositive && '+'}
                              {summary.netChange}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Financial Exposure */}
                  <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="text-xs font-semibold text-blue-900 mb-2">Financial Exposure</div>
                    <div className="space-y-1 text-xs text-blue-800">
                      {truckSummary
                        .filter((s) => s.netChange !== 0)
                        .map((summary) => {
                          const type = equipmentTypes.find((t) => t.id === summary.equipmentTypeId)!;
                          const value = Math.abs(summary.netChange) * (type.standardValue || 0);
                          return (
                            <div key={summary.equipmentTypeId}>
                              {type.shortName}: €{value.toFixed(2)}
                            </div>
                          );
                        })}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Other Equipment Types */}
            <Card>
              <CardHeader className="border-b border-gray-200">
                <CardTitle className="text-sm">Other Equipment Types</CardTitle>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="space-y-2">
                  {equipmentTypes
                    .filter((t) => t.id !== selectedEquipmentType)
                    .map((type) => {
                      const summary = truckSummary.find((s) => s.equipmentTypeId === type.id)!;
                      return (
                        <button
                          key={type.id}
                          onClick={() => setSelectedEquipmentType(type.id)}
                          className="w-full text-left p-3 rounded-lg border border-gray-200 hover:border-blue-500 hover:bg-blue-50 transition-colors"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-gray-900">{type.name}</span>
                            <span className="text-xs font-mono text-gray-600">
                              {summary.netChange > 0 && '+'}
                              {summary.netChange}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Bottom Feedback Panel */}
      {warnings.length > 0 && (
        <div className="bg-white border-t border-gray-200 px-6 py-4">
          <div className="max-w-7xl mx-auto">
            <h3 className="font-semibold text-sm text-gray-900 mb-3">System Feedback</h3>
            <div className="grid grid-cols-3 gap-4">
              {/* Info */}
              {warnings.filter((w) => w.type === 'info').length > 0 && (
                <div className="space-y-2">
                  {warnings
                    .filter((w) => w.type === 'info')
                    .map((warning, index) => (
                      <div key={index} className="flex items-start gap-2 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                        {getWarningIcon(warning.type)}
                        <div className="flex-1 text-sm text-blue-800">{warning.message}</div>
                      </div>
                    ))}
                </div>
              )}

              {/* Warnings */}
              {warnings.filter((w) => w.type === 'warning').length > 0 && (
                <div className="space-y-2">
                  {warnings
                    .filter((w) => w.type === 'warning')
                    .map((warning, index) => (
                      <div key={index} className="flex items-start gap-2 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                        {getWarningIcon(warning.type)}
                        <div className="flex-1 text-sm text-yellow-800">{warning.message}</div>
                      </div>
                    ))}
                </div>
              )}

              {/* Risks */}
              {warnings.filter((w) => w.type === 'risk').length > 0 && (
                <div className="space-y-2">
                  {warnings
                    .filter((w) => w.type === 'risk')
                    .map((warning, index) => (
                      <div key={index} className="flex items-start gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                        {getWarningIcon(warning.type)}
                        <div className="flex-1 text-sm text-red-800">{warning.message}</div>
                      </div>
                    ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}