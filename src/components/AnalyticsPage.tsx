import { TrendingUp, TrendingDown } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';

export default function AnalyticsPage() {
  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold text-gray-900">Operations Analytics & Insights</h2>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            Last 30 Days ▼
          </Button>
          <Button variant="outline" size="sm">
            Custom Range
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">KEY METRICS</h3>
        <div className="grid grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Automation Rate</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">73%</div>
              <div className="flex items-center gap-1 mt-1 text-sm text-green-600">
                <TrendingUp className="w-4 h-4" />
                <span>8% vs. last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Avg Process Time</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">2.3h</div>
              <div className="flex items-center gap-1 mt-1 text-sm text-green-600">
                <TrendingDown className="w-4 h-4" />
                <span>0.5h vs. last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Exception Rate</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">4.2%</div>
              <div className="flex items-center gap-1 mt-1 text-sm text-green-600">
                <TrendingDown className="w-4 h-4" />
                <span>1.2% vs. last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Carrier Score</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">8.4/10</div>
              <div className="flex items-center gap-1 mt-1 text-sm text-green-600">
                <TrendingUp className="w-4 h-4" />
                <span>0.3 vs. last month</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Automation Breakdown */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">📊 AUTOMATION BREAKDOWN</h3>
        <Card>
          <CardContent className="pt-6">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-semibold text-sm text-gray-700">Process Stage</th>
                    <th className="text-right py-3 px-4 font-semibold text-sm text-gray-700">Manual</th>
                    <th className="text-right py-3 px-4 font-semibold text-sm text-gray-700">AI-Auto</th>
                    <th className="text-right py-3 px-4 font-semibold text-sm text-gray-700">% Automated</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-4 text-sm">Document Upload</td>
                    <td className="text-right py-3 px-4 text-sm">48</td>
                    <td className="text-right py-3 px-4 text-sm">312</td>
                    <td className="text-right py-3 px-4 text-sm font-semibold text-green-700">87%</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-4 text-sm">Data Extraction</td>
                    <td className="text-right py-3 px-4 text-sm">12</td>
                    <td className="text-right py-3 px-4 text-sm">348</td>
                    <td className="text-right py-3 px-4 text-sm font-semibold text-green-700">97%</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-4 text-sm">Transaction Creation</td>
                    <td className="text-right py-3 px-4 text-sm">90</td>
                    <td className="text-right py-3 px-4 text-sm">270</td>
                    <td className="text-right py-3 px-4 text-sm font-semibold text-yellow-700">75%</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-4 text-sm">Confirmation Matching</td>
                    <td className="text-right py-3 px-4 text-sm">120</td>
                    <td className="text-right py-3 px-4 text-sm">240</td>
                    <td className="text-right py-3 px-4 text-sm font-semibold text-yellow-700">67%</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-4 text-sm">Discrepancy Detection</td>
                    <td className="text-right py-3 px-4 text-sm">0</td>
                    <td className="text-right py-3 px-4 text-sm">56</td>
                    <td className="text-right py-3 px-4 text-sm font-semibold text-green-700">100%</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-4 text-sm">Liability Determination</td>
                    <td className="text-right py-3 px-4 text-sm">8</td>
                    <td className="text-right py-3 px-4 text-sm">48</td>
                    <td className="text-right py-3 px-4 text-sm font-semibold text-green-700">86%</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <div className="text-sm text-blue-900">
                Overall: <span className="font-semibold">73%</span> of workflows fully automated
              </div>
              <div className="text-sm text-blue-800 mt-1">Target: 85% by Q2 2026</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Carrier Performance */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">🚚 CARRIER PERFORMANCE (Top 5)</h3>
        <Card>
          <CardContent className="pt-6">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-semibold text-sm text-gray-700">Carrier</th>
                    <th className="text-right py-3 px-4 font-semibold text-sm text-gray-700">Score</th>
                    <th className="text-right py-3 px-4 font-semibold text-sm text-gray-700">On-Time</th>
                    <th className="text-right py-3 px-4 font-semibold text-sm text-gray-700">Discrepancy</th>
                    <th className="text-right py-3 px-4 font-semibold text-sm text-gray-700">PSP</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-4 text-sm font-medium">Dachser SE</td>
                    <td className="text-right py-3 px-4 text-sm font-semibold text-green-700">9.2/10</td>
                    <td className="text-right py-3 px-4 text-sm">98%</td>
                    <td className="text-right py-3 px-4 text-sm">0.8%</td>
                    <td className="text-right py-3 px-4 text-sm">€1,240</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-4 text-sm font-medium">DB Schenker</td>
                    <td className="text-right py-3 px-4 text-sm font-semibold text-green-700">8.8/10</td>
                    <td className="text-right py-3 px-4 text-sm">96%</td>
                    <td className="text-right py-3 px-4 text-sm">1.2%</td>
                    <td className="text-right py-3 px-4 text-sm">€980</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-4 text-sm font-medium">Carrier X</td>
                    <td className="text-right py-3 px-4 text-sm font-semibold text-yellow-700">8.1/10</td>
                    <td className="text-right py-3 px-4 text-sm">92%</td>
                    <td className="text-right py-3 px-4 text-sm">3.5%</td>
                    <td className="text-right py-3 px-4 text-sm">€680</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-4 text-sm font-medium">Regional Transport</td>
                    <td className="text-right py-3 px-4 text-sm font-semibold text-orange-700">7.2/10</td>
                    <td className="text-right py-3 px-4 text-sm">85%</td>
                    <td className="text-right py-3 px-4 text-sm">8.2%</td>
                    <td className="text-right py-3 px-4 text-sm">€560</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-4 text-sm font-medium">Local Carriers</td>
                    <td className="text-right py-3 px-4 text-sm font-semibold text-red-700">6.8/10</td>
                    <td className="text-right py-3 px-4 text-sm">78%</td>
                    <td className="text-right py-3 px-4 text-sm">12.4%</td>
                    <td className="text-right py-3 px-4 text-sm">€340</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="flex gap-2 mt-6">
              <Button size="sm" variant="outline">
                View Full Rankings
              </Button>
              <Button size="sm" variant="outline">
                Export Report
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quality Grade Distribution */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">🎯 QUALITY GRADE DISTRIBUTION</h3>
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-4 mb-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Grade A:</span>
                  <span className="text-sm font-semibold text-gray-900">78%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className="bg-green-500 h-3 rounded-full" style={{ width: '78%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Grade B:</span>
                  <span className="text-sm font-semibold text-gray-900">18%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className="bg-yellow-500 h-3 rounded-full" style={{ width: '18%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Grade C:</span>
                  <span className="text-sm font-semibold text-gray-900">4%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className="bg-red-500 h-3 rounded-full" style={{ width: '4%' }}></div>
                </div>
              </div>
            </div>

            <div className="space-y-2 text-sm text-gray-600">
              <div>Downgrade Events (30 days): 12 instances</div>
              <div>Most Common: A → B (67% of downgrades)</div>
              <div>Top Cause: Handling damage during transport</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Financial Insights */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">💰 FINANCIAL INSIGHTS</h3>
        <Card>
          <CardContent className="pt-6">
            <div className="mb-6">
              <h4 className="font-semibold text-gray-900 mb-3">Bound Capital Trend (30 days)</h4>
              <div className="text-sm text-gray-600 mb-2">[Line graph: €145k → €156k, trending up]</div>
              <div className="h-32 bg-gradient-to-r from-blue-100 to-blue-200 rounded-lg flex items-end justify-between px-4 pb-4">
                <div className="w-2 bg-blue-600 rounded-t" style={{ height: '70%' }}></div>
                <div className="w-2 bg-blue-600 rounded-t" style={{ height: '75%' }}></div>
                <div className="w-2 bg-blue-600 rounded-t" style={{ height: '80%' }}></div>
                <div className="w-2 bg-blue-600 rounded-t" style={{ height: '85%' }}></div>
                <div className="w-2 bg-blue-600 rounded-t" style={{ height: '90%' }}></div>
                <div className="w-2 bg-blue-600 rounded-t" style={{ height: '95%' }}></div>
                <div className="w-2 bg-blue-600 rounded-t" style={{ height: '100%' }}></div>
              </div>
            </div>

            <div className="mb-6">
              <h4 className="font-semibold text-gray-900 mb-3">PSP Cost per Movement</h4>
              <div className="text-sm text-gray-600 space-y-2">
                <div>
                  Average: <span className="font-semibold">€1.47</span>{' '}
                  <span className="text-orange-600">(↑ €0.12 vs. last month)</span>
                </div>
                <div className="pl-4 space-y-1">
                  <div>├─ Dachser: €1.39/movement (most efficient)</div>
                  <div>├─ DB Schenker: €1.52/movement</div>
                  <div>└─ Regional: €1.89/movement (least efficient)</div>
                </div>
              </div>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="text-sm text-green-900 font-semibold mb-1">Optimization Opportunity:</div>
              <div className="text-sm text-green-800">Switch 20% of Regional volume to Dachser → Save €280/month</div>
            </div>

            <div className="flex gap-2 mt-6">
              <Button size="sm" variant="outline">
                View Cost Analysis
              </Button>
              <Button size="sm" variant="outline">
                Optimize Routes
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Exception Analysis */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">⚡ EXCEPTION ANALYSIS</h3>
        <Card>
          <CardContent className="pt-6">
            <div className="overflow-x-auto mb-6">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-semibold text-sm text-gray-700">Exception Type</th>
                    <th className="text-right py-3 px-4 font-semibold text-sm text-gray-700">Count</th>
                    <th className="text-right py-3 px-4 font-semibold text-sm text-gray-700">% of Total</th>
                    <th className="text-right py-3 px-4 font-semibold text-sm text-gray-700">Avg Cost</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-4 text-sm">Quantity Discrepancy</td>
                    <td className="text-right py-3 px-4 text-sm">8</td>
                    <td className="text-right py-3 px-4 text-sm">2.2%</td>
                    <td className="text-right py-3 px-4 text-sm">€18.50</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-4 text-sm">Quality Downgrade</td>
                    <td className="text-right py-3 px-4 text-sm">12</td>
                    <td className="text-right py-3 px-4 text-sm">3.3%</td>
                    <td className="text-right py-3 px-4 text-sm">€12.80</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-4 text-sm">Missing POD</td>
                    <td className="text-right py-3 px-4 text-sm">3</td>
                    <td className="text-right py-3 px-4 text-sm">0.8%</td>
                    <td className="text-right py-3 px-4 text-sm">€0</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-4 text-sm">Delayed Delivery</td>
                    <td className="text-right py-3 px-4 text-sm">9</td>
                    <td className="text-right py-3 px-4 text-sm">2.5%</td>
                    <td className="text-right py-3 px-4 text-sm">€45.00</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-4 text-sm">Carrier Challenge</td>
                    <td className="text-right py-3 px-4 text-sm">4</td>
                    <td className="text-right py-3 px-4 text-sm">1.1%</td>
                    <td className="text-right py-3 px-4 text-sm">€28.00</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="text-sm text-gray-600 mb-6">
              Total Exception Cost: <span className="font-semibold">€1,240</span> (0.8% of total value)
            </div>

            <div className="flex gap-2">
              <Button size="sm" variant="outline">
                View All Exceptions
              </Button>
              <Button size="sm" variant="outline">
                Export
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
