'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/language-context';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function AdminDashboard() {
  const { t } = useLanguage();

  const mockData = {
    merchant: {
      name: 'Demo Merchant Ltd',
      email: 'demo@merchant.com',
      status: 'Active',
      joinDate: '2024-01-15'
    },
    applications: [
      { id: 'APP001', type: 'Payment Gateway', status: 'Approved', date: '2024-10-01' },
      { id: 'APP002', type: 'API Integration', status: 'Pending', date: '2024-10-05' },
      { id: 'APP003', type: 'Cloud Hosting', status: 'In Review', date: '2024-10-07' }
    ]
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Bright Background */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-90 bg-tech-enhanced"
          style={{
            backgroundImage: 'url(https://thumbs.dreamstime.com/b/abstract-digital-data-stream-world-glowing-code-binary-network-technology-concept-353218522.jpg)'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-950 opacity-30" />
      </div>

      <div className="relative z-10 min-h-screen flex flex-col">
        <Navigation />

        <main className="flex-1 py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Header */}
            <div className="mb-8">
              <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-white font-inter">
                  {t('adminDashboard')}
                </h1>
                <Link
                  href="/admin"
                  className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all shadow-md font-inter font-semibold"
                >
                  Logout
                </Link>
              </div>
              <p className="text-blue-200 text-sm mt-2 font-inter">Static Demo Dashboard - No real functionality</p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Merchant Profile */}
              <div className="lg:col-span-1">
                <div className="bg-blue-900 bg-opacity-20 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-blue-400">
                  <h2 className="text-xl font-bold text-white mb-4 flex items-center font-inter">
                    <span className="mr-2">👤</span>
                    {t('merchantProfile')}
                  </h2>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-blue-300 font-medium text-sm font-inter">Company Name</label>
                      <p className="text-white font-inter">{mockData.merchant.name}</p>
                    </div>

                    <div>
                      <label className="block text-blue-300 font-medium text-sm font-inter">Email</label>
                      <p className="text-white font-inter">{mockData.merchant.email}</p>
                    </div>

                    <div>
                      <label className="block text-blue-300 font-medium text-sm font-inter">Status</label>
                      <span className="inline-block bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        {mockData.merchant.status}
                      </span>
                    </div>

                    <div>
                      <label className="block text-blue-300 font-medium text-sm font-inter">Member Since</label>
                      <p className="text-white font-inter">{mockData.merchant.joinDate}</p>
                    </div>
                  </div>

                  <button className="w-full mt-6 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-2 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all font-semibold font-inter shadow-md">
                    Edit Profile
                  </button>
                </div>
              </div>

              {/* Contract Upload & Application Status */}
              <div className="lg:col-span-2">
                <div className="space-y-8">
                  {/* Contract Upload */}
                  <div className="bg-blue-900 bg-opacity-20 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-blue-400">
                    <h2 className="text-xl font-bold text-white mb-4 flex items-center font-inter">
                      <span className="mr-2">📄</span>
                      {t('contractUpload')}
                    </h2>

                    <div className="border-2 border-dashed border-blue-300 bg-blue-800 p-8 text-center rounded-xl">
                      <div className="text-4xl mb-4">📁</div>
                      <p className="text-blue-300 mb-4 font-inter">Drag and drop your contract files here</p>
                      <button className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all font-semibold font-inter shadow-md">
                        Browse Files
                      </button>
                    </div>

                    <div className="mt-4">
                      <h3 className="font-semibold text-white mb-2 font-inter">Recent Uploads:</h3>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center bg-blue-800 p-3 rounded-lg border border-blue-400">
                          <span className="text-white font-inter">contract_v2.pdf</span>
                          <span className="text-green-600 text-sm font-semibold">✓ Approved</span>
                        </div>
                        <div className="flex justify-between items-center bg-blue-800 p-3 rounded-lg border border-blue-400">
                          <span className="text-white font-inter">terms_agreement.pdf</span>
                          <span className="text-yellow-600 text-sm font-semibold">⏳ Pending</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Application Status */}
                  <div className="bg-blue-900 bg-opacity-20 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-blue-400">
                    <h2 className="text-xl font-bold text-white mb-4 flex items-center font-inter">
                      <span className="mr-2">📊</span>
                      {t('applicationStatus')}
                    </h2>

                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b-2 border-blue-400">
                            <th className="text-left text-white font-semibold py-3 font-inter">Application ID</th>
                            <th className="text-left text-white font-semibold py-3 font-inter">Type</th>
                            <th className="text-left text-white font-semibold py-3 font-inter">Status</th>
                            <th className="text-left text-white font-semibold py-3 font-inter">Date</th>
                          </tr>
                        </thead>
                        <tbody>
                          {mockData.applications.map((app) => (
                            <tr key={app.id} className="border-b border-blue-600 hover:bg-blue-800 transition-colors">
                              <td className="text-white py-3 font-inter">{app.id}</td>
                              <td className="text-white py-3 font-inter">{app.type}</td>
                              <td className="py-3">
                                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                  app.status === 'Approved' ? 'bg-green-500 text-white' :
                                  app.status === 'Pending' ? 'bg-yellow-500 text-white' :
                                  'bg-blue-8000 text-white'
                                }`}>
                                  {app.status}
                                </span>
                              </td>
                              <td className="text-white py-3 font-inter">{app.date}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <button className="mt-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all font-semibold font-inter shadow-md">
                      New Application
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}
