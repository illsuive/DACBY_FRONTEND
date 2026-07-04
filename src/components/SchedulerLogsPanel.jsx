import React from 'react';
import { useOrderStore } from '../store/useOrderStore.js';
import { CheckCircle2, XCircle, Terminal } from 'lucide-react';

export default function SchedulerLogsPanel() {
  const { logs, logsLoading, logsError, fetchSchedulerLogs } = useOrderStore();

  if (logsError) return (
    <div className="alert alert-error shadow-sm justify-between">
      <span>{logsError}</span>
      <button onClick={fetchSchedulerLogs} className="btn btn-sm btn-ghost border-white">Retry</button>
    </div>
  );

  if (logsLoading) return (
    <div className="text-center text-sm font-mono py-12 opacity-60 animate-pulse text-base-content">
      Tracing cron records from MongoDB pipeline...
    </div>
  );

  if (!logs || logs.length === 0) return (
    <div className="bg-slate-900 text-slate-400 rounded-xl border border-slate-800 shadow-xl p-12 text-center font-mono space-y-2">
      <Terminal className="h-8 w-8 mx-auto opacity-40 text-indigo-400 animate-pulse" />
      <h3 className="text-sm font-bold text-slate-200">No Logs Discovered</h3>
      <p className="text-xs opacity-60">The background loop hasn't committed data yet. Try running it manually via Postman.</p>
    </div>
  );

  return (
    <div className="bg-slate-900 text-slate-100 rounded-xl border border-slate-800 shadow-xl p-6 font-mono">
      <div className="flex items-center gap-3 border-b border-slate-800 pb-4 mb-4">
        <Terminal className="h-5 w-5 text-indigo-400" />
        <h2 className="text-base font-bold">Cron Scheduler Automation Output Logs</h2>
      </div>
      
      {/* Container height set to standard responsive max height tailwind classes */}
      <div className="space-y-3 max-h-125 overflow-y-auto text-xs pr-1">
        {logs.map((log, index) => {
          // Robust timestamp parsing guard
          const logDate = log.createdAt || log.triggeredAt;
          const formattedDate = logDate ? new Date(logDate).toLocaleString() : 'JUST NOW';
          
          return (
            /* 💡 FIXED: Safe fallback key combining index and ID parameters */
            <div 
              key={log._id || `log-key-${index}-${Date.now()}`} 
              className="p-3 rounded bg-slate-950 border border-slate-800/60 flex items-start justify-between gap-4 hover:border-slate-700 transition-colors"
            >
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  {log.status === 'SUCCESS' ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                  ) : (
                    <XCircle className="h-4 w-4 text-rose-400 shrink-0" />
                  )}
                  <span className={log.status === 'SUCCESS' ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>
                    [{log.status}]
                  </span>
                  <span className="text-slate-500 font-semibold">{formattedDate}</span>
                </div>
                <p className="text-slate-300 mt-1 pl-6 leading-relaxed select-text">{log.details || 'No trace text details provided.'}</p>
              </div>
              
              <div className="text-right text-[10px] text-slate-500 shrink-0 space-y-0.5">
                <p>Updates: <span className="text-slate-300 font-bold">{log.ordersProcessed ?? 0}</span></p>
                <p>Execution: <span className="text-indigo-400 font-bold">{log.executionTimeMs ?? 0}ms</span></p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}