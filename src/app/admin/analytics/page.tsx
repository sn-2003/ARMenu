'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

interface AnalyticsData {
  totalMenuViews: number;
  totalDishViews: number;
  avgEngagementTime: number;
  popularItems: Array<{ dishId: number; dishName: string; viewCount: number }>;
  leastInteracted: Array<{ dishId: number; dishName: string; viewCount: number }>;
  categoryPerformance: Array<{ categoryId: number; categoryName: string; viewCount: number }>;
  peakTimes: Array<{ hour: number; count: number; label: string }>;
  cartAdditions: number;
  cartAdditionRate: number;
}

export default function Analytics() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [days, setDays] = useState(7);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/admin/login');
    }
  }, [status, router]);

  useEffect(() => {
    if (session) {
      fetchAnalytics();
    }
  }, [session, days]);

  const fetchAnalytics = async () => {
    try {
      const response = await fetch('/api/trpc/analytics.getRestaurantAnalytics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          json: {
            restaurantId: session?.user?.restaurantId || '',
            days: days,
          },
        }),
      });
      const data = await response.json();
      setAnalytics(data.result?.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching analytics:', error);
      setLoading(false);
    }
  };

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <button
              onClick={() => router.push('/admin/dashboard')}
              className="text-gray-600 hover:text-gray-900 transition"
            >
              ← Back to Dashboard
            </button>
            <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
          </div>
          <div className="flex gap-2">
            <select 
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
              value={days}
              onChange={(e) => setDays(parseInt(e.target.value))}
            >
              <option value={7}>Last 7 days</option>
              <option value={30}>Last 30 days</option>
              <option value={90}>Last 90 days</option>
            </select>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Menu Views</span>
              <span className="text-2xl">👁️</span>
            </div>
            <div className="text-3xl font-bold text-gray-900">{analytics?.totalMenuViews || 0}</div>
            <div className="text-sm text-gray-500 mt-1">Total scans</div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Dish Views</span>
              <span className="text-2xl">🍽️</span>
            </div>
            <div className="text-3xl font-bold text-gray-900">{analytics?.totalDishViews || 0}</div>
            <div className="text-sm text-gray-500 mt-1">Total interactions</div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Avg. Engagement</span>
              <span className="text-2xl">⏱️</span>
            </div>
            <div className="text-3xl font-bold text-gray-900">{analytics?.avgEngagementTime || 0}s</div>
            <div className="text-sm text-gray-500 mt-1">Per session</div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Cart Rate</span>
              <span className="text-2xl">�</span>
            </div>
            <div className="text-3xl font-bold text-gray-900">{analytics?.cartAdditionRate || 0}%</div>
            <div className="text-sm text-gray-500 mt-1">Add to cart rate</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Popular Items */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Popular Items</h2>
            <div className="space-y-3">
              {analytics?.popularItems?.slice(0, 5).map((item, index) => (
                <div key={item.dishId} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-semibold">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-gray-900">{item.dishName}</div>
                    <div className="text-sm text-gray-500">{item.viewCount} views</div>
                  </div>
                  <div className="text-sm text-green-600 font-medium">
                    {((item.viewCount / (analytics.totalDishViews || 1)) * 100).toFixed(1)}%
                  </div>
                </div>
              )) || (
                <div className="text-center py-8 text-gray-500">
                  <div className="text-4xl mb-2">📈</div>
                  <p>No data available yet</p>
                </div>
              )}
            </div>
          </div>

          {/* Least Interacted Items */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Least Interacted Items</h2>
            <div className="space-y-3">
              {analytics?.leastInteracted?.slice(0, 5).map((item, index) => (
                <div key={item.dishId} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 bg-red-100 text-red-600 rounded-full flex items-center justify-center font-semibold">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-gray-900">{item.dishName}</div>
                    <div className="text-sm text-gray-500">{item.viewCount} views</div>
                  </div>
                  <div className="text-sm text-red-600 font-medium">
                    {((item.viewCount / (analytics.totalDishViews || 1)) * 100).toFixed(1)}%
                  </div>
                </div>
              )) || (
                <div className="text-center py-8 text-gray-500">
                  <div className="text-4xl mb-2">�</div>
                  <p>No data available yet</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Category Performance */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Category Performance</h2>
            <div className="space-y-3">
              {analytics?.categoryPerformance?.slice(0, 5).map((cat) => (
                <div key={cat.categoryId} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">{cat.categoryName}</span>
                    <span className="font-medium text-gray-900">{cat.viewCount} views</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-green-600 h-2 rounded-full"
                      style={{
                        width: `${(cat.viewCount / (analytics.categoryPerformance[0]?.viewCount || 1)) * 100}%`
                      }}
                    />
                  </div>
                </div>
              )) || (
                <div className="text-center py-8 text-gray-500">
                  <div className="text-4xl mb-2">📊</div>
                  <p>No category data available yet</p>
                </div>
              )}
            </div>
          </div>

          {/* Peak Times */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Peak Hours</h2>
            <div className="space-y-3">
              {analytics?.peakTimes?.slice(0, 5).map((time) => (
                <div key={time.hour} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center font-semibold text-sm">
                    {time.label}
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-gray-900">{time.count} views</div>
                  </div>
                </div>
              )) || (
                <div className="text-center py-8 text-gray-500">
                  <div className="text-4xl mb-2">⏰</div>
                  <p>No peak time data available yet</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Cart Analytics */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Cart Analytics</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 bg-blue-50 rounded-lg">
              <div className="text-sm text-gray-600 mb-1">Total Cart Additions</div>
              <div className="text-2xl font-bold text-gray-900">{analytics?.cartAdditions || 0}</div>
            </div>
            <div className="p-4 bg-green-50 rounded-lg">
              <div className="text-sm text-gray-600 mb-1">Cart Addition Rate</div>
              <div className="text-2xl font-bold text-gray-900">{analytics?.cartAdditionRate || 0}%</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
