import { AlertCircle, Clock, Package, TrendingUp, TrendingDown, MapPin, CheckCircle, AlertTriangle, XCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { alerts, exchanges, balances } from '../lib/mockDataNew';

interface CockpitPageProps {
  userRole: 'logistics' | 'finance' | 'analyst';
  setUserRole: (role: 'logistics' | 'finance' | 'analyst') => void;
  setCurrentTab: (tab: 'cockpit' | 'bookings' | 'exchange' | 'balances' | 'analytics' | 'settings') => void;
}

export default function CockpitPage({ userRole, setUserRole, setCurrentTab }: CockpitPageProps) {
  const currentDate = new Date();
  const dateStr = currentDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  const timeStr = currentDate.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', timeZone: 'CET', timeZoneName: 'short' });

  const urgentAlerts = alerts.filter((a) => a.type === 'urgent');
  const pendingAlerts = alerts.filter((a) => a.type === 'pending');
  const reviewAlerts = alerts.filter((a) => a.type === 'review');

  const activeExchanges = exchanges.filter((e) => e.status === 'active');
  const overdueBalances = balances.filter((b) => b.status === 'overdue');

  if (userRole === 'finance') {
    return (
      <div className="p-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-gray-900 mb-1">Good morning, Roman 👋</h2>
          <p className="text-gray-600">Financial Overview • January 2026</p>
        </div>

        {/* Role Switcher (for demo) */}
        <div className="mb-6 flex gap-2">
          <Button
            variant={userRole === 'logistics' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setUserRole('logistics')}
          >
            Logistics View
          </Button>
          <Button
            variant={userRole === 'finance' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setUserRole('finance')}
          >
            Finance View
          </Button>
          <Button
            variant={userRole === 'analyst' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setUserRole('analyst')}
          >
            Analyst View
          </Button>
        </div>

        {/* Financial Summary */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">💰 FINANCIAL SUMMARY</h3>
          <div className="grid grid-cols-4 gap-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-600">Outstanding Receivables</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900">€24,500</div>
                <div className="flex items-center gap-1 mt-1 text-sm text-green-600">
                  <TrendingUp className="w-4 h-4" />
                  <span>€3.2k vs. last month</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-600">Bound Capital</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900">€156,800</div>
                <div className="flex items-center gap-1 mt-1 text-sm text-blue-600">
                  <TrendingDown className="w-4 h-4" />
                  <span>€8.5k vs. last month</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-600">PSP Charges This Month</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900">€2,340</div>
                <div className="flex items-center gap-1 mt-1 text-sm text-orange-600">
                  <TrendingUp className="w-4 h-4" />
                  <span>€340 vs. last month</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-600">Net Position</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900">€18,200</div>
                <div className="flex items-center gap-1 mt-1 text-sm text-green-600">
                  <TrendingUp className="w-4 h-4" />
                  <span>€4.1k vs. last month</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Outstanding Balances */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">⚠️ OUTSTANDING BALANCES (Priority Collections)</h3>
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-6">
                <div className="border-l-4 border-red-500 pl-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-semibold text-gray-900">🔴 Regional Transport GmbH</h4>
                      <div className="text-sm text-gray-600 mt-1 space-y-1">
                        <div>├─ Owes: 47 EUR pallets + €1,240 charges</div>
                        <div>├─ Total Value: €1,616 (incl. MwSt)</div>
                        <div>├─ Overdue: 12 days</div>
                        <div>└─ Last Contact: 8 days ago</div>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-3">
                    <Button size="sm" variant="outline" onClick={() => setCurrentTab('balances')}>
                      Generate Invoice
                    </Button>
                    <Button size="sm" variant="outline">
                      Send Reminder
                    </Button>
                    <Button size="sm" variant="outline">
                      Escalate
                    </Button>
                  </div>
                </div>

                <div className="border-l-4 border-yellow-500 pl-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-semibold text-gray-900">🟡 Carrier X GmbH</h4>
                      <div className="text-sm text-gray-600 mt-1 space-y-1">
                        <div>├─ Owes: 23 H1 pallets + €580 charges</div>
                        <div>├─ Total Value: €1,155 (incl. MwSt)</div>
                        <div>└─ Due: Tomorrow</div>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-3">
                    <Button size="sm" variant="outline" onClick={() => setCurrentTab('balances')}>
                      View Details
                    </Button>
                    <Button size="sm" variant="outline">
                      Generate Invoice
                    </Button>
                  </div>
                </div>

                <div className="border-l-4 border-green-500 pl-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-semibold text-gray-900">🟢 Supplier Nordic AB</h4>
                      <div className="text-sm text-gray-600 mt-1 space-y-1">
                        <div>├─ We Owe: 15 EUR pallets</div>
                        <div>├─ Total Value: €142.80 (incl. MwSt)</div>
                        <div>└─ Payment Scheduled: Jan 30</div>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-3">
                    <Button size="sm" variant="outline" onClick={() => setCurrentTab('balances')}>
                      View Details
                    </Button>
                    <Button size="sm" variant="outline">
                      Process Payment
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Bound Capital Analysis */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">🔒 BOUND CAPITAL ANALYSIS</h3>
          <Card>
            <CardContent className="pt-6">
              <div className="text-lg font-semibold text-gray-900 mb-4">
                Capital tied up in circulating pallets: €156,800
              </div>

              <div className="space-y-3 mb-6">
                <div className="text-sm font-medium text-gray-700">Breakdown by Type:</div>
                <div className="text-sm text-gray-600 space-y-1 pl-4">
                  <div>├─ EUR Pallets: 12,450 units × €8 = €99,600</div>
                  <div>├─ H1 Plastic: 1,850 units × €25 = €46,250</div>
                  <div>└─ Grid Boxes: 32 units × €350 = €11,200</div>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <div className="text-sm font-medium text-gray-700">By Location:</div>
                <div className="text-sm text-gray-600 space-y-1 pl-4">
                  <div>├─ In Transit: €42,300 (27%)</div>
                  <div>├─ At Partners: €98,200 (63%)</div>
                  <div>└─ At Depots: €16,300 (10%)</div>
                </div>
              </div>

              <div className="flex items-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-gray-600">📊 Turnover Rate:</span>
                  <span className="font-semibold">18.5 days avg.</span>
                  <span className="text-green-600">(↓ 2.1 days)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-gray-600">🎯 Target:</span>
                  <span className="font-semibold">&lt;15 days</span>
                </div>
              </div>

              <div className="flex gap-2 mt-6">
                <Button size="sm" variant="outline">
                  Optimize Circulation
                </Button>
                <Button size="sm" variant="outline" onClick={() => setCurrentTab('analytics')}>
                  View Details
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* PSP Charges */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">💳 PSP CHARGES BREAKDOWN (January 2026)</h3>
          <Card>
            <CardContent className="pt-6">
              <div className="text-lg font-semibold text-gray-900 mb-4">
                Total PSP Costs: €2,340 <span className="text-orange-600 text-sm">(↑ €340 vs. December)</span>
              </div>

              <div className="space-y-3 mb-6">
                <div className="text-sm font-medium text-gray-700">By Service Provider:</div>
                <div className="text-sm text-gray-600 space-y-1 pl-4">
                  <div>├─ DHL Freight: €1,240 (890 pallets moved)</div>
                  <div>├─ DB Schenker: €780 (520 pallets moved)</div>
                  <div>└─ Regional Carriers: €320 (180 pallets moved)</div>
                </div>
              </div>

              <div className="text-sm mb-6">
                <span className="text-gray-600">Avg. Cost per Movement:</span>{' '}
                <span className="font-semibold">€1.47</span>{' '}
                <span className="text-orange-600">(↑ €0.12)</span>
              </div>

              <div className="flex gap-2">
                <Button size="sm" variant="outline">
                  Export Report
                </Button>
                <Button size="sm" variant="outline" onClick={() => setCurrentTab('analytics')}>
                  Analyze by Route
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Invoicing Status */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">🧾 INVOICING STATUS</h3>
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-2 text-sm text-gray-600 mb-6">
                <div>├─ Ready to Invoice: 12 transactions (€4,280)</div>
                <div>├─ Invoiced (Pending Payment): 8 (€6,450)</div>
                <div>└─ Paid This Month: 45 (€28,900)</div>
              </div>

              <div className="flex gap-2">
                <Button size="sm" variant="outline">
                  Generate Batch Invoices
                </Button>
                <Button size="sm" variant="outline" onClick={() => setCurrentTab('balances')}>
                  View All
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Logistics Manager View (default)
  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-gray-900 mb-1">Good morning, Roman 👋</h2>
        <p className="text-gray-600">
          {dateStr} • {timeStr}
        </p>
      </div>

      {/* Role Switcher (for demo) */}
      <div className="mb-6 flex gap-2">
        <Button
          variant={userRole === 'logistics' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setUserRole('logistics')}
        >
          Logistics View
        </Button>
        <Button
          variant={userRole === 'finance' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setUserRole('finance')}
        >
          Finance View
        </Button>
        <Button
          variant={userRole === 'analyst' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setUserRole('analyst')}
        >
          Analyst View
        </Button>
      </div>

      {/* Requires Attention */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          ⚠️ REQUIRES ATTENTION ({urgentAlerts.length + pendingAlerts.length + reviewAlerts.length})
        </h3>
        <Card>
          <CardContent className="pt-6">
            {/* Urgent Alerts */}
            {urgentAlerts.length > 0 && (
              <div className="mb-6">
                <h4 className="text-red-700 font-semibold mb-3">🔴 URGENT: {urgentAlerts.length} Missing Confirmations</h4>
                <div className="space-y-4">
                  {urgentAlerts.map((alert) => (
                    <div key={alert.id} className="border-l-4 border-red-500 pl-4">
                      <div className="text-sm font-medium text-gray-900">{alert.title}</div>
                      <div className="text-sm text-gray-600 mt-1">{alert.description}</div>
                      {alert.details.map((detail, idx) => (
                        <div key={idx} className="text-sm text-gray-500 mt-0.5">
                          {detail}
                        </div>
                      ))}
                      <div className="flex gap-2 mt-2">
                        {alert.actions.map((action, idx) => (
                          <Button
                            key={idx}
                            size="sm"
                            variant="outline"
                            onClick={() => alert.relatedExchangeId && setCurrentTab('exchange')}
                          >
                            {action}
                          </Button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Pending Alerts */}
            {pendingAlerts.length > 0 && (
              <div className="mb-6">
                <h4 className="text-yellow-700 font-semibold mb-3">🟡 PENDING: {pendingAlerts.length} Carrier Challenges</h4>
                <div className="space-y-4">
                  {pendingAlerts.map((alert) => (
                    <div key={alert.id} className="border-l-4 border-yellow-500 pl-4">
                      <div className="text-sm font-medium text-gray-900">{alert.title}</div>
                      <div className="text-sm text-gray-600 mt-1">{alert.description}</div>
                      {alert.details.map((detail, idx) => (
                        <div key={idx} className="text-sm text-gray-500 mt-0.5">
                          {detail}
                        </div>
                      ))}
                      <div className="flex gap-2 mt-2">
                        {alert.actions.map((action, idx) => (
                          <Button
                            key={idx}
                            size="sm"
                            variant="outline"
                            onClick={() => alert.relatedExchangeId && setCurrentTab('exchange')}
                          >
                            {action}
                          </Button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Review Alerts */}
            {reviewAlerts.length > 0 && (
              <div>
                <h4 className="text-orange-700 font-semibold mb-3">🟠 REVIEW: {reviewAlerts.length} Quality Downgrade</h4>
                <div className="space-y-4">
                  {reviewAlerts.map((alert) => (
                    <div key={alert.id} className="border-l-4 border-orange-500 pl-4">
                      <div className="text-sm font-medium text-gray-900">{alert.title}</div>
                      <div className="text-sm text-gray-600 mt-1">{alert.description}</div>
                      <div className="flex gap-2 mt-2">
                        {alert.actions.map((action, idx) => (
                          <Button key={idx} size="sm" variant="outline">
                            {action}
                          </Button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Today's Operations */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">📊 TODAY'S OPERATIONS</h3>
        <div className="grid grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Exchanges Today</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">24</div>
              <div className="flex items-center gap-1 mt-1 text-sm text-green-600">
                <TrendingUp className="w-4 h-4" />
                <span>8% vs. yesterday</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">In Transit Right Now</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">12</div>
              <div className="flex items-center gap-1 mt-1 text-sm text-red-600">
                <TrendingDown className="w-4 h-4" />
                <span>2 vs. yesterday</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Completed Today</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">18</div>
              <div className="flex items-center gap-1 mt-1 text-sm text-green-600">
                <TrendingUp className="w-4 h-4" />
                <span>12% vs. yesterday</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Issues Today</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">3</div>
              <div className="flex items-center gap-1 mt-1 text-sm text-green-600">
                <TrendingDown className="w-4 h-4" />
                <span>1 vs. yesterday</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Active Transports */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">🚛 ACTIVE TRANSPORTS ({activeExchanges.length} in progress)</h3>
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-6">
              {activeExchanges.map((exchange) => {
                const origin = exchange.nodes.find((n) => n.type === 'origin');
                const destination = exchange.nodes.find((n) => n.type === 'destination');
                const currentTransport = exchange.transports[0];

                return (
                  <div key={exchange.id} className="border-b border-gray-200 last:border-0 pb-6 last:pb-0">
                    <div className="grid grid-cols-6 gap-4 text-sm">
                      <div>
                        <div className="text-gray-500 text-xs mb-1">From</div>
                        <div className="font-medium text-gray-900">{origin?.facilityName}</div>
                      </div>
                      <div>
                        <div className="text-gray-500 text-xs mb-1">To</div>
                        <div className="font-medium text-gray-900">{destination?.facilityName}</div>
                      </div>
                      <div>
                        <div className="text-gray-500 text-xs mb-1">Carrier</div>
                        <div className="font-medium text-gray-900">{currentTransport.carrierName}</div>
                      </div>
                      <div>
                        <div className="text-gray-500 text-xs mb-1">Status</div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4 text-blue-500" />
                          <span className="text-blue-700">En route</span>
                        </div>
                      </div>
                      <div>
                        <div className="text-gray-500 text-xs mb-1">ETA</div>
                        <div className="font-medium text-gray-900">
                          {currentTransport.eta} <span className="text-green-600">(on time)</span>
                        </div>
                      </div>
                    </div>
                    <div className="mt-2 text-sm text-gray-600">
                      {exchange.expectedPallets.quantity} {exchange.expectedPallets.type}, Grade{' '}
                      {exchange.expectedPallets.grade}
                    </div>
                    {currentTransport.currentLocation && (
                      <div className="mt-1 text-sm text-gray-500 flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {currentTransport.currentLocation}
                      </div>
                    )}
                    <div className="flex gap-2 mt-3">
                      <Button size="sm" variant="outline" onClick={() => setCurrentTab('exchange')}>
                        Track
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => setCurrentTab('exchange')}>
                        View Details
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Overdue Returns */}
      {overdueBalances.length > 0 && (
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            ⏰ OVERDUE RETURNS ({overdueBalances.length} items)
          </h3>
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-4">
                {overdueBalances.map((balance) => (
                  <div key={balance.companyId} className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-gray-900">{balance.companyName}</div>
                      <div className="text-sm text-gray-600 mt-1">
                        {balance.eurPallets !== 0 && `EUR Pallet ${Math.abs(balance.eurPallets)}`}
                        {balance.h1Pallets !== 0 && ` • H1 Plastic ${Math.abs(balance.h1Pallets)}`}
                      </div>
                      <div className="text-sm text-red-600 mt-1">{balance.daysOverdue} days overdue</div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        Send Notice
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => setCurrentTab('balances')}>
                        View History
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-3">
        <Button variant="outline">🔄 Refresh</Button>
        <Button variant="outline" onClick={() => setCurrentTab('analytics')}>
          📊 Full Analytics
        </Button>
        <Button onClick={() => setCurrentTab('bookings')}>➕ New Booking</Button>
      </div>
    </div>
  );
}
