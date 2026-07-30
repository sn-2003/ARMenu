'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

interface AnalyticsData {
  menuViews: number;
  dishViews: Record<string, number>;
  popularItems: Array<{ dishId: number; dishName: string; viewCount: number }>;
  totalOrders: number;
  revenue: number;
}

export default function Analytics() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/admin/login');
    }
  }, [status, router]);

  useEffect(() => {
    if (session) {
      fetchAnalytics();
    }
  }, [session]);

  const fetchAnalytics = async () => {
    try {
      // TODO: Replace with actual tRPC call
      // const data = await trpc.analytics.getRestaurantAnalytics.query({ restaurantId: session.user.restaurantId });
      // setAnalytics(data);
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
            <select className="px-3 py-2 border border-gray-300 rounded-lg text-sm">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>Last 90 days</option>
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
            <div className="text-3xl font-bold text-gray-900">{analytics?.menuViews || 0}</div>
            <div className="text-sm text-green-600 mt-1">+12.5% from last week</div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Total Orders</span>
              <span className="text-2xl">📦</span>
            </div>
            <div className="text-3xl font-bold text-gray-900">{analytics?.totalOrders || 0}</div>
            <div className="text-sm text-green-600 mt-1">+8.3% from last week</div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Revenue</span>
              <span className="text-2xl">💰</span>
            </div>
            <div className="text-3xl font-bold text-gray-900">₹{analytics?.revenue || 0}</div>
            <div className="text-sm text-green-600 mt-1">+15.2% from last week</div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Avg. Order Value</span>
              <span className="text-2xl">📊</span>
            </div>
            <div className="text-3xl font-bold text-gray-900">
              ₹{analytics?.totalOrders && analytics?.revenue 
                ? Math.round(analytics.revenue / analytics.totalOrders) 
                : 0}
            </div>
            <div className="text-sm text-gray-500 mt-1">Per order</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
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
                    {((item.viewCount / (analytics.menuViews || 1)) * 100).toFixed(1)}%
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

          {/* Dish Views Breakdown */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Dish Views Breakdown</h2>
            <div className="space-y-3">
              {Object.entries(analytics?.dishViews || {}).slice(0, 5).map(([dishId, views]) => (
                <div key={dishId} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Dish #{dishId}</span>
                    <span className="font-medium text-gray-900">{views} views</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full"
                      style={{
                        width: `${(views / (analytics?.menuViews || 1)) * 100}%`
                      }}
                    />
                  </div>
                </div>
              )) || (
                <div className="text-center py-8 text-gray-500">
                  <div className="text-4xl mb-2">📊</div>
                  <p>No view data available yet</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="mt-6 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-gray-600">New order placed - Table #4</span>
              <span className="text-gray-400 ml-auto">2 minutes ago</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span className="text-gray-600">Menu viewed by 3 customers</span>
              <span className="text-gray-400 ml-auto">15 minutes ago</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
              <span className="text-gray-600">Popular dish "Spicy Pizza" viewed 12 times</span>
              <span className="text-gray-400 ml-auto">1 hour ago</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              <span className="text-gray-600">Revenue milestone: ₹10,000 reached today</span>
              <span className="text-gray-400 ml-auto">3 hours ago</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
