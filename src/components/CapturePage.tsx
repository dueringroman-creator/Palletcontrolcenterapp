import { useState, useEffect } from 'react';
import { companies, addNote, addVoucher } from '../lib/mockData';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { toast } from 'sonner@2.0.3';

interface CapturePageProps {
  contextState: {
    selectedTripId?: string;
    selectedStopId?: string;
  };
}

export default function CapturePage({ contextState }: CapturePageProps) {
  const [tripId, setTripId] = useState(contextState.selectedTripId || '');
  const [stopId, setStopId] = useState(contextState.selectedStopId || '');
  const [documentId, setDocumentId] = useState('');
  const [issuerCompanyId, setIssuerCompanyId] = useState('');
  const [receiverCompanyId, setReceiverCompanyId] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [qty, setQty] = useState<number>(0);
  const [palletType, setPalletType] = useState('EUR');
  const [quality, setQuality] = useState('B');
  const [externalRef, setExternalRef] = useState('');

  useEffect(() => {
    setTripId(contextState.selectedTripId || '');
    setStopId(contextState.selectedStopId || '');
  }, [contextState]);

  const resetForm = () => {
    setDocumentId('');
    setIssuerCompanyId('');
    setReceiverCompanyId('');
    setDate(new Date().toISOString().split('T')[0]);
    setQty(0);
    setPalletType('EUR');
    setQuality('B');
    setExternalRef('');
  };

  const validateForm = () => {
    if (!documentId) {
      toast.error('Document ID is required');
      return false;
    }
    if (!issuerCompanyId) {
      toast.error('Issuer company is required');
      return false;
    }
    if (!receiverCompanyId) {
      toast.error('Receiver company is required');
      return false;
    }
    if (issuerCompanyId === receiverCompanyId) {
      toast.error('Issuer and Receiver cannot be the same');
      return false;
    }
    if (qty <= 0) {
      toast.error('Quantity must be greater than 0');
      return false;
    }
    return true;
  };

  const handleSaveNote = () => {
    if (!validateForm()) return;

    addNote({
      document_id: documentId,
      doc_type: 'NOTE',
      issuer_company_id: issuerCompanyId,
      receiver_company_id: receiverCompanyId,
      trip_id: tripId || undefined,
      stop_id: stopId || undefined,
      external_ref: externalRef || undefined,
      date,
      qty,
      pallet_type: palletType,
      quality,
    });

    toast.success(`Note ${documentId} created successfully`);
    resetForm();
  };

  const handleSaveVoucher = () => {
    if (!validateForm()) return;

    addVoucher({
      document_id: documentId,
      doc_type: 'VOUCHER',
      issuer_company_id: issuerCompanyId,
      receiver_company_id: receiverCompanyId,
      trip_id: tripId || undefined,
      stop_id: stopId || undefined,
      external_ref: externalRef || undefined,
      date,
      qty,
      pallet_type: palletType,
      quality,
      status: 'OPEN',
      remaining_qty: qty,
    });

    toast.success(`Voucher ${documentId} created successfully`);
    resetForm();
  };

  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-gray-900 mb-2">Capture Documents</h1>
        <p className="text-gray-600">Manually input pallet notes and vouchers from paper, email, etc.</p>
      </div>

      <Tabs defaultValue="note" className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="note">New Pallet Note</TabsTrigger>
          <TabsTrigger value="voucher">New Voucher</TabsTrigger>
        </TabsList>

        <TabsContent value="note" className="mt-6">
          <div className="bg-white rounded-lg border border-gray-200 p-6 max-w-2xl">
            <h2 className="text-gray-900 mb-6">Create Pallet Note</h2>
            
            <div className="grid grid-cols-2 gap-6">
              {/* Context from Trips */}
              <div className="col-span-2 bg-blue-50 rounded-lg p-4">
                <p className="text-blue-900 mb-2">Context from Trips</p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Trip ID</Label>
                    <Input value={tripId} onChange={(e) => setTripId(e.target.value)} placeholder="T-991" />
                  </div>
                  <div>
                    <Label>Stop ID</Label>
                    <Input value={stopId} onChange={(e) => setStopId(e.target.value)} placeholder="S-991-1" />
                  </div>
                </div>
              </div>

              <div className="col-span-2">
                <Label>Document ID *</Label>
                <Input value={documentId} onChange={(e) => setDocumentId(e.target.value)} placeholder="NOTE-001" />
              </div>

              <div>
                <Label>Issuer Company *</Label>
                <select
                  value={issuerCompanyId}
                  onChange={(e) => setIssuerCompanyId(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                >
                  <option value="">Select issuer...</option>
                  {companies.map(c => (
                    <option key={c.company_id} value={c.company_id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <Label>Receiver Company *</Label>
                <select
                  value={receiverCompanyId}
                  onChange={(e) => setReceiverCompanyId(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                >
                  <option value="">Select receiver...</option>
                  {companies.map(c => (
                    <option key={c.company_id} value={c.company_id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <Label>Date</Label>
                <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
              </div>

              <div>
                <Label>Quantity *</Label>
                <Input type="number" value={qty} onChange={(e) => setQty(Number(e.target.value))} min="1" />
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

              <div className="col-span-2">
                <Label>External Reference</Label>
                <Input value={externalRef} onChange={(e) => setExternalRef(e.target.value)} placeholder="Customer order number, etc." />
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <Button onClick={handleSaveNote}>Save Note</Button>
              <Button variant="outline" onClick={resetForm}>Clear Form</Button>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="voucher" className="mt-6">
          <div className="bg-white rounded-lg border border-gray-200 p-6 max-w-2xl">
            <h2 className="text-gray-900 mb-6">Create Voucher (IOU)</h2>
            
            <div className="grid grid-cols-2 gap-6">
              {/* Context from Trips */}
              <div className="col-span-2 bg-blue-50 rounded-lg p-4">
                <p className="text-blue-900 mb-2">Context from Trips</p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Trip ID</Label>
                    <Input value={tripId} onChange={(e) => setTripId(e.target.value)} placeholder="T-991" />
                  </div>
                  <div>
                    <Label>Stop ID</Label>
                    <Input value={stopId} onChange={(e) => setStopId(e.target.value)} placeholder="S-991-1" />
                  </div>
                </div>
              </div>

              <div className="col-span-2">
                <Label>Document ID *</Label>
                <Input value={documentId} onChange={(e) => setDocumentId(e.target.value)} placeholder="VOUCH-001" />
              </div>

              <div>
                <Label>Issuer Company * (Who owes)</Label>
                <select
                  value={issuerCompanyId}
                  onChange={(e) => setIssuerCompanyId(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                >
                  <option value="">Select issuer...</option>
                  {companies.map(c => (
                    <option key={c.company_id} value={c.company_id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <Label>Receiver Company * (Who is owed)</Label>
                <select
                  value={receiverCompanyId}
                  onChange={(e) => setReceiverCompanyId(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                >
                  <option value="">Select receiver...</option>
                  {companies.map(c => (
                    <option key={c.company_id} value={c.company_id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <Label>Date</Label>
                <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
              </div>

              <div>
                <Label>Quantity *</Label>
                <Input type="number" value={qty} onChange={(e) => setQty(Number(e.target.value))} min="1" />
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

              <div className="col-span-2">
                <Label>External Reference</Label>
                <Input value={externalRef} onChange={(e) => setExternalRef(e.target.value)} placeholder="Customer order number, etc." />
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <Button onClick={handleSaveVoucher}>Save Voucher</Button>
              <Button variant="outline" onClick={resetForm}>Clear Form</Button>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
