import { Link } from 'react-router-dom';

export default function AdminPanel() {
  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="mx-auto max-w-6xl">
        {/* Page Header */}
        <header className="mb-8 border-b border-slate-200 pb-5">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Admin Panel
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Select a module below to manage users, assemblies, and system data.
          </p>
        </header>

        {/* Dashboard Cards Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {/* Users Dashboard Card */}
          <Link
            to="/admin-users-dashboard"
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-blue-500 hover:shadow-md"
          >
            <div>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                {/* User Group Icon */}
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h2 className="text-lg font-semibold text-slate-900 group-hover:text-blue-600">
                Users Dashboard
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Manage user accounts, roles, permissions, and activity logs.
              </p>
            </div>

            <div className="mt-6 flex items-center text-sm font-medium text-blue-600">
              Open Dashboard
              <span className="ml-1 transition-transform group-hover:translate-x-1">&rarr;</span>
            </div>
          </Link>

          {/* Assembly Dashboard Card */}
          <Link
            to="/admin-assembly-dashboard"
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-indigo-500 hover:shadow-md"
          >
            <div>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition-colors group-hover:bg-indigo-600 group-hover:text-white">
                {/* Assembly / Layers Icon */}
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <h2 className="text-lg font-semibold text-slate-900 group-hover:text-indigo-600">
                Assembly Dashboard
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Monitor assembly workflows, configurations, and status metrics.
              </p>
            </div>

            <div className="mt-6 flex items-center text-sm font-medium text-indigo-600">
              Open Dashboard
              <span className="ml-1 transition-transform group-hover:translate-x-1">&rarr;</span>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
