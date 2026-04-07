import { useState, useEffect } from 'react';
import { Server, Thermometer, Cpu, AlertTriangle, RefreshCw, CheckCircle } from 'lucide-react';
import { fetchUCSData } from './data/mockData';

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);
    const result = await fetchUCSData();
    setData(result);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center text-xl">Loading UCS Manager data...</div>;
  }

  return (
    <div className="min-h-screen bg-zinc-9s50 p-4 md:p-8">
      {/* Header */}
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <Server className="w-10 h-10 text-emerald-500" />
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Infra Lense</h1>
              <p className="text-zinc-400">Cisco UCS Infrastructure Overview</p>
            </div>
          </div>

          <button
            onClick={loadData}
            className="flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 px-5 py-3 rounded-2xl border border-zinc-700 transition-colors"
          >
            <RefreshCw className="w-5 h-5" />
            Refresh
          </button>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-zinc-900 rounded-3xl p-6 border border-zinc-800">
            <div className="flex items-center gap-4">
              <Server className="w-10 h-10 text-blue-500" />
              <div>
                <p className="text-zinc-400 text-sm">Total Servers</p>
                <p className="text-5xl font-semibold">{data.totalServers}</p>
              </div>
            </div>
          </div>

          <div className="bg-zinc-900 rounded-3xl p-6 border border-zinc-800">
            <div className="flex items-center gap-4">
              <Thermometer className="w-10 h-10 text-orange-500" />
              <div>
                <p className="text-zinc-400 text-sm">Avg CPU Temp</p>
                <p className="text-5xl font-semibold">
                  {Math.round(data.servers.reduce((a, b) => a + b.cpuTemp, 0) / data.servers.length)}°C
                </p>
              </div>
            </div>
          </div>

          <div className="bg-zinc-900 rounded-3xl p-6 border border-zinc-800">
            <div className="flex items-center gap-4">
              <AlertTriangle className="w-10 h-10 text-red-500" />
              <div>
                <p className="text-zinc-400 text-sm">Servers with Fault</p>
                <p className="text-5xl font-semibold text-red-500">
                  {data.servers.filter(s => s.faultLED).length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Servers Grid */}
        <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
          <Cpu className="w-6 h-6" />
          All Servers ({data.servers.length})
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {data.servers.map((server) => (
            <div
              key={server.id}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 hover:border-emerald-500/50 transition-all group"
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <p className="font-mono text-emerald-400 text-sm">{server.id}</p>
                  <p className="text-xl font-semibold mt-1">{server.name}</p>
                </div>
                <div className={`w-5 h-5 rounded-full flex items-center justify-center ${server.status === 'online' ? 'bg-emerald-500' : 'bg-red-500'}`}>
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                </div>
              </div>

              {/* CPU Temperature */}
              <div className="flex items-center gap-3 mb-5">
                <Thermometer className="w-6 h-6 text-orange-400" />
                <div className="flex-1">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-zinc-400">CPU Temperature</span>
                    <span className={`font-semibold ${server.cpuTemp > 65 ? 'text-red-400' : server.cpuTemp > 50 ? 'text-yellow-400' : 'text-emerald-400'}`}>
                      {server.cpuTemp}°C
                    </span>
                  </div>
                  <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all ${server.cpuTemp > 65 ? 'bg-red-500' : server.cpuTemp > 50 ? 'bg-yellow-500' : 'bg-emerald-500'}`}
                      style={{ width: `${Math.min(server.cpuTemp * 1.5, 100)}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              {/* Motherboard Serial */}
              <div className="flex items-center gap-3 mb-5">
                <Cpu className="w-6 h-6 text-blue-400" />
                <div className="flex-1">
                  <p className="text-zinc-400 text-sm">Motherboard Serial</p>
                  <p className="font-mono text-sm break-all">{server.motherboardSerial}</p>
                </div>
              </div>

              {/* Fault LED Status */}
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-6 h-6 text-red-400" />
                <div className="flex-1 flex items-center gap-3">
                  <span className="text-zinc-400 text-sm">Fault LED</span>
                  <div className={`flex items-center gap-2 px-4 py-1 rounded-2xl text-sm font-medium ${server.faultLED ? 'bg-red-500/10 text-red-400' : 'bg-emerald-500/10 text-emerald-400'}`}>
                    {server.faultLED ? (
                      <>
                        <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                        FAULT
                      </>
                    ) : (
                      <>
                        <CheckCircle className="w-4 h-4" />
                        NORMAL
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;