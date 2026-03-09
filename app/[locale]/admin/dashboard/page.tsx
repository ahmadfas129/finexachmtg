import { getAuthUser } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { redirect } from 'next/navigation';
import Link from 'next/link';

export default async function AdminDashboardPage() {
  const user = await getAuthUser();

  if (!user || user.role !== 'admin') {
    redirect('/admin/login');
  }

  const stats = await prisma.$transaction([
    prisma.user.count(),
    prisma.subscription.count(),
    prisma.payment.aggregate({ _sum: { amount: true } }),
  ]);

  const allUsers = await prisma.user.findMany({
    include: {
      subscriptions: {
        orderBy: { createdAt: 'desc' },
        take: 1,
      },
      _count: {
        select: { payments: true },
      },
    },
    orderBy: { createdAt: 'desc' },
  });

  const recentPayments = await prisma.payment.findMany({
    include: {
      user: {
        select: { name: true, email: true },
      },
    },
    orderBy: { createdAt: 'desc' },
    take: 10,
  });

  const totalUsers = stats[0];
  const totalSubscriptions = stats[1];
  const totalRevenue = (stats[2]._sum.amount || 0) / 100;

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
              <p className="text-gray-300">Finexa Capital Markets Management</p>
            </div>
            <form action="/api/auth/logout" method="POST">
              <button
                type="submit"
                className="bg-red-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-red-700 transition"
              >
                Logout
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <div className="text-gray-600 text-sm font-semibold mb-2">TOTAL USERS</div>
            <div className="text-4xl font-bold text-blue-900">{totalUsers}</div>
            <div className="text-green-600 text-sm mt-2">+12% this month</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <div className="text-gray-600 text-sm font-semibold mb-2">ACTIVE SUBSCRIPTIONS</div>
            <div className="text-4xl font-bold text-blue-900">{totalSubscriptions}</div>
            <div className="text-green-600 text-sm mt-2">+8% this month</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <div className="text-gray-600 text-sm font-semibold mb-2">TOTAL REVENUE</div>
            <div className="text-4xl font-bold text-blue-900">${totalRevenue.toFixed(2)}</div>
            <div className="text-green-600 text-sm mt-2">+15% this month</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <div className="text-gray-600 text-sm font-semibold mb-2">AVG. REVENUE/USER</div>
            <div className="text-4xl font-bold text-blue-900">
              ${totalUsers > 0 ? (totalRevenue / totalUsers).toFixed(2) : '0.00'}
            </div>
            <div className="text-green-600 text-sm mt-2">+5% this month</div>
          </div>
        </div>

        {/* Users Table */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">All Users</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Name</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Email</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Role</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Subscription</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Payments</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Joined</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
              {allUsers.map((u: any) => (
                  <tr key={u.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm text-gray-900">{u.name}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{u.email}</td>
                    <td className="px-4 py-3 text-sm">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          u.role === 'admin'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-blue-100 text-blue-800'
                        }`}
                      >
                        {u.role}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-900">
                      {u.subscriptions[0]?.planName || 'None'}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-900">{u._count.payments}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {new Date(u.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Payments */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Payments</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Date</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">User</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Email</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Amount</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {recentPayments.map((payment: any) => (
                  <tr key={payment.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm text-gray-900">
                      {new Date(payment.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-900">{payment.user.name}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{payment.user.email}</td>
                    <td className="px-4 py-3 text-sm text-gray-900 font-semibold">
                      ${(payment.amount / 100).toFixed(2)}
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          payment.status === 'succeeded'
                            ? 'bg-green-100 text-green-800'
                            : payment.status === 'pending'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {payment.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
