'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

interface Mood {
  id: string;
  name: string;
  displayName: string;
  emoji: string | null;
  dishIds: string[];
}

interface Pairing {
  id: string;
  dishName: string;
  pairedDishNames: string[];
}

export default function Settings() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'moods' | 'pairings'>('moods');
  const [moods, setMoods] = useState<Mood[]>([]);
  const [pairings, setPairings] = useState<Pairing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/admin/login');
    }
  }, [status, router]);

  useEffect(() => {
    if (session) {
      fetchSettings();
    }
  }, [session]);

  const fetchSettings = async () => {
    try {
      // TODO: Replace with actual tRPC calls
      // const moodsData = await trpc.menu.getMoods.query({ restaurantId: session.user.restaurantId });
      // const pairingsData = await trpc.menu.getPairings.query({ restaurantId: session.user.restaurantId });
      // setMoods(moodsData);
      // setPairings(pairingsData);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching settings:', error);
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
            <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setActiveTab('moods')}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              activeTab === 'moods'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            Moods
          </button>
          <button
            onClick={() => setActiveTab('pairings')}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              activeTab === 'pairings'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            Pairings
          </button>
        </div>

        {activeTab === 'moods' ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Mood Configuration</h2>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                + Add Mood
              </button>
            </div>
            
            <div className="space-y-4">
              {moods.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <div className="text-4xl mb-2">😊</div>
                  <p>No moods configured yet</p>
                </div>
              ) : (
                moods.map((mood) => (
                  <div key={mood.id} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{mood.emoji || '😊'}</span>
                        <div>
                          <div className="font-medium text-gray-900">{mood.displayName}</div>
                          <div className="text-sm text-gray-500">{mood.name}</div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button className="text-blue-600 hover:text-blue-800 transition">Edit</button>
                        <button className="text-red-600 hover:text-red-800 transition">Delete</button>
                      </div>
                    </div>
                    <div className="mt-2 text-sm text-gray-600">
                      {mood.dishIds.length} dishes assigned
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Dish Pairings</h2>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                + Add Pairing
              </button>
            </div>
            
            <div className="space-y-4">
              {pairings.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <div className="text-4xl mb-2">🍽️</div>
                  <p>No pairings configured yet</p>
                </div>
              ) : (
                pairings.map((pairing) => (
                  <div key={pairing.id} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="font-medium text-gray-900 mb-1">
                          {pairing.dishName}
                        </div>
                        <div className="text-sm text-gray-600">
                          Pairs well with: {pairing.pairedDishNames.join(', ')}
                        </div>
                      </div>
                      <div className="flex gap-2 ml-4">
                        <button className="text-blue-600 hover:text-blue-800 transition">Edit</button>
                        <button className="text-red-600 hover:text-red-800 transition">Delete</button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
