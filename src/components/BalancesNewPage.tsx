import { TrendingUp, Building2, Truck, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { balances } from '../lib/mockDataNew';

export default function BalancesNewPage() {
  const totalCirculation = {
    eurPallets: 12450,
    h1Pallets: 1850,
    gridBoxes: 32,
    totalValue: 156800,
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'owes-us':
        return <Badge className="bg-green-100 text-green-700">Owes Us</Badge>;
      case 'we-owe':
        return <Badge className="bg-blue-100 text-blue-700">We Owe</Badge>;
      case 'overdue':
        return <Badge className="bg-red-100 text-red-700">Overdue</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-700">Balanced</Badge>;
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <h2 className="text-2xl font-semibold text-gray-900 mb-6">Financial Balances & Reconciliation</h2>

      {/* Net Position Overview */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">NET POSITION OVERVIEW</h3>
        <Card>
          <CardContent className="pt-6">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-semibold text-sm text-gray-700">Company</th>
                    <th className="text-right py-3 px-4 font-semibold text-sm text-gray-700">EUR Pallet</th>
                    <th className="text-right py-3 px-4 font-semibold text-sm text-gray-700">H1 Plastic</th>
                    <th className="text-right py-3 px-4 font-semibold text-sm text-gray-700">Grid Box</th>
                    <th className="text-right py-3 px-4 font-semibold text-sm text-gray-700">Value (EUR)</th>
                    <th className="text-center py-3 px-4 font-semibold text-sm text-gray-700">Status</th>
                    <th className="text-right py-3 px-4 font-semibold text-sm text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {balances.map((balance) => {
                    const isPositive = balance.totalValue > 0;
                    const isOverdue = balance.status === 'overdue';
                    const Icon = balance.companyType === 'facility' ? Building2 : Truck;

                    return (
                      <tr key={balance.companyId} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-2">
                            <Icon className="w-4 h-4 text-gray-500" />
                            <span className="font-medium text-gray-900">{balance.companyName}</span>
                          </div>
                        </td>
                        <td className={`text-right py-4 px-4 ${isPositive ? 'text-green-700' : 'text-red-700'} font-medium`}>
                          {balance.eurPallets > 0 ? '+' : ''}
                          {balance.eurPallets}
                        </td>
                        <td className={`text-right py-4 px-4 ${isPositive ? 'text-green-700' : 'text-red-700'} font-medium`}>
                          {balance.h1Pallets > 0 ? '+' : ''}
                          {balance.h1Pallets}
                        </td>
                        <td className={`text-right py-4 px-4 ${isPositive ? 'text-green-700' : 'text-red-700'} font-medium`}>
                          {balance.gridBoxes > 0 ? '+' : ''}
                          {balance.gridBoxes}
                        </td>
                        <td className={`text-right py-4 px-4 font-semibold ${isPositive ? 'text-green-700' : 'text-red-700'}`}>
                          {isPositive ? '+' : ''}€{balance.totalValue.toLocaleString()}
                        </td>
                        <td className="text-center py-4 px-4">
                          {getStatusBadge(balance.status)}
                          {isOverdue && (
                            <div className="text-xs text-red-600 mt-1">
                              <AlertCircle className="w-3 h-3 inline mr-1" />
                              {balance.daysOverdue} days overdue
                            </div>
                          )}
                        </td>
                        <td className="text-right py-4 px-4">
                          <Button size="sm" variant="outline">
                            View Details
                          </Button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
                <tfoot className="bg-gray-50">
                  <tr>
                    <td colSpan={1} className="py-4 px-4 font-semibold text-gray-900">
                      Total in Circulation
                    </td>
                    <td className="text-right py-4 px-4 font-semibold text-gray-900">{totalCirculation.eurPallets.toLocaleString()}</td>
                    <td className="text-right py-4 px-4 font-semibold text-gray-900">{totalCirculation.h1Pallets.toLocaleString()}</td>
                    <td className="text-right py-4 px-4 font-semibold text-gray-900">{totalCirculation.gridBoxes}</td>
                    <td className="text-right py-4 px-4 font-semibold text-gray-900">€{totalCirculation.totalValue.toLocaleString()}</td>
                    <td colSpan={2} className="text-right py-4 px-4 text-sm text-gray-600">(bound capital)</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed View: BMW AG (Example) */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">DETAILED VIEW: BMW AG</h3>
        <Card>
          <CardContent className="pt-6">
            <div className="mb-6">
              <div className="text-lg font-semibold text-gray-900 mb-1">Current Position: +150 EUR pallets, +20 H1 pallets</div>
              <div className="text-sm text-gray-600">Value: +€2,300</div>
            </div>

            <div className="mb-6">
              <h4 className="font-semibold text-gray-900 mb-3">BREAKDOWN BY PARTY:</h4>

              <div className="space-y-4">
                {/* Dachser */}
                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="grid grid-cols-5 gap-4 mb-3">
                    <div>
                      <div className="text-sm text-gray-500 mb-1">Counterparty</div>
                      <div className="font-medium text-gray-900">Dachser SE</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-500 mb-1">EUR</div>
                      <div className="font-medium text-green-700">+80</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-500 mb-1">H1</div>
                      <div className="font-medium text-green-700">+10</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-500 mb-1">Value</div>
                      <div className="font-medium text-green-700">€950</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-500 mb-1">Status</div>
                      <Badge className="bg-green-100 text-green-700">Open</Badge>
                    </div>
                  </div>
                  <div className="text-sm text-gray-600 space-y-1 mb-3">
                    <div>Last Exchange: 2 days ago</div>
                    <div>Next Settlement: Jan 30</div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">
                      View Transactions
                    </Button>
                    <Button size="sm" variant="outline">
                      Request Payment
                    </Button>
                  </div>
                </div>

                {/* Supplier Nordic */}
                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="grid grid-cols-5 gap-4 mb-3">
                    <div>
                      <div className="text-sm text-gray-500 mb-1">Counterparty</div>
                      <div className="font-medium text-gray-900">Supplier Nordic</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-500 mb-1">EUR</div>
                      <div className="font-medium text-green-700">+45</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-500 mb-1">H1</div>
                      <div className="font-medium text-green-700">+5</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-500 mb-1">Value</div>
                      <div className="font-medium text-green-700">€570</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-500 mb-1">Status</div>
                      <Badge className="bg-green-100 text-green-700">Open</Badge>
                    </div>
                  </div>
                  <div className="text-sm text-gray-600 space-y-1 mb-3">
                    <div>Last Exchange: 5 days ago</div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">
                      View Transactions
                    </Button>
                    <Button size="sm" variant="outline">
                      Request Payment
                    </Button>
                  </div>
                </div>

                {/* Regional Transport - Overdue */}
                <div className="border border-red-200 rounded-lg p-4 bg-red-50">
                  <div className="grid grid-cols-5 gap-4 mb-3">
                    <div>
                      <div className="text-sm text-gray-500 mb-1">Counterparty</div>
                      <div className="font-medium text-gray-900">Regional Transport</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-500 mb-1">EUR</div>
                      <div className="font-medium text-green-700">+25</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-500 mb-1">H1</div>
                      <div className="font-medium text-green-700">+5</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-500 mb-1">Value</div>
                      <div className="font-medium text-green-700">€780</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-500 mb-1">Status</div>
                      <Badge className="bg-red-100 text-red-700">Overdue</Badge>
                    </div>
                  </div>
                  <div className="text-sm text-red-600 space-y-1 mb-3">
                    <div className="flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      8 days overdue
                    </div>
                    <div>Last Contact: 3 days ago</div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm">Send Escalation</Button>
                    <Button size="sm" variant="outline">
                      Legal Action
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            <div className="mb-6">
              <h4 className="font-semibold text-gray-900 mb-3">TRANSACTION HISTORY (Last 30 Days):</h4>
              <div className="space-y-2 text-sm text-gray-600">
                <div>├─ Jan 22: +25 EUR from Dachser (#3421)</div>
                <div>├─ Jan 21: +30 H1 from Supplier Nordic (#3418)</div>
                <div>├─ Jan 20: -15 EUR to Customer A (#3415)</div>
                <div>├─ Jan 19: +20 EUR from Carrier X (#3412)</div>
                <div>└─ ... (47 more transactions)</div>
              </div>
            </div>

            <div className="mb-6">
              <h4 className="font-semibold text-gray-900 mb-3">PSP CHARGES (Associated):</h4>
              <div className="space-y-2 text-sm text-gray-600">
                <div>├─ Dachser deliveries: €1,240 (paid)</div>
                <div>├─ Regional Transport: €580 (pending)</div>
                <div>└─ Total PSP Jan 2026: €1,820</div>
              </div>
            </div>

            <div className="flex gap-2">
              <Button size="sm" variant="outline">
                Export Statement
              </Button>
              <Button size="sm" variant="outline">
                Reconcile All
              </Button>
              <Button size="sm" variant="outline">
                Schedule Payment
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Reconciliation Queue */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">RECONCILIATION QUEUE (3 items need review)</h3>
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-6">
              {/* Dispute 1 */}
              <div className="border-l-4 border-yellow-500 pl-4">
                <div className="font-semibold text-gray-900 mb-2">1. Regional Transport - Quantity Dispute</div>
                <div className="text-sm text-gray-600 space-y-1 mb-3">
                  <div>Claims: Received 25, system shows 23</div>
                  <div>Evidence: POD with signature for 25</div>
                  <div className="text-blue-700">🤖 AI Review: 87% confidence carrier is correct</div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    Review
                  </Button>
                  <Button size="sm" variant="outline">
                    Accept
                  </Button>
                  <Button size="sm" variant="outline">
                    Counter-Challenge
                  </Button>
                </div>
              </div>

              {/* Dispute 2 */}
              <div className="border-l-4 border-yellow-500 pl-4">
                <div className="font-semibold text-gray-900 mb-2">2. Carrier X - PSP Charge Discrepancy</div>
                <div className="text-sm text-gray-600 space-y-1 mb-3">
                  <div>Charged: €420 • Agreed Rate: €380</div>
                  <div>Reason: "Waiting time at loading dock"</div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    Review
                  </Button>
                  <Button size="sm" variant="outline">
                    Approve
                  </Button>
                  <Button size="sm" variant="outline">
                    Dispute
                  </Button>
                </div>
              </div>

              {/* Dispute 3 */}
              <div className="border-l-4 border-yellow-500 pl-4">
                <div className="font-semibold text-gray-900 mb-2">3. Supplier Nordic - Quality Downgrade</div>
                <div className="text-sm text-gray-600 space-y-1 mb-3">
                  <div>Expected: 10 H1 Grade A • Received: 10 Grade B</div>
                  <div>Financial Impact: -€150</div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    Review
                  </Button>
                  <Button size="sm" variant="outline">
                    Accept Adjustment
                  </Button>
                  <Button size="sm" variant="outline">
                    Request Replacement
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex gap-3 mt-8">
        <Button variant="outline">Download Full Report</Button>
        <Button variant="outline">Set Up Auto-Reconciliation</Button>
      </div>
    </div>
  );
}
