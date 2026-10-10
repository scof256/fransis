"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Download, ArrowUpDown, Search, ChevronDown, ChevronUp } from "lucide-react";

export default function DataPage() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [retryCount, setRetryCount] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: 'createdAt', direction: 'desc' });
  const [expandedRecord, setExpandedRecord] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setLoadError('');
      try {
        const response = await fetch('/api/data');
        if (!response.ok) throw new Error(response.status === 401 ? 'Sign in to view submissions.' : 'Unable to load submissions from the database.');
        const result = await response.json();
        setData(result);
      } catch (error) {
        console.error("Failed to fetch data", error);
        setLoadError(error instanceof Error ? error.message : 'Unable to load submissions.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [retryCount]);

  const downloadCSV = () => {
    if (data.length === 0) return;
    
    const allKeys = new Set<string>();
    data.forEach(item => Object.keys(item).forEach(key => allKeys.add(key)));
    const headers = Array.from(allKeys);
    
    const csvRows = [];
    csvRows.push(headers.join(','));
    
    data.forEach(row => {
      const values = headers.map(header => {
        const val = row[header];
        let strVal = '';
        if (Array.isArray(val)) {
          strVal = val.join('; ');
        } else {
          strVal = '' + (val ?? '');
        }
        const escaped = strVal.replace(/"/g, '""');
        return `"${escaped}"`;
      });
      csvRows.push(values.join(','));
    });
    
    const csvString = csvRows.join('\n');
    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `investigator_data_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const requestSort = (key: string) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const sortedData = [...data].sort((a, b) => {
    if (a[sortConfig.key] < b[sortConfig.key]) {
      return sortConfig.direction === 'asc' ? -1 : 1;
    }
    if (a[sortConfig.key] > b[sortConfig.key]) {
      return sortConfig.direction === 'asc' ? 1 : -1;
    }
    return 0;
  });

  const filteredData = sortedData.filter(item => {
    const searchString = `${item.outletId} ${item.facilityName ?? ''} ${item.interviewerCode} ${item.district} ${item.county} ${item.subCounty}`.toLowerCase();
    return searchString.includes(searchTerm.toLowerCase());
  });

  const formatKeyName = (key: string) => {
    return key
      .replace(/_/g, ' ')
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, str => str.toUpperCase());
  };

  return (
    <>
      <main className="min-h-screen pt-24 pb-32 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-12 gap-6">
          <div>
            <h1 className="text-display-lg text-4xl md:text-5xl font-extrabold tracking-tighter text-primary leading-none mb-2">
              Data <span className="text-secondary italic">Reports</span>
            </h1>
            <p className="text-on-surface-variant font-medium text-lg">View, filter, and export your field intelligence data.</p>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={downloadCSV}
              disabled={data.length === 0}
              className="flex items-center gap-2 bg-gradient-to-br from-[#00E5FF] to-[#00b8cc] text-[#041329] px-6 py-3 rounded-xl font-bold tracking-widest uppercase text-xs shadow-[0_0_15px_rgba(0,229,255,0.4)] hover:opacity-90 transition-all active:scale-98 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Download className="w-4 h-4" />
              Export CSV
            </button>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="w-12 h-12 border-4 border-secondary border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : loadError ? (
          <div role="alert" className="rounded-[2rem] border border-rose-300/30 bg-rose-300/10 p-8 text-rose-200">
            <p>{loadError}</p>
            <button type="button" onClick={() => setRetryCount((count) => count + 1)} className="mt-4 rounded-xl border border-rose-300/30 px-4 py-2 font-bold">Retry</button>
          </div>
        ) : data.length === 0 ? (
          <div className="bg-surface-container-lowest/50 p-12 rounded-[2rem] border border-white/5 text-center">
            <span className="material-symbols-outlined text-6xl text-on-surface-variant/50 mb-4">database_off</span>
            <p className="text-on-surface-variant text-lg font-medium">No data collected yet.</p>
            <Link href="/" className="text-secondary hover:text-secondary-container mt-4 inline-block font-bold tracking-widest uppercase text-sm">Go collect some data</Link>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Filters */}
            <div className="bg-surface-container-lowest/50 p-6 rounded-2xl border border-white/5 flex flex-col sm:flex-row items-center gap-4">
              <div className="relative flex-1 w-full">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-on-surface-variant/50" />
                </div>
                <input
                  type="text"
                  placeholder="Search by Outlet ID, Interviewer, or Location..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="block w-full pl-12 pr-4 py-3 bg-surface-container-high border border-white/5 rounded-xl text-primary placeholder-on-surface-variant/50 focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-transparent transition-all"
                />
              </div>
              <div className="text-sm font-bold tracking-widest uppercase text-on-surface-variant whitespace-nowrap">
                Showing <span className="text-secondary">{filteredData.length}</span> of {data.length}
              </div>
            </div>

            {/* Data Table */}
            <div className="bg-surface-container-lowest/50 rounded-2xl border border-white/5 overflow-hidden">
              <div className="grid gap-3 p-3 md:hidden">
                {filteredData.map((record) => (
                  <article key={record.id} className="rounded-xl border border-white/10 bg-surface-container-low p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h2 className="truncate font-bold text-primary">{record.outletId}</h2>
                        <p className="mt-1 truncate text-xs text-on-surface-variant">Interviewer {record.interviewerCode}</p>
                      </div>
                      <span className="shrink-0 rounded-full border border-secondary/30 bg-secondary-container/20 px-2.5 py-1 text-[10px] font-bold uppercase text-secondary">Scenario {record.scenario}</span>
                    </div>
                    <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                      <div><p className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">Location</p><p className="mt-1 text-primary">{record.district}, {record.county}</p></div>
                      <div><p className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">Interview date</p><p className="mt-1 text-primary">{record.date} {record.time}</p></div>
                    </div>
                    <button type="button" onClick={() => setExpandedRecord(record.id === expandedRecord ? null : record.id)} aria-expanded={expandedRecord === record.id} className="mt-4 flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-white/10 text-xs font-bold uppercase tracking-widest text-secondary">
                      {expandedRecord === record.id ? <>Hide details <ChevronUp className="h-4 w-4" /></> : <>View details <ChevronDown className="h-4 w-4" /></>}
                    </button>
                    {expandedRecord === record.id && (
                      <dl className="mt-4 grid gap-3 border-t border-white/10 pt-4">
                        {Object.entries(record).filter(([key]) => !['id', 'outletId', 'interviewerCode', 'district', 'county', 'scenario', 'date', 'time', 'createdAt'].includes(key)).map(([key, value]) => (
                          <div key={key} className="rounded-lg bg-surface-container-high p-3">
                            <dt className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">{formatKeyName(key)}</dt>
                            <dd className="mt-1 break-words text-sm text-primary">{value === null || value === undefined || value === '' ? 'Not provided' : Array.isArray(value) ? value.join(', ') : String(value)}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                  </article>
                ))}
                {filteredData.length === 0 && <p className="py-10 text-center text-on-surface-variant">No records match your search.</p>}
              </div>
              <div className="hidden overflow-x-auto md:block">
                <table className="min-w-full divide-y divide-white/5">
                  <thead className="bg-surface-container-low">
                    <tr>
                      <th onClick={() => requestSort('outletId')} className="cursor-pointer px-6 py-4 text-left text-xs font-bold text-on-surface-variant uppercase tracking-widest hover:bg-surface-container-high transition-colors">
                        <div className="flex items-center gap-2">Outlet ID <ArrowUpDown className="w-4 h-4" /></div>
                      </th>
                      <th onClick={() => requestSort('interviewerCode')} className="cursor-pointer px-6 py-4 text-left text-xs font-bold text-on-surface-variant uppercase tracking-widest hover:bg-surface-container-high transition-colors">
                        <div className="flex items-center gap-2">Interviewer <ArrowUpDown className="w-4 h-4" /></div>
                      </th>
                      <th onClick={() => requestSort('district')} className="cursor-pointer px-6 py-4 text-left text-xs font-bold text-on-surface-variant uppercase tracking-widest hover:bg-surface-container-high transition-colors">
                        <div className="flex items-center gap-2">Location <ArrowUpDown className="w-4 h-4" /></div>
                      </th>
                      <th onClick={() => requestSort('scenario')} className="cursor-pointer px-6 py-4 text-left text-xs font-bold text-on-surface-variant uppercase tracking-widest hover:bg-surface-container-high transition-colors">
                        <div className="flex items-center gap-2">Scenario <ArrowUpDown className="w-4 h-4" /></div>
                      </th>
                      <th onClick={() => requestSort('date')} className="cursor-pointer px-6 py-4 text-left text-xs font-bold text-on-surface-variant uppercase tracking-widest hover:bg-surface-container-high transition-colors">
                        <div className="flex items-center gap-2">Date <ArrowUpDown className="w-4 h-4" /></div>
                      </th>
                      <th className="px-6 py-4 text-right text-xs font-bold text-on-surface-variant uppercase tracking-widest">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {filteredData.map((record) => (
                      <React.Fragment key={record.id}>
                        <tr className="hover:bg-surface-container-low transition-colors group">
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-primary">{record.outletId}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-on-surface-variant">{record.interviewerCode}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-on-surface-variant">{record.district}, {record.county}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm">
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase bg-secondary-container/20 text-secondary border border-secondary/30">
                              Scenario {record.scenario}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-on-surface-variant">{record.date} {record.time}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <button 
                              onClick={() => setExpandedRecord(record.id === expandedRecord ? null : record.id)}
                              className="text-secondary hover:text-secondary-container flex items-center justify-end gap-2 w-full font-bold tracking-widest uppercase text-xs transition-colors"
                            >
                              {expandedRecord === record.id ? (
                                <>Hide <ChevronUp className="w-4 h-4" /></>
                              ) : (
                                <>View <ChevronDown className="w-4 h-4" /></>
                              )}
                            </button>
                          </td>
                        </tr>
                        {expandedRecord === record.id && (
                          <tr className="bg-surface-container-low/50">
                            <td colSpan={6} className="px-6 py-8">
                              <h4 className="text-lg font-bold text-primary mb-6 flex items-center gap-2">
                                <span className="material-symbols-outlined text-secondary">manage_search</span>
                                Full Submission Details
                              </h4>
                              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {Object.entries(record)
                                  .filter(([k]) => !['id', 'outletId', 'interviewerCode', 'district', 'county', 'scenario', 'date', 'time', 'createdAt'].includes(k))
                                  .map(([key, value]) => (
                                  <div key={key} className="bg-surface-container-high p-4 rounded-xl border border-white/5">
                                    <span className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-2">
                                      {formatKeyName(key)}
                                    </span>
                                    <span className="block text-sm text-primary break-words font-medium">
                                      {value === null || value === undefined || value === '' ? (
                                        <span className="text-on-surface-variant/50 italic">Not provided</span>
                                      ) : typeof value === 'boolean' ? (
                                        value ? 'Yes' : 'No'
                                      ) : Array.isArray(value) ? (
                                        value.join(', ')
                                      ) : (
                                        String(value)
                                      )}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
                {filteredData.length === 0 && (
                  <div className="text-center py-16">
                    <span className="material-symbols-outlined text-4xl text-on-surface-variant/50 mb-2">search_off</span>
                    <p className="text-on-surface-variant font-medium">No records found matching your search.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>
    </>
  );
}
