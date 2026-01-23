import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

export default function SettingsPage() {
  return (
    <div className="p-8 max-w-5xl mx-auto">
      <h2 className="text-2xl font-semibold text-gray-900 mb-6">Settings</h2>

      <Card>
        <CardHeader>
          <CardTitle>Configuration</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12 text-gray-500">
            <p className="text-lg mb-2">Settings page is out of scope for MVP</p>
            <p className="text-sm">This page will include user preferences, company configuration, and system settings.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
