import { CheckCircle, Clock, AlertTriangle, MapPin, FileText, Camera, User, Package, Truck } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { exchanges } from '../lib/mockDataNew';

interface ExchangePageProps {
  setCurrentTab: (tab: 'cockpit' | 'bookings' | 'exchange' | 'balances' | 'analytics' | 'settings') => void;
}

export default function ExchangePage({ setCurrentTab }: ExchangePageProps) {
  const activeExchanges = exchanges.filter((e) => e.status === 'active');
  const completedExchanges = exchanges.filter((e) => e.status === 'pending-confirmation');
  const discrepancyExchanges = exchanges.filter((e) => e.status === 'discrepancy');

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'in-progress':
        return <Clock className="w-5 h-5 text-blue-500" />;
      case 'pending':
        return <div className="w-5 h-5 border-2 border-gray-300 rounded-full" />;
      case 'delayed':
        return <AlertTriangle className="w-5 h-5 text-orange-500" />;
      default:
        return <div className="w-5 h-5 border-2 border-gray-300 rounded-full" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-100 text-green-700">✅ Confirmed</Badge>;
      case 'in-progress':
        return <Badge className="bg-blue-100 text-blue-700">⏳ En route</Badge>;
      case 'pending':
        return <Badge className="bg-gray-100 text-gray-700">⏹️ Expected</Badge>;
      case 'delayed':
        return <Badge className="bg-orange-100 text-orange-700">⚠️ Delayed</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-700">Pending</Badge>;
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold text-gray-900">Exchange Flow Tracking</h2>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            All Active ▼
          </Button>
          <Button variant="outline" size="sm">
            Date Range ▼
          </Button>
          <Button variant="outline" size="sm">
            Player ▼
          </Button>
          <Button variant="outline" size="sm">
            Search
          </Button>
        </div>
      </div>

      {/* Active Exchanges */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">ACTIVE EXCHANGES ({activeExchanges.length} in progress)</h3>

        <div className="space-y-6">
          {activeExchanges.map((exchange) => {
            const origin = exchange.nodes.find((n) => n.type === 'origin');
            const destination = exchange.nodes.find((n) => n.type === 'destination');
            const handoff = exchange.nodes.find((n) => n.type === 'handoff');

            return (
              <Card key={exchange.id}>
                <CardContent className="pt-6">
                  {/* Exchange Header */}
                  <div className="mb-6">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900">
                          Exchange #{exchange.id} • {origin?.facilityName} → {exchange.transports.map((t) => t.carrierName).join(' → ')} →{' '}
                          {destination?.facilityName}
                        </h4>
                        <p className="text-sm text-gray-600 mt-1">
                          {exchange.expectedPallets.quantity} {exchange.expectedPallets.type}, Grade {exchange.expectedPallets.grade} •
                          Created: {new Date(exchange.createdAt).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Custody Flow */}
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h5 className="font-semibold text-gray-900 mb-4">CUSTODY FLOW (Live Tracking)</h5>

                    <div className="space-y-6">
                      {/* Origin Node */}
                      {origin && (
                        <div>
                          <div className="flex items-start gap-3">
                            {getStatusIcon(origin.status)}
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <span className="font-semibold text-gray-900">[1] {origin.facilityName}</span>
                                {getStatusBadge(origin.status)}
                              </div>

                              <div className="ml-8 space-y-1 text-sm text-gray-600">
                                <div className="flex items-center gap-2">
                                  └─ Loaded: {origin.actualTime} ({origin.status === 'completed' ? '✓ Confirmed' : 'Pending'})
                                </div>
                                <div className="ml-5 flex items-center gap-2">
                                  <Package className="w-3 h-3" />
                                  {exchange.expectedPallets.quantity} {exchange.expectedPallets.type} Grade {exchange.expectedPallets.grade} verified
                                </div>
                                <div className="ml-5 flex items-center gap-2">
                                  <User className="w-3 h-3" />
                                  {origin.contact} ({origin.facilityName.split(' ')[0]})
                                </div>
                                {origin.documents && (
                                  <div className="ml-5 flex items-center gap-2">
                                    <FileText className="w-3 h-3" />
                                    {origin.documents.join(', ')}
                                  </div>
                                )}
                                {origin.actualTime && <div className="ml-5 text-gray-500">🕐 {origin.actualTime}</div>}
                              </div>
                            </div>
                          </div>

                          {/* Transport Leg 1 */}
                          {exchange.transports[0] && (
                            <div className="ml-3 my-4 border-l-2 border-blue-300 pl-6">
                              <div className="flex items-center gap-2 mb-2">
                                <Truck className="w-4 h-4 text-blue-600" />
                                <span className="font-semibold text-blue-900">
                                  🚛 {exchange.transports[0].carrierName}{' '}
                                  {exchange.transports.length > 1 ? '(Primary Carrier)' : '(Direct)'}
                                </span>
                              </div>
                              <div className="space-y-1 text-sm text-gray-600">
                                {exchange.transports[0].bolNumber && (
                                  <div>BOL #{exchange.transports[0].bolNumber}</div>
                                )}
                                {exchange.transports[0].currentLocation && (
                                  <div className="flex items-center gap-1">
                                    <MapPin className="w-3 h-3" />
                                    Currently: {exchange.transports[0].currentLocation}
                                  </div>
                                )}
                                {exchange.transports[0].eta && (
                                  <div>⏰ ETA {handoff ? handoff.facilityName.split(' ')[0] : destination?.facilityName.split(' ')[0]}: {exchange.transports[0].eta} (on time)</div>
                                )}
                              </div>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Handoff Node */}
                      {handoff && (
                        <div>
                          <div className="flex items-start gap-3">
                            {getStatusIcon(handoff.status)}
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <span className="font-semibold text-gray-900">[2] {handoff.facilityName} (HANDOFF)</span>
                                {getStatusBadge(handoff.status)}
                              </div>

                              <div className="ml-8 space-y-1 text-sm text-gray-600">
                                <div>└─ Expected: {handoff.expectedTime} (in 45 minutes)</div>
                                <div className="ml-5 flex items-center gap-2">
                                  <Package className="w-3 h-3" />
                                  {exchange.expectedPallets.quantity} {exchange.expectedPallets.type} Grade {exchange.expectedPallets.grade} expected
                                </div>
                                <div className="ml-5 flex items-center gap-2">
                                  <User className="w-3 h-3" />
                                  {handoff.contact} ({handoff.facilityName.split(' ')[0]}) awaiting
                                </div>
                                {handoff.requiresPhotos && (
                                  <div className="ml-5 flex items-center gap-2">
                                    <Camera className="w-3 h-3" />
                                    Photo verification required
                                  </div>
                                )}
                                <div className="ml-5 text-blue-600">🔔 Alert sent to both parties</div>
                              </div>
                            </div>
                          </div>

                          {/* Transport Leg 2 */}
                          {exchange.transports[1] && (
                            <div className="ml-3 my-4 border-l-2 border-blue-300 pl-6">
                              <div className="flex items-center gap-2 mb-2">
                                <Truck className="w-4 h-4 text-blue-600" />
                                <span className="font-semibold text-blue-900">🚛 {exchange.transports[1].carrierName} (Subcontractor)</span>
                              </div>
                              <div className="space-y-1 text-sm text-gray-600">
                                <div>Will be assigned after handoff</div>
                                <div>⏰ Est. pickup: 11:00</div>
                              </div>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Destination Node */}
                      {destination && (
                        <div>
                          <div className="flex items-start gap-3">
                            {getStatusIcon(destination.status)}
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <span className="font-semibold text-gray-900">
                                  [{handoff ? '3' : '2'}] {destination.facilityName}
                                </span>
                                {getStatusBadge(destination.status)}
                              </div>

                              <div className="ml-8 space-y-1 text-sm text-gray-600">
                                <div>└─ Expected: {destination.expectedTime}</div>
                                <div className="ml-5 flex items-center gap-2">
                                  <Package className="w-3 h-3" />
                                  {exchange.expectedPallets.quantity} {exchange.expectedPallets.type} Grade {exchange.expectedPallets.grade} expected
                                </div>
                                <div className="ml-5 flex items-center gap-2">
                                  <User className="w-3 h-3" />
                                  {destination.contact} ({destination.facilityName.split(' ')[0]})
                                </div>
                                {destination.status === 'pending' && (
                                  <div className="ml-5 text-blue-600">✓ Unloading bay reserved</div>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Player Roles & Expected vs Actual */}
                  <div className="grid grid-cols-2 gap-6 mt-6">
                    <div>
                      <h6 className="font-semibold text-gray-900 mb-2 text-sm">PLAYER ROLES:</h6>
                      <div className="text-sm text-gray-600 space-y-1">
                        <div>
                          🏭 Facilities: {origin?.facilityName.split(' ')[0]} (Shipper), {destination?.facilityName.split(' ')[0]} (Receiver)
                        </div>
                        <div>
                          🚚 Carriers: {exchange.transports.map((t, idx) => `${t.carrierName} (${idx === 0 ? 'Primary' : 'Sub'})`).join(', ')}
                        </div>
                        <div>💰 PSP Charges: {exchange.transports.map((t) => `${t.carrierName} €${t.pspCharge}`).join(', ')}</div>
                      </div>
                    </div>

                    <div>
                      <h6 className="font-semibold text-gray-900 mb-2 text-sm">EXPECTED vs. ACTUAL:</h6>
                      <div className="text-sm text-gray-600 space-y-1">
                        <div className="flex items-center gap-2">
                          ├─ At {origin?.facilityName.split(' ')[0]}: Expected {exchange.expectedPallets.quantity} Grade{' '}
                          {exchange.expectedPallets.grade} → Actual {exchange.expectedPallets.quantity} Grade {exchange.expectedPallets.grade}{' '}
                          <span className="text-green-600">✓</span>
                        </div>
                        <div>├─ At Handoff: Expected {exchange.expectedPallets.quantity} Grade {exchange.expectedPallets.grade} → Pending...</div>
                        <div>└─ At Delivery: Expected {exchange.expectedPallets.quantity} Grade {exchange.expectedPallets.grade} → Pending...</div>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2 mt-6">
                    <Button size="sm" variant="outline">
                      View Full Details
                    </Button>
                    <Button size="sm" variant="outline">
                      Track on Map
                    </Button>
                    <Button size="sm" variant="outline">
                      Contact Parties
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Completed/Pending Confirmation */}
      {completedExchanges.length > 0 && (
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">PENDING CONFIRMATION</h3>
          <div className="space-y-4">
            {completedExchanges.map((exchange) => {
              const origin = exchange.nodes.find((n) => n.type === 'origin');
              const destination = exchange.nodes.find((n) => n.type === 'destination');

              return (
                <Card key={exchange.id}>
                  <CardContent className="pt-6">
                    <div className="mb-4">
                      <h4 className="text-lg font-semibold text-gray-900">
                        Exchange #{exchange.id} • {origin?.facilityName} → {exchange.transports[0].carrierName} → {destination?.facilityName}
                      </h4>
                      <p className="text-sm text-gray-600 mt-1">
                        {exchange.expectedPallets.quantity} {exchange.expectedPallets.type}, Grade {exchange.expectedPallets.grade} • Created:{' '}
                        {new Date(exchange.createdAt).toLocaleString()}
                      </p>
                    </div>

                    <div className="bg-gray-50 rounded-lg p-4 mb-4">
                      <div className="space-y-3">
                        <div className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                          <div className="flex-1">
                            <div className="font-semibold text-gray-900">[1] {origin?.facilityName}</div>
                            <div className="text-sm text-gray-600 mt-1">└─ Loaded: {origin?.actualTime} (✓ Confirmed)</div>
                          </div>
                        </div>

                        <div className="ml-3 border-l-2 border-gray-300 pl-6 py-2 text-sm text-gray-600">
                          ↓ 🚛 {exchange.transports[0].carrierName} (Direct)
                        </div>

                        <div className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                          <div className="flex-1">
                            <div className="font-semibold text-gray-900">[2] {destination?.facilityName}</div>
                            <div className="text-sm text-gray-600 mt-1 space-y-1">
                              <div>└─ Delivered: {destination?.actualTime} (✓ Received)</div>
                              <div className="ml-5 flex items-center gap-2">
                                <Package className="w-3 h-3" />
                                {exchange.actualPallets?.quantity} {exchange.actualPallets?.type} Grade {exchange.actualPallets?.grade} confirmed
                              </div>
                              <div className="ml-5 flex items-center gap-2">
                                <User className="w-3 h-3" />
                                {destination?.contact}
                              </div>
                              {destination?.documents && (
                                <div className="ml-5 flex items-center gap-2">
                                  <FileText className="w-3 h-3" />
                                  {destination.documents.join(' • ')}
                                </div>
                              )}
                              <div className="ml-5 text-gray-500">⏰ 25 minutes ago</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-4">
                      <div className="text-sm text-yellow-900">
                        ⚠️ <span className="font-semibold">AWAITING:</span> Finance confirmation (PSP charge)
                      </div>
                      <div className="text-sm text-yellow-800 mt-1">
                        Carrier X charge: €{exchange.transports[0].pspCharge} • BMW to approve
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button size="sm">Approve & Close</Button>
                      <Button size="sm" variant="outline">
                        Review Documents
                      </Button>
                      <Button size="sm" variant="outline">
                        Dispute
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* Discrepancies */}
      {discrepancyExchanges.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">DISCREPANCIES DETECTED</h3>
          <div className="space-y-4">
            {discrepancyExchanges.map((exchange) => {
              const origin = exchange.nodes.find((n) => n.type === 'origin');
              const destination = exchange.nodes.find((n) => n.type === 'destination');

              return (
                <Card key={exchange.id} className="border-red-200">
                  <CardContent className="pt-6">
                    <div className="mb-4">
                      <h4 className="text-lg font-semibold text-gray-900">
                        Exchange #{exchange.id} • {origin?.facilityName} → {destination?.facilityName} (DISCREPANCY!)
                      </h4>
                      <p className="text-sm text-red-600 mt-1">
                        Expected {exchange.expectedPallets.quantity} {exchange.expectedPallets.type} Grade {exchange.expectedPallets.grade} •
                        Actual {exchange.actualPallets?.quantity} {exchange.actualPallets?.type} Grade {exchange.actualPallets?.grade}
                      </p>
                    </div>

                    <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
                      <h5 className="font-semibold text-red-900 mb-3">⚠️ DISCREPANCY DETECTED</h5>

                      <div className="space-y-2 text-sm mb-4">
                        <div className="text-red-800">
                          <span className="font-semibold">Quantity:</span> {exchange.discrepancy?.quantityDiff} pallets (missing)
                        </div>
                        {exchange.discrepancy?.qualityDowngrade && (
                          <div className="text-red-800">
                            <span className="font-semibold">Quality:</span> Grade {exchange.expectedPallets.grade} → Grade{' '}
                            {exchange.actualPallets?.grade} (downgrade)
                          </div>
                        )}
                      </div>

                      <div className="space-y-2 text-sm mb-4">
                        <div className="text-red-900">
                          <span className="font-semibold">Custody at Time of Loss:</span>
                        </div>
                        <div className="flex items-center gap-2 text-red-800">
                          <Truck className="w-4 h-4" />
                          {exchange.discrepancy?.liableParty} (liable)
                        </div>
                      </div>

                      <div className="space-y-2 text-sm mb-4">
                        <div className="text-red-900">
                          <span className="font-semibold">Financial Impact:</span>
                        </div>
                        <div className="text-red-800 space-y-1">
                          <div>
                            • {Math.abs(exchange.discrepancy?.quantityDiff || 0)} missing pallets: €
                            {(Math.abs(exchange.discrepancy?.quantityDiff || 0) * 8).toFixed(2)}
                          </div>
                          {exchange.discrepancy?.qualityDowngrade && <div>• Quality penalty: €6.00</div>}
                          <div className="font-semibold">
                            • Total: €{exchange.discrepancy?.financialImpact.toFixed(2)} (incl. MwSt)
                          </div>
                        </div>
                      </div>

                      <div className="bg-white rounded p-3 text-sm">
                        <div className="text-blue-900">
                          🤖 <span className="font-semibold">AI Analysis:</span> {exchange.discrepancy?.liableParty} responsible
                        </div>
                        <div className="text-blue-800 mt-1">Confidence: 98%</div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button size="sm">Review AI Analysis</Button>
                      <Button size="sm" variant="outline" onClick={() => setCurrentTab('balances')}>
                        Generate Charge
                      </Button>
                      <Button size="sm" variant="outline">
                        Dispute
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      <div className="flex gap-3 mt-8">
        <Button variant="outline">Refresh</Button>
        <Button variant="outline">Export All</Button>
        <Button variant="outline">View Completed</Button>
        <Button variant="outline">View Disputed</Button>
      </div>
    </div>
  );
}
