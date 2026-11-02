import { useState } from "react";
import { useAssemblyStore, type CompletedAssembly } from "../store/assemblyStore";

export default function ShowScannedPart() {
  const completedAssemblies = useAssemblyStore((state) => state.completedAssemblies);
  const activeProduct = useAssemblyStore((state) => state.product);

  const totalAssemblies = completedAssemblies.length;
  const totalParts = completedAssemblies.reduce(
    (total, assembly) => total + (assembly.parts?.length || 0),
    0
  );
  // console.log(completedAssemblies)

  return (
    <section className="min-w-0 flex-1 bg-slate-50 p-6">
      {/* Header */}
      <div className="mb-6 w-full flex justify-between items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
            Assembly Dashboard
          </p>
          <h1 className="mt-1 text-2xl font-bold text-slate-900">
            Completed Assemblies
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Real-time tracking overview of completed product components.
          </p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Completed Assemblies</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">{totalAssemblies}</p>
          <p className="mt-1 text-xs text-green-600">✓ Successfully built</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Parts Scanned</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">{totalParts}</p>
          <p className="mt-1 text-xs text-slate-500">Across history logs</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Active Build Profile</p>
          <p className="mt-2 text-lg font-bold text-slate-900 truncate">
            {activeProduct ? activeProduct.name : "No active session"}
          </p>
          {/* <p className="mt-1 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 gap-2 text-xs text-slate-500 "> */}
          <p className="mt-1 flex flex-wrap gap-2 text-xs text-slate-500 ">
            {/* {activeProduct ? `${activeProduct.requiredPartTypes || 4} components required` : "--"} */}
            {activeProduct ? 
            activeProduct.requiredPartTypes.map((val, idx) => (
              <p key={idx} className="bg-white border border-slate-200 w-fit px-4 sm:px-4 md:px-2 py-1 rounded-xl shadow-sm">{val}</p>
            )) 
            : "--"}
          </p>
        </div>
      </div>

      {/* Assembly List */}
      <div className="space-y-3">
        {completedAssemblies.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <p className="text-sm font-medium text-slate-500">No logs found on this station.</p>
            <p className="mt-1 text-xs text-slate-400">
              Validated completions populate here automatically.
            </p>
          </div>
        ) : (
          completedAssemblies.map((assembly) => (
            <AssemblyCard key={assembly.assemblyNumber} assembly={assembly} />
          ))
        )}
      </div>
    </section>
  );
}

function AssemblyCard({ assembly }: { assembly: CompletedAssembly }) {
  const [isOpen, setIsOpen] = useState(false);

  // Fallback helper for formatting timestamp strings cleanly
  const formatTime = (dateInput: string) => {
    try {
      return new Date(dateInput).toLocaleString();
    } catch {
      return "Unknown timestamp";
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      {/* Clickable Header Accordion Trigger */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex w-full items-center justify-between px-5 py-4 text-left transition hover:bg-slate-50"
      >
        <div className="flex items-center gap-4">
          <div
            className={`flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-500 transition-transform ${
              isOpen ? "rotate-180" : ""
            }`}
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="m19 9-7 7-7-7" />
            </svg>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-bold text-slate-900">{assembly.assemblyNumber}</h2>
              <span className="rounded-full bg-green-100 px-2.5 py-1 text-[10px] font-bold text-green-700">
                ✓ COMPLETED
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Parent Barcode: <span className="font-semibold text-slate-700">{assembly.parentBarcode}</span>
            </p>
          </div>
        </div>
        <div className="hidden text-right sm:block">
          <p className="text-[10px] font-medium uppercase tracking-wide text-slate-400">Log Timestamp</p>
          <p className="text-xs font-medium text-slate-600">{formatTime(assembly.completedAt)}</p>
        </div>
      </button>

      {/* Expandable Breakdown Details */}
      {isOpen && (
        <div className="border-t border-slate-200 bg-slate-50/50 p-5">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Scanned Components</h3>
              <p className="mt-0.5 text-xs text-slate-500">Parts assigned during run build</p>
            </div>
            <span className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
              {assembly.parts?.length || 0} Parts
            </span>
          </div>

          {/* Parts Grid Grid Alignment Fix */}
          <div className="grid grid-cols-1 gap-3 md:grid-cols-4 lg:grid-cols-4">
            {assembly.parts?.map((part) => (
              <div key={part.barcode} className="rounded-lg border border-slate-200 bg-white p-2 md:p-4 lg:p-4 shadow-sm">
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-xs font-bold text-blue-600">
                    {part.partType
                      ? part.partType
                          .split("_")
                          .map((word) => word[0])
                          .join("")
                          .slice(0, 2)
                      : "PT"}
                  </div>
                  <span className="rounded-full bg-green-100 px-2 py-1 text-[9px] font-bold text-green-700">
                    ✓ SCANNED
                  </span>
                </div>
                  <p className="text-xs font-bold text-slate-900 truncate">{part.partType}</p>
                  <p className="mt-1 text-[11px] text-slate-500 truncate">{part.partNumber}</p>
                  <div className="mt-3 rounded-md bg-slate-100 px-2.5 py-2">
                  <p className="font-mono text-[11px] font-semibold text-slate-700 truncate">
                    {part.barcode}
                  </p>
                  </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
