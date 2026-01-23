import { useState } from 'react';
import { companies, locations, contracts, reasonCatalog, getNotesData, getVouchersData, getCarrierIOUsData, getReconciliationLinksData } from '../lib/mockData';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Database, Building2, MapPin, FileText, Receipt, Link2, Package, FileCheck, AlertCircle } from 'lucide-react';

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('companies');

  const notes = getNotesData();
  const vouchers = getVouchersData();
  const ious = getCarrierIOUsData();
  const reconLinks = getReconciliationLinksData();

  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-gray-900 mb-2">Admin - Reference Data</h1>
        <p className="text-gray-600">View and manage master data and system information</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full max-w-5xl grid-cols-7">
          <TabsTrigger value="companies" className="gap-2">
            <Building2 className="w-4 h-4" />
            Companies
          </TabsTrigger>
          <TabsTrigger value="locations" className="gap-2">
            <MapPin className="w-4 h-4" />
            Locations
          </TabsTrigger>
          <TabsTrigger value="contracts" className="gap-2">
            <FileCheck className="w-4 h-4" />
            Contracts
          </TabsTrigger>
          <TabsTrigger value="reasons" className="gap-2">
            <AlertCircle className="w-4 h-4" />
            Reasons
          </TabsTrigger>
          <TabsTrigger value="notes" className="gap-2">
            <FileText className="w-4 h-4" />
            Notes
          </TabsTrigger>
          <TabsTrigger value="vouchers" className="gap-2">
            <Receipt className="w-4 h-4" />
            Vouchers
          </TabsTrigger>
          <TabsTrigger value="stats" className="gap-2">
            <Database className="w-4 h-4" />
            Stats
          </TabsTrigger>
        </TabsList>

        {/* Companies Tab */}
        <TabsContent value="companies" className="mt-6">
          <div className="bg-white rounded-lg border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-gray-900">Companies</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-gray-700">Company ID</th>
                    <th className="px-6 py-3 text-left text-gray-700">Name</th>
                    <th className="px-6 py-3 text-left text-gray-700">Type</th>
                    <th className="px-6 py-3 text-left text-gray-700">Contact Email</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {companies.map(company => (
                    <tr key={company.company_id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-gray-900">{company.company_id}</td>
                      <td className="px-6 py-4 text-gray-700">{company.name}</td>
                      <td className="px-6 py-4">
                        <span className="inline-flex px-2 py-1 rounded text-xs bg-blue-100 text-blue-700">
                          {company.type}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-700">{company.contact_email || '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </TabsContent>

        {/* Locations Tab */}
        <TabsContent value="locations" className="mt-6">
          <div className="bg-white rounded-lg border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-gray-900">Locations</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-gray-700">Location ID</th>
                    <th className="px-6 py-3 text-left text-gray-700">Name</th>
                    <th className="px-6 py-3 text-left text-gray-700">Address</th>
                    <th className="px-6 py-3 text-left text-gray-700">City</th>
                    <th className="px-6 py-3 text-left text-gray-700">Country</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {locations.map(location => (
                    <tr key={location.location_id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-gray-900">{location.location_id}</td>
                      <td className="px-6 py-4 text-gray-700">{location.name}</td>
                      <td className="px-6 py-4 text-gray-700">{location.address}</td>
                      <td className="px-6 py-4 text-gray-700">{location.city}</td>
                      <td className="px-6 py-4 text-gray-700">{location.country}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </TabsContent>

        {/* Contracts Tab */}
        <TabsContent value="contracts" className="mt-6">
          <div className="bg-white rounded-lg border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-gray-900">Contracts</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-gray-700">Contract ID</th>
                    <th className="px-6 py-3 text-left text-gray-700">Company ID</th>
                    <th className="px-6 py-3 text-left text-gray-700">Type</th>
                    <th className="px-6 py-3 text-left text-gray-700">Start Date</th>
                    <th className="px-6 py-3 text-left text-gray-700">End Date</th>
                    <th className="px-6 py-3 text-left text-gray-700">Terms</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {contracts.map(contract => (
                    <tr key={contract.contract_id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-gray-900">{contract.contract_id}</td>
                      <td className="px-6 py-4 text-gray-700">{contract.company_id}</td>
                      <td className="px-6 py-4">
                        <span className="inline-flex px-2 py-1 rounded text-xs bg-purple-100 text-purple-700">
                          {contract.contract_type}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-700">{contract.start_date}</td>
                      <td className="px-6 py-4 text-gray-700">{contract.end_date || '-'}</td>
                      <td className="px-6 py-4 text-gray-700">{contract.terms}</td>
                    </tr>
                  ))}
                  {contracts.length === 0 && (
                    <tr>
                      <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                        No contracts created yet
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </TabsContent>

        {/* Reasons Tab */}
        <TabsContent value="reasons" className="mt-6">
          <div className="bg-white rounded-lg border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-gray-900">Reasons</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-gray-700">Reason ID</th>
                    <th className="px-6 py-3 text-left text-gray-700">Description</th>
                    <th className="px-6 py-3 text-left text-gray-700">Category</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {reasonCatalog.map(reason => (
                    <tr key={reason.reason_id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-gray-900">{reason.reason_id}</td>
                      <td className="px-6 py-4 text-gray-700">{reason.description}</td>
                      <td className="px-6 py-4 text-gray-700">{reason.category}</td>
                    </tr>
                  ))}
                  {reasonCatalog.length === 0 && (
                    <tr>
                      <td colSpan={3} className="px-6 py-8 text-center text-gray-500">
                        No reasons created yet
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </TabsContent>

        {/* Notes Tab */}
        <TabsContent value="notes" className="mt-6">
          <div className="bg-white rounded-lg border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-gray-900">All Pallet Notes</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-gray-700">Document ID</th>
                    <th className="px-6 py-3 text-left text-gray-700">Issuer</th>
                    <th className="px-6 py-3 text-left text-gray-700">Receiver</th>
                    <th className="px-6 py-3 text-left text-gray-700">Qty</th>
                    <th className="px-6 py-3 text-left text-gray-700">Type</th>
                    <th className="px-6 py-3 text-left text-gray-700">Quality</th>
                    <th className="px-6 py-3 text-left text-gray-700">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {notes.map(note => (
                    <tr key={note.document_id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-gray-900">{note.document_id}</td>
                      <td className="px-6 py-4 text-gray-700">{note.issuer_company_id}</td>
                      <td className="px-6 py-4 text-gray-700">{note.receiver_company_id}</td>
                      <td className="px-6 py-4 text-gray-700">{note.qty}</td>
                      <td className="px-6 py-4 text-gray-700">{note.pallet_type}</td>
                      <td className="px-6 py-4 text-gray-700">{note.quality}</td>
                      <td className="px-6 py-4 text-gray-700">{note.date}</td>
                    </tr>
                  ))}
                  {notes.length === 0 && (
                    <tr>
                      <td colSpan={7} className="px-6 py-8 text-center text-gray-500">
                        No notes created yet
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </TabsContent>

        {/* Vouchers Tab */}
        <TabsContent value="vouchers" className="mt-6">
          <div className="bg-white rounded-lg border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-gray-900">All Vouchers</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-gray-700">Document ID</th>
                    <th className="px-6 py-3 text-left text-gray-700">Issuer</th>
                    <th className="px-6 py-3 text-left text-gray-700">Receiver</th>
                    <th className="px-6 py-3 text-left text-gray-700">Original Qty</th>
                    <th className="px-6 py-3 text-left text-gray-700">Remaining</th>
                    <th className="px-6 py-3 text-left text-gray-700">Status</th>
                    <th className="px-6 py-3 text-left text-gray-700">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {vouchers.map(voucher => (
                    <tr key={voucher.document_id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-gray-900">{voucher.document_id}</td>
                      <td className="px-6 py-4 text-gray-700">{voucher.issuer_company_id}</td>
                      <td className="px-6 py-4 text-gray-700">{voucher.receiver_company_id}</td>
                      <td className="px-6 py-4 text-gray-700">{voucher.qty}</td>
                      <td className="px-6 py-4 text-gray-700">{voucher.remaining_qty}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex px-2 py-1 rounded text-xs ${
                          voucher.status === 'CLOSED' ? 'bg-gray-100 text-gray-700' :
                          voucher.status === 'PARTIAL' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-green-100 text-green-700'
                        }`}>
                          {voucher.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-700">{voucher.date}</td>
                    </tr>
                  ))}
                  {vouchers.length === 0 && (
                    <tr>
                      <td colSpan={7} className="px-6 py-8 text-center text-gray-500">
                        No vouchers created yet
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </TabsContent>

        {/* Stats Tab */}
        <TabsContent value="stats" className="mt-6">
          <div className="grid grid-cols-2 gap-6">
            {/* System Statistics */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center gap-3 mb-4">
                <Database className="w-5 h-5 text-blue-600" />
                <h2 className="text-gray-900">System Statistics</h2>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-700">Companies</span>
                  <span className="text-gray-900">{companies.length}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-700">Locations</span>
                  <span className="text-gray-900">{locations.length}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-700">Pallet Notes</span>
                  <span className="text-gray-900">{notes.length}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-700">Vouchers</span>
                  <span className="text-gray-900">{vouchers.length}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-700">Carrier IOUs</span>
                  <span className="text-gray-900">{ious.length}</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-gray-700">Reconciliation Links</span>
                  <span className="text-gray-900">{reconLinks.length}</span>
                </div>
              </div>
            </div>

            {/* Document Status Summary */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center gap-3 mb-4">
                <FileText className="w-5 h-5 text-green-600" />
                <h2 className="text-gray-900">Document Status</h2>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-700">Open Vouchers</span>
                  <span className="text-green-700">{vouchers.filter(v => v.status === 'OPEN').length}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-700">Partial Vouchers</span>
                  <span className="text-yellow-700">{vouchers.filter(v => v.status === 'PARTIAL').length}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-700">Closed Vouchers</span>
                  <span className="text-gray-700">{vouchers.filter(v => v.status === 'CLOSED').length}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-700">Open Carrier IOUs</span>
                  <span className="text-orange-700">{ious.filter(i => i.status === 'OPEN').length}</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-gray-700">Settled Carrier IOUs</span>
                  <span className="text-gray-700">{ious.filter(i => i.status === 'SETTLED').length}</span>
                </div>
              </div>
            </div>

            {/* Reconciliation Links */}
            {reconLinks.length > 0 && (
              <div className="col-span-2 bg-white rounded-lg border border-gray-200">
                <div className="px-6 py-4 border-b border-gray-200">
                  <div className="flex items-center gap-3">
                    <Link2 className="w-5 h-5 text-purple-600" />
                    <h2 className="text-gray-900">Reconciliation Links</h2>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b border-gray-200">
                      <tr>
                        <th className="px-6 py-3 text-left text-gray-700">Recon ID</th>
                        <th className="px-6 py-3 text-left text-gray-700">Voucher</th>
                        <th className="px-6 py-3 text-left text-gray-700">Applied Note</th>
                        <th className="px-6 py-3 text-left text-gray-700">Qty Applied</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {reconLinks.map(link => (
                        <tr key={link.recon_id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 text-gray-900">{link.recon_id}</td>
                          <td className="px-6 py-4 text-gray-700">{link.voucher_document_id}</td>
                          <td className="px-6 py-4 text-gray-700">{link.applied_document_id}</td>
                          <td className="px-6 py-4 text-gray-700">{link.qty_applied}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}