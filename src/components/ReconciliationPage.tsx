import { useState } from 'react';
import { getVouchersData, getNotesData, companies, addReconciliationLink } from '../lib/mockData';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { toast } from 'sonner@2.0.3';
import { Link2 } from 'lucide-react';

export default function ReconciliationPage() {
  const [selectedVoucher, setSelectedVoucher] = useState<any>(null);
  const [selectedNote, setSelectedNote] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [applyQty, setApplyQty] = useState(0);
  const [, forceUpdate] = useState({});

  const vouchers = getVouchersData().filter(v => v.status !== 'CLOSED');
  const notes = getNotesData();

  const getCompanyName = (id: string) => companies.find(c => c.company_id === id)?.name || id;

  const handleOpenModal = () => {
    if (!selectedVoucher || !selectedNote) {
      toast.error('Please select both a voucher and a note');
      return;
    }

    const maxApply = Math.min(selectedVoucher.remaining_qty, selectedNote.qty);
    setApplyQty(maxApply);
    setIsModalOpen(true);
  };

  const handleApply = () => {
    if (applyQty <= 0) {
      toast.error('Quantity must be greater than 0');
      return;
    }
    if (applyQty > selectedNote.qty) {
      toast.error('Cannot exceed note quantity');
      return;
    }
    if (applyQty > selectedVoucher.remaining_qty) {
      toast.error('Cannot exceed voucher remaining quantity');
      return;
    }

    addReconciliationLink({
      recon_id: `RECON-${Date.now()}`,
      voucher_document_id: selectedVoucher.document_id,
      applied_document_id: selectedNote.document_id,
      qty_applied: applyQty,
    });

    toast.success(`Applied ${applyQty} pallets from ${selectedNote.document_id} to ${selectedVoucher.document_id}`);
    setIsModalOpen(false);
    setSelectedVoucher(null);
    setSelectedNote(null);
    forceUpdate({});
  };

  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-gray-900 mb-2">Reconciliation</h1>
        <p className="text-gray-600">Apply pallet notes to close or partially close vouchers</p>
      </div>

      <div className="grid grid-cols-2 gap-6 mb-6">
        {/* Vouchers Table */}
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-gray-900">Open & Partial Vouchers</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left text-gray-700">Doc ID</th>
                  <th className="px-4 py-3 text-left text-gray-700">Issuer</th>
                  <th className="px-4 py-3 text-left text-gray-700">Qty</th>
                  <th className="px-4 py-3 text-left text-gray-700">Remaining</th>
                  <th className="px-4 py-3 text-left text-gray-700">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {vouchers.map(voucher => (
                  <tr
                    key={voucher.document_id}
                    onClick={() => setSelectedVoucher(voucher)}
                    className={`cursor-pointer transition-colors ${
                      selectedVoucher?.document_id === voucher.document_id ? 'bg-blue-50' : 'hover:bg-gray-50'
                    }`}
                  >
                    <td className="px-4 py-3 text-gray-900">{voucher.document_id}</td>
                    <td className="px-4 py-3 text-gray-700">{getCompanyName(voucher.issuer_company_id)}</td>
                    <td className="px-4 py-3 text-gray-700">{voucher.qty}</td>
                    <td className="px-4 py-3 text-gray-700">{voucher.remaining_qty}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex px-2 py-1 rounded text-xs ${
                        voucher.status === 'PARTIAL' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-green-100 text-green-700'
                      }`}>
                        {voucher.status}
                      </span>
                    </td>
                  </tr>
                ))}
                {vouchers.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-gray-500">
                      No open vouchers. Create a voucher in the Capture page.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Notes Table */}
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-gray-900">Pallet Notes</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left text-gray-700">Doc ID</th>
                  <th className="px-4 py-3 text-left text-gray-700">Issuer</th>
                  <th className="px-4 py-3 text-left text-gray-700">Receiver</th>
                  <th className="px-4 py-3 text-left text-gray-700">Qty</th>
                  <th className="px-4 py-3 text-left text-gray-700">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {notes.map(note => (
                  <tr
                    key={note.document_id}
                    onClick={() => setSelectedNote(note)}
                    className={`cursor-pointer transition-colors ${
                      selectedNote?.document_id === note.document_id ? 'bg-green-50' : 'hover:bg-gray-50'
                    }`}
                  >
                    <td className="px-4 py-3 text-gray-900">{note.document_id}</td>
                    <td className="px-4 py-3 text-gray-700">{getCompanyName(note.issuer_company_id)}</td>
                    <td className="px-4 py-3 text-gray-700">{getCompanyName(note.receiver_company_id)}</td>
                    <td className="px-4 py-3 text-gray-700">{note.qty}</td>
                    <td className="px-4 py-3 text-gray-700">{note.date}</td>
                  </tr>
                ))}
                {notes.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-gray-500">
                      No notes available. Create a note in the Capture page.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <Button
          onClick={handleOpenModal}
          disabled={!selectedVoucher || !selectedNote}
          className="gap-2"
        >
          <Link2 className="w-4 h-4" />
          Apply Note → Voucher
        </Button>
        {selectedVoucher && (
          <div className="ml-4 px-4 py-2 bg-blue-50 rounded-lg text-blue-900">
            Selected Voucher: {selectedVoucher.document_id} (Remaining: {selectedVoucher.remaining_qty})
          </div>
        )}
        {selectedNote && (
          <div className="px-4 py-2 bg-green-50 rounded-lg text-green-900">
            Selected Note: {selectedNote.document_id} (Qty: {selectedNote.qty})
          </div>
        )}
      </div>

      {/* Apply Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Apply Note to Voucher</DialogTitle>
          </DialogHeader>
          
          {selectedVoucher && selectedNote && (
            <div className="space-y-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-blue-900 mb-1">Voucher: {selectedVoucher.document_id}</p>
                <p className="text-blue-700">Original Qty: {selectedVoucher.qty}</p>
                <p className="text-blue-700">Remaining: {selectedVoucher.remaining_qty}</p>
              </div>

              <div className="bg-green-50 p-4 rounded-lg">
                <p className="text-green-900 mb-1">Note: {selectedNote.document_id}</p>
                <p className="text-green-700">Available Qty: {selectedNote.qty}</p>
              </div>

              <div>
                <Label>Quantity to Apply</Label>
                <Input
                  type="number"
                  value={applyQty}
                  onChange={(e) => setApplyQty(Number(e.target.value))}
                  min="1"
                  max={Math.min(selectedVoucher.remaining_qty, selectedNote.qty)}
                />
                <p className="text-gray-500 mt-1">
                  Max: {Math.min(selectedVoucher.remaining_qty, selectedNote.qty)} pallets
                </p>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleApply}>
              Apply Reconciliation
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
