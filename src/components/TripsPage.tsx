import { useState } from 'react';
import { trips, stops, palletRequirements, companies, locations } from '../lib/mockData';
import { Button } from './ui/button';
import { ArrowRight } from 'lucide-react';

interface TripsPageProps {
  navigateWithContext: (page: 'capture', context: any) => void;
}

export default function TripsPage({ navigateWithContext }: TripsPageProps) {
  const [selectedTripId, setSelectedTripId] = useState<string | null>(null);
  const [selectedStopId, setSelectedStopId] = useState<string | null>(null);

  const selectedTrip = trips.find(t => t.trip_id === selectedTripId);
  const tripStops = stops.filter(s => s.trip_id === selectedTripId);
  const tripRequirements = palletRequirements.filter(pr => pr.trip_id === selectedTripId);

  const getCompanyName = (id: string) => companies.find(c => c.company_id === id)?.name || id;
  const getLocationName = (id: string) => locations.find(l => l.location_id === id)?.name || id;

  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-gray-900 mb-2">Trips - Context Hub</h1>
        <p className="text-gray-600">Select a trip to view stops and pallet requirements, then jump to capture</p>
      </div>

      {/* Trips Table */}
      <div className="bg-white rounded-lg border border-gray-200 mb-6">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-gray-900">All Trips</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-gray-700">Trip ID</th>
                <th className="px-6 py-3 text-left text-gray-700">Shipper</th>
                <th className="px-6 py-3 text-left text-gray-700">Consignee</th>
                <th className="px-6 py-3 text-left text-gray-700">Carrier</th>
                <th className="px-6 py-3 text-left text-gray-700">Planned Date</th>
                <th className="px-6 py-3 text-left text-gray-700">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {trips.map(trip => (
                <tr
                  key={trip.trip_id}
                  onClick={() => {
                    setSelectedTripId(trip.trip_id);
                    setSelectedStopId(null);
                  }}
                  className={`cursor-pointer transition-colors ${
                    selectedTripId === trip.trip_id ? 'bg-blue-50' : 'hover:bg-gray-50'
                  }`}
                >
                  <td className="px-6 py-4 text-gray-900">{trip.trip_id}</td>
                  <td className="px-6 py-4 text-gray-700">{getCompanyName(trip.shipper_company_id)}</td>
                  <td className="px-6 py-4 text-gray-700">{getCompanyName(trip.consignee_company_id)}</td>
                  <td className="px-6 py-4 text-gray-700">{getCompanyName(trip.carrier_company_id)}</td>
                  <td className="px-6 py-4 text-gray-700">{trip.planned_date}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2 py-1 rounded text-xs ${
                      trip.status === 'COMPLETED' ? 'bg-green-100 text-green-700' :
                      trip.status === 'IN_TRANSIT' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {trip.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selectedTrip && (
        <div className="grid grid-cols-2 gap-6">
          {/* Stops */}
          <div className="bg-white rounded-lg border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-gray-900">Stops for {selectedTripId}</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-gray-700">Stop ID</th>
                    <th className="px-6 py-3 text-left text-gray-700">Sequence</th>
                    <th className="px-6 py-3 text-left text-gray-700">Type</th>
                    <th className="px-6 py-3 text-left text-gray-700">Location</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {tripStops.map(stop => (
                    <tr
                      key={stop.stop_id}
                      onClick={() => setSelectedStopId(stop.stop_id)}
                      className={`cursor-pointer transition-colors ${
                        selectedStopId === stop.stop_id ? 'bg-blue-50' : 'hover:bg-gray-50'
                      }`}
                    >
                      <td className="px-6 py-4 text-gray-900">{stop.stop_id}</td>
                      <td className="px-6 py-4 text-gray-700">{stop.sequence}</td>
                      <td className="px-6 py-4 text-gray-700">{stop.stop_type}</td>
                      <td className="px-6 py-4 text-gray-700">{getLocationName(stop.location_id)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pallet Requirements */}
          <div className="bg-white rounded-lg border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-gray-900">Pallet Requirements</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-gray-700">Stop</th>
                    <th className="px-6 py-3 text-left text-gray-700">Pallet Type</th>
                    <th className="px-6 py-3 text-left text-gray-700">Quality</th>
                    <th className="px-6 py-3 text-left text-gray-700">Qty</th>
                    <th className="px-6 py-3 text-left text-gray-700">Exchange Type</th>
                    <th className="px-6 py-3 text-left text-gray-700">Immediate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {tripRequirements.map(req => (
                    <tr key={req.req_id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-gray-900">{req.stop_id}</td>
                      <td className="px-6 py-4 text-gray-700">{req.pallet_type}</td>
                      <td className="px-6 py-4 text-gray-700">{req.quality}</td>
                      <td className="px-6 py-4 text-gray-700">{req.qty}</td>
                      <td className="px-6 py-4 text-gray-700">{req.exchange_type || '-'}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex px-2 py-1 rounded text-xs ${
                          req.immediate ? 'bg-orange-100 text-orange-700' : 'bg-gray-100 text-gray-700'
                        }`}>
                          {req.immediate ? 'Yes' : 'No'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {selectedTripId && (
        <div className="mt-6">
          <Button
            onClick={() => navigateWithContext('capture', {
              selectedTripId,
              selectedStopId,
            })}
            className="gap-2"
          >
            Open Capture with Context <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      )}
    </div>
  );
}