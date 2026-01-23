import { useMemo, useState } from 'react';
import { getNotesData, getVouchersData, companies } from '../lib/mockData';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

export default function BalancesPage() {
  const ROMAN_ID = 'C-ROM';
  const [activeTab, setActiveTab] = useState('all');

  const balances = useMemo(() => {
    const notes = getNotesData();
    const vouchers = getVouchersData();
    const balance: Record<string, number> = {};

    const addBalance = (companyId: string, delta: number) => {
      if (!companyId || companyId === ROMAN_ID) return;
      balance[companyId] = (balance[companyId] || 0) + delta;
    };

    // Process notes: infer direction relative to Roman
    notes.forEach(note => {
      const qty = Number(note.qty) || 0;
      if (!qty) return;

      if (note.receiver_company_id === ROMAN_ID) {
        // Pallets coming IN to Roman from issuer
        // Issuer owes Roman (positive balance)
        addBalance(note.issuer_company_id, qty);
      } else if (note.issuer_company_id === ROMAN_ID) {
        // Pallets going OUT from Roman to receiver
        // Roman owes receiver (negative balance)
        addBalance(note.receiver_company_id, -qty);
      }
    });

    // Process vouchers: remaining qty is owed TO Roman by issuer
    vouchers.forEach(voucher => {
      const remaining = Number(voucher.remaining_qty ?? voucher.qty) || 0;
      if (!remaining) return;
      addBalance(voucher.issuer_company_id, remaining);
    });

    // Convert to array and add company names
    return Object.entries(balance).map(([company_id, net_qty]) => ({
      company_id,
      company_name: companies.find(c => c.company_id === company_id)?.name || company_id,
      net_qty,
    }));
  }, []);

  // Filter balances based on active tab
  const filteredBalances = useMemo(() => {
    if (activeTab === 'all') return balances;
    
    const filterMap: Record<string, string> = {
      'lina': 'C-LINA',
      'dpl': 'C-DPL',
      'jack': 'C-JACK'
    };
    
    const companyId = filterMap[activeTab];
    return balances.filter(b => b.company_id === companyId);
  }, [balances, activeTab]);

  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-gray-900 mb-2">Balances - Roman-Anchored View</h1>
        <p className="text-gray-600">
          Net pallet positions between Roman and each counterparty
        </p>
      </div>

      <div className="bg-blue-50 rounded-lg p-6 mb-6 max-w-3xl">
        <h2 className="text-blue-900 mb-3">Understanding the Balances</h2>
        <div className="space-y-2 text-blue-800">
          <p>• <strong>Positive balance:</strong> The counterparty owes pallets TO Roman</p>
          <p>• <strong>Negative balance:</strong> Roman owes pallets TO the counterparty</p>
          <p>• <strong>Zero balance:</strong> No outstanding pallet obligations</p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <p className="text-gray-600 mb-2">Companies Tracked</p>
          <p className="text-gray-900">{filteredBalances.length}</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <p className="text-gray-600 mb-2">Total Owed to Roman</p>
          <p className="text-green-700">
            {filteredBalances.reduce((sum, b) => sum + Math.max(0, b.net_qty), 0)} pallets
          </p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <p className="text-gray-600 mb-2">Total Roman Owes</p>
          <p className="text-red-700">
            {Math.abs(filteredBalances.reduce((sum, b) => sum + Math.min(0, b.net_qty), 0))} pallets
          </p>
        </div>
      </div>

      {/* Tabs for filtering */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-4 mb-6">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="lina">Lina</TabsTrigger>
          <TabsTrigger value="dpl">DPL</TabsTrigger>
          <TabsTrigger value="jack">Jack</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab}>
          {/* Balances Table */}
          <div className="bg-white rounded-lg border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-gray-900">Net Pallet Balances</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-gray-700">Company</th>
                    <th className="px-6 py-3 text-right text-gray-700">Net Pallets</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredBalances.map(balance => (
                    <tr key={balance.company_id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-gray-900">{balance.company_name}</td>
                      <td className="px-6 py-4 text-right">
                        <span className={`inline-flex items-center justify-end gap-2 px-3 py-1 rounded ${
                          balance.net_qty > 0 ? 'bg-green-100 text-green-700' :
                          balance.net_qty < 0 ? 'bg-red-100 text-red-700' :
                          'bg-gray-100 text-gray-700'
                        }`}>
                          {balance.net_qty > 0 && <TrendingUp className="w-4 h-4" />}
                          {balance.net_qty < 0 && <TrendingDown className="w-4 h-4" />}
                          {balance.net_qty === 0 && <Minus className="w-4 h-4" />}
                          {balance.net_qty}
                        </span>
                      </td>
                    </tr>
                  ))}
                  {filteredBalances.length === 0 && (
                    <tr>
                      <td colSpan={2} className="px-6 py-8 text-center text-gray-500">
                        No balances yet. Create some notes and vouchers in the Capture page.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </TabsContent>
      </Tabs>

      {/* Detailed Breakdown */}
      <div className="mt-6 bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-gray-900 mb-4">How Balances are Calculated</h2>
        <div className="space-y-3 text-gray-700">
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
            <p>
              <strong>Pallet Notes:</strong> When a note shows pallets moving IN to Roman (receiver = Roman),
              the issuer's balance increases (they owe Roman). When pallets move OUT from Roman (issuer = Roman),
              the receiver's balance decreases (Roman owes them).
            </p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
            <p>
              <strong>Vouchers:</strong> The remaining quantity on each voucher represents pallets that
              the issuer still owes to Roman.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
            <p>
              <strong>Reconciliation:</strong> When you apply a note to a voucher, the voucher's remaining
              quantity decreases, which automatically updates the issuer's balance.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}