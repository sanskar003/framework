import { useState, useEffect } from "react";
import { getAdminAssemblyDashboard } from "../services/api";

export default function AdminAssemblyDashboard() {
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        setLoading(true);
        const response = await getAdminAssemblyDashboard();
        
        // Maps directly to your standard structural backend JSON format
        if (response.success) {
          setDashboardData(response.data);
        }
      } catch (err: any) {
        setError(err.message || "Could not synchronize live database metrics.");
      } finally {
        setLoading(false);
      }
    };

    fetchMetrics();
  }, []);

  if (loading) return <div className="p-6 text-sm text-slate-500 font-medium">Loading system metrics...</div>;
  if (error) return <div className="p-6 text-sm text-red-500 font-medium">Error: {error}</div>;
  if (!dashboardData) return null;

  const { metrics, productDistribution, recentAssemblies } = dashboardData;

  return (
    <section className="min-w-0 flex-1 bg-slate-50 p-6">
      {/* Header Context Frame */}
      <div className="mb-6 w-full flex justify-between items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-rose-600">
            Admin Management
          </p>
          <h1 className="mt-1 text-2xl font-bold text-slate-900">
            Global Assembly Control Panel
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Live database view across all scanning floor records.
          </p>
        </div>
      </div>

      {/* Database KPI Summary Cards Row */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Total Assemblies Init</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">{metrics.totalAssemblies}</p>
          <p className="mt-1 text-xs text-slate-400">Total collection items count</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Completed Builds</p>
          <p className="mt-2 text-3xl font-bold text-emerald-600">{metrics.completedAssemblies}</p>
          <p className="mt-1 text-xs text-emerald-600">✓ Ready profiles</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Pending Cycles</p>
          <p className="mt-2 text-3xl font-bold text-amber-500">{metrics.pendingAssemblies}</p>
          <p className="mt-1 text-xs text-amber-500">⚠ Scanning active</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Total Parts Validated</p>
          <p className="mt-2 text-3xl font-bold text-blue-600">{metrics.totalPartsScanned}</p>
          <p className="mt-1 text-xs text-slate-400">Child arrays scanned total</p>
        </div>
      </div>

      {/* Main Analysis and Matrix breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Side: Product Breakdown distribution metrics */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm h-fit">
          <h2 className="text-sm font-semibold uppercase text-slate-400 tracking-wider mb-4">
            Batch Distribution Matrix
          </h2>
          <div className="space-y-3">
            {Object.keys(productDistribution).length === 0 ? (
              <p className="text-xs text-slate-400">No profile iterations found.</p>
            ) : (
              Object.entries(productDistribution).map(([productCode, count]) => (
                <div key={productCode} className="flex justify-between items-center border-b border-slate-100 pb-2 last:border-0 last:pb-0">
                  <span className="font-mono text-sm font-semibold text-slate-700">{productCode}</span>
                  <span className="bg-slate-50 border border-slate-200 text-slate-700 text-xs px-2.5 py-0.5 rounded-xl font-bold">
                    {count as number} runs
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right Side: Global History Audit Logs list */}
        <div className="lg:col-span-2 space-y-3">
          <h2 className="text-sm font-semibold uppercase text-slate-400 tracking-wider mb-1">
            Global Database Activity Log
          </h2>
          {recentAssemblies.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <p className="text-sm text-slate-500">Zero active document entries found inside DB clusters.</p>
            </div>
          ) : (
            recentAssemblies.map((assembly: any) => (
              <div key={assembly._id} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm hover:border-slate-300 transition-colors">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                        assembly.status === "COMPLETE" 
                          ? "bg-emerald-50 text-emerald-700 border-emerald-100" 
                          : "bg-amber-50 text-amber-700 border-amber-100"
                      }`}>
                        {assembly.status}
                      </span>
                      <h3 className="text-base font-bold text-slate-900 font-mono">#{assembly.assemblyNumber}</h3>
                    </div>
                    <p className="mt-1 text-xs text-slate-500 font-mono">
                      Product Ref: <span className="font-semibold text-slate-700">{assembly.productCode}</span> 
                      {" | "} Parent Container: <span className="font-semibold text-slate-700">{assembly.parentBarcode}</span>
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-400 font-medium">
                      Updated: {new Date(assembly.updatedAt).toLocaleTimeString()}
                    </p>
                    <p className="mt-1 text-xs font-semibold bg-slate-50 border border-slate-200 px-2 py-0.5 rounded-full w-fit ml-auto">
                      {assembly.children?.length || 0} Parts Logged
                    </p>
                  </div>
                </div>

                {/* Sub-components items rendering map */}
                {assembly.children?.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap gap-1.5">
                    {assembly.children.map((child: any, idx: number) => (
                      <span key={idx} className="text-[10px] font-mono bg-slate-50 text-slate-600 border border-slate-200 px-2 py-0.5 rounded">
                        {child.partType} ({child.partNumber})
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))
          )}
        </div>

      </div>
    </section>
  );
}
