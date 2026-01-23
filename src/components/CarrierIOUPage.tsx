import { useState } from 'react';
import { getCarrierIOUsData, companies, updateCarrierIOU, addNote, addCarrierIOU } from '../lib/mockData';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { toast } from 'sonner@2.0.3';
import { Plus, DollarSign, Package } from 'lucide-react';

export default function CarrierIOUPage() {
  const [selectedIOU, setSelectedIOU] = useState<any>(null);
  const [isSettlePhysicalOpen, setIsSettlePhysicalOpen] = useState(false);
  const [isSettleMonetaryOpen, setIsSettleMonetaryOpen] = useState(false);
  const [isCreateIOUOpen, setIsCreateIOUOpen] = useState(false);
  const [, forceUpdate] = useState({});

  // Create IOU form state
  const [carrierCompanyId, setCarrierCompanyId] = useState('');
  const [tripId, setTripId] = useState('');
  const [qty, setQty] = useState(0);
  const [palletType, setPalletType] = useState('EUR');
  const [quality, setQuality] = useState('B');

  const ious = getCarrierIOUsData().filter(iou => iou.status === 'OPEN');
  const getCompanyName = (id: string) => companies.find(c => c.company_id === id)?.name || id;

  const handleSettlePhysical = () => {
    if (!selectedIOU) return;

    const noteId = `NOTE-IOU-${Date.now()}`;
    
    // Create a note representing the physical settlement
    addNote({
      document_id: noteId,
      doc_type: 'NOTE',
      issuer_company_id: 'C-ROM', // Roman gives pallets
      receiver_company_id: selectedIOU.carrier_company_id,
      trip_id: selectedIOU.trip_id,
      date: new Date().toISOString().split('T')[0],
      qty: selectedIOU.qty,
      pallet_type: selectedIOU.pallet_type,
      quality: selectedIOU.quality,
    });

    // Update IOU status
    updateCarrierIOU(selectedIOU.ciou_id, {
      status: 'SETTLED',
      settlement_type: 'PHYSICAL',
      settlement_doc_id: noteId,
    });

    toast.success(`IOU ${selectedIOU.ciou_id} settled physically with note ${noteId}`);
    setIsSettlePhysicalOpen(false);
    setSelectedIOU(null);
    forceUpdate({});
  };

  const handleSettleMonetary = () => {
    if (!selectedIOU) return;

    updateCarrierIOU(selectedIOU.ciou_id, {
      status: 'SETTLED',
      settlement_type: 'MONETARY',
    });

    toast.success(`IOU ${selectedIOU.ciou_id} settled monetarily`);
    setIsSettleMonetaryOpen(false);
    setSelectedIOU(null);
    forceUpdate({});
  };

  const handleCreateIOU = () => {
    if (!carrierCompanyId) {
      toast.error('Please select a carrier company');
      return;
    }
    if (qty <= 0) {
      toast.error('Quantity must be greater than 0');
      return;
    }

    addCarrierIOU({
      ciou_id: `CIOU-${Date.now()}`,
      carrier_company_id: carrierCompanyId,
      trip_id: tripId,
      qty,
      pallet_type: palletType,
      quality,
      status: 'OPEN',
      created_date: new Date().toISOString().split('T')[0],
    });

    toast.success(`Carrier IOU created for ${getCompanyName(carrierCompanyId)}`);
    setIsCreateIOUOpen(false);
    setCarrierCompanyId('');
    setTripId('');
    setQty(0);
    setPalletType('EUR');
    setQuality('B');
    forceUpdate({});
  };

  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-gray-900 mb-2">Carrier IOU Management</h1>
        <p className="text-gray-600">Track when carriers use their own pallets and settle them later</p>
      </div>

      <div className="mb-4">
        <Button onClick={() => setIsCreateIOUOpen(true)} className="gap-2">
          <Plus className="w-4 h-4" />
          Create Carrier IOU
        </Button>
      </div>

      {/* Open IOUs Table */}
      <div className="bg-white rounded-lg border border-gray-200 mb-6">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-gray-900">Open Carrier IOUs</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-gray-700">IOU ID</th>
                <th className="px-6 py-3 text-left text-gray-700">Carrier</th>
                <th className="px-6 py-3 text-left text-gray-700">Trip ID</th>
                <th className="px-6 py-3 text-left text-gray-700">Qty</th>
                <th className="px-6 py-3 text-left text-gray-700">Type</th>
                <th className="px-6 py-3 text-left text-gray-700">Quality</th>
                <th className="px-6 py-3 text-left text-gray-700">Date</th>
                <th className="px-6 py-3 text-left text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {ious.map(iou => (
                <tr
                  key={iou.ciou_id}
                  onClick={() => setSelectedIOU(iou)}
                  className={`cursor-pointer transition-colors ${
                    selectedIOU?.ciou_id === iou.ciou_id ? 'bg-blue-50' : 'hover:bg-gray-50'
                  }`}
                >
                  <td className="px-6 py-4 text-gray-900">{iou.ciou_id}</td>
                  <td className="px-6 py-4 text-gray-700">{getCompanyName(iou.carrier_company_id)}</td>
                  <td className="px-6 py-4 text-gray-700">{iou.trip_id}</td>
                  <td className="px-6 py-4 text-gray-700">{iou.qty}</td>
                  <td className="px-6 py-4 text-gray-700">{iou.pallet_type}</td>
                  <td className="px-6 py-4 text-gray-700">{iou.quality}</td>
                  <td className="px-6 py-4 text-gray-700">{iou.created_date}</td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedIOU(iou);
                          setIsSettlePhysicalOpen(true);
                        }}
                        className="gap-1"
                      >
                        <Package className="w-3 h-3" />
                        Physical
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedIOU(iou);
                          setIsSettleMonetaryOpen(true);
                        }}
                        className="gap-1"
                      >
                        <DollarSign className="w-3 h-3" />
                        Monetary
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
              {ious.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-6 py-8 text-center text-gray-500">
                    No open carrier IOUs. Create one using the button above.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create IOU Dialog */}
      <Dialog open={isCreateIOUOpen} onOpenChange={setIsCreateIOUOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create Carrier IOU</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            <div>
              <Label>Carrier Company *</Label>
              <select
                value={carrierCompanyId}
                onChange={(e) => setCarrierCompanyId(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              >
                <option value="">Select carrier...</option>
                {companies.filter(c => c.type === 'CARRIER').map(c => (
                  <option key={c.company_id} value={c.company_id}>{c.name}</option>
                ))}
              </select>
            </div>

            <div>
              <Label>Trip ID</Label>
              <Input
                value={tripId}
                onChange={(e) => setTripId(e.target.value)}
                placeholder="T-991"
              />
            </div>

            <div>
              <Label>Quantity *</Label>
              <Input
                type="number"
                value={qty}
                onChange={(e) => setQty(Number(e.target.value))}
                min="1"
              />
            </div>

            <div>
              <Label>Pallet Type</Label>
              <select
                value={palletType}
                onChange={(e) => setPalletType(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              >
                <option value="EUR">EUR</option>
                <option value="EPAL">EPAL</option>
                <option value="CHEP">CHEP</option>
              </select>
            </div>

            <div>
              <Label>Quality</Label>
              <select
                value={quality}
                onChange={(e) => setQuality(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              >
                <option value="A">A</option>
                <option value="B">B</option>
                <option value="C">C</option>
                <option value="Mixed">Mixed</option>
              </select>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCreateIOUOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreateIOU}>
              Create IOU
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Settle Physical Dialog */}
      <Dialog open={isSettlePhysicalOpen} onOpenChange={setIsSettlePhysicalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Settle IOU - Physical</DialogTitle>
          </DialogHeader>
          
          {selectedIOU && (
            <div className="space-y-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-blue-900 mb-2">IOU Details:</p>
                <p className="text-blue-700">Carrier: {getCompanyName(selectedIOU.carrier_company_id)}</p>
                <p className="text-blue-700">Quantity: {selectedIOU.qty} {selectedIOU.pallet_type}</p>
                <p className="text-blue-700">Quality: {selectedIOU.quality}</p>
              </div>

              <p className="text-gray-700">
                This will create a pallet note from Roman to the carrier for {selectedIOU.qty} pallets
                and mark the IOU as settled physically.
              </p>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsSettlePhysicalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSettlePhysical}>
              Settle with Physical Pallets
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Settle Monetary Dialog */}
      <Dialog open={isSettleMonetaryOpen} onOpenChange={setIsSettleMonetaryOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Settle IOU - Monetary</DialogTitle>
          </DialogHeader>
          
          {selectedIOU && (
            <div className="space-y-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-blue-900 mb-2">IOU Details:</p>
                <p className="text-blue-700">Carrier: {getCompanyName(selectedIOU.carrier_company_id)}</p>
                <p className="text-blue-700">Quantity: {selectedIOU.qty} {selectedIOU.pallet_type}</p>
                <p className="text-blue-700">Quality: {selectedIOU.quality}</p>
              </div>

              <p className="text-gray-700">
                This will mark the IOU as settled monetarily (cash or credit memo).
                No pallet note will be created.
              </p>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsSettleMonetaryOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSettleMonetary}>
              Settle with Money
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
