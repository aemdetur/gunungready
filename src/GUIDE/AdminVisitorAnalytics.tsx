import React, { useState, useEffect, useMemo } from 'react';
import {
  Users,
  Globe,
  MapPin,
  Activity,
  ArrowUpRight,
  TrendingUp,
  Search,
  Download,
  RefreshCw,
  Eye,
  EyeOff,
  Radio,
  Calendar,
  Smartphone,
  Laptop,
  CheckCircle2,
  Trash2,
  PlusCircle,
  BarChart3,
  PieChart as PieChartIcon,
  Star,
  Instagram,
  Mail,
  MessageSquare,
  ShieldCheck
} from 'lucide-react';
import {
  VisitorLogEntry,
  getVisitorLogs,
  saveVisitorLogs,
  generateDailyVisitTrends,
  recordAndGetVisitorStats,
  VisitorStats,
  DailyVisitTrend
} from '../utils/visitorTracker';
import {
  VisitorFeedbackEntry,
  getVisitorFeedbackList,
  deleteVisitorFeedback,
  VISITOR_FEEDBACK_UPDATED_EVENT
} from '../utils/visitorFeedbackStorage';

export const AdminVisitorAnalytics: React.FC = () => {
  const [logs, setLogs] = useState<VisitorLogEntry[]>(() => getVisitorLogs());
  const [stats, setStats] = useState<VisitorStats>(() => recordAndGetVisitorStats());
  const [timeRange, setTimeRange] = useState<7 | 14 | 30>(7);
  const [chartViewType, setChartViewType] = useState<'line' | 'bar'>('line');
  const [searchFilter, setSearchFilter] = useState('');
  const [isMaskedIp, setIsMaskedIp] = useState(false);
  const [hoveredPoint, setHoveredPoint] = useState<DailyVisitTrend | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [feedbackEntries, setFeedbackEntries] = useState<VisitorFeedbackEntry[]>(() => getVisitorFeedbackList());
  const [feedbackSearch, setFeedbackSearch] = useState('');
  const [confirmDeleteFeedbackId, setConfirmDeleteFeedbackId] = useState<string | null>(null);

  useEffect(() => {
    const syncFeedback = () => setFeedbackEntries(getVisitorFeedbackList());
    window.addEventListener(VISITOR_FEEDBACK_UPDATED_EVENT, syncFeedback);
    window.addEventListener('storage', syncFeedback);
    return () => {
      window.removeEventListener(VISITOR_FEEDBACK_UPDATED_EVENT, syncFeedback);
      window.removeEventListener('storage', syncFeedback);
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setLogs(getVisitorLogs());
      setStats(recordAndGetVisitorStats());
      setFeedbackEntries(getVisitorFeedbackList());
      setIsRefreshing(false);
      showToast('Data analitik & ulasan pengunjung berhasil diperbarui!');
    }, 400);
  };

  const averageFeedbackRating = useMemo(() => {
    if (feedbackEntries.length === 0) return 0;
    const sum = feedbackEntries.reduce((acc, item) => acc + item.rating, 0);
    return Number((sum / feedbackEntries.length).toFixed(1));
  }, [feedbackEntries]);

  const filteredFeedbackEntries = useMemo(() => {
    if (!feedbackSearch.trim()) return feedbackEntries;
    const q = feedbackSearch.toLowerCase();
    return feedbackEntries.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        (item.instagram || '').toLowerCase().includes(q) ||
        item.feedback.toLowerCase().includes(q)
    );
  }, [feedbackEntries, feedbackSearch]);

  const handleDeleteFeedbackEntry = (id: string) => {
    deleteVisitorFeedback(id);
    setFeedbackEntries(getVisitorFeedbackList());
    setConfirmDeleteFeedbackId(null);
    showToast('Ulasan pengunjung berhasil dihapus.');
  };

  const handleExportFeedbackCSV = () => {
    const headers = ['ID', 'Nama', 'Email', 'Instagram', 'Rating', 'Kritik & Saran', 'Bermanfaat', 'Tanggal'];
    const escapeCsv = (val: string) => `"${(val || '').replace(/"/g, '""')}"`;
    const rows = feedbackEntries.map((item) => [
      escapeCsv(item.id),
      escapeCsv(item.name),
      escapeCsv(item.email),
      escapeCsv(item.instagram ? `@${item.instagram}` : '-'),
      item.rating,
      escapeCsv(item.feedback),
      item.helpfulCount,
      escapeCsv(new Date(item.createdAt).toISOString())
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `visitor_feedback_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Data ulasan Visitor berhasil diekspor ke CSV!');
  };

  // Generate daily trend for selected timeRange
  const dailyTrends = useMemo(() => {
    return generateDailyVisitTrends(timeRange);
  }, [timeRange]);

  // Compute City distribution from logs
  const cityDistribution = useMemo(() => {
    const map = new Map<string, { city: string; region: string; country: string; count: number }>();
    logs.forEach((log) => {
      const key = `${log.city}, ${log.region}`;
      const existing = map.get(key);
      if (existing) {
        existing.count += log.pageViews || 1;
      } else {
        map.set(key, {
          city: log.city,
          region: log.region,
          country: log.country,
          count: log.pageViews || 1
        });
      }
    });

    const list = Array.from(map.values()).sort((a, b) => b.count - a.count);
    const totalHits = list.reduce((sum, item) => sum + item.count, 0) || 1;

    return list.map((item) => ({
      ...item,
      percentage: Math.round((item.count / totalHits) * 100)
    }));
  }, [logs]);

  // Compute Country distribution from logs
  const countryDistribution = useMemo(() => {
    const map = new Map<string, { country: string; countryCode: string; count: number }>();
    logs.forEach((log) => {
      const existing = map.get(log.country);
      if (existing) {
        existing.count += log.pageViews || 1;
      } else {
        map.set(log.country, {
          country: log.country,
          countryCode: log.countryCode || 'ID',
          count: log.pageViews || 1
        });
      }
    });

    const list = Array.from(map.values()).sort((a, b) => b.count - a.count);
    const totalHits = list.reduce((sum, item) => sum + item.count, 0) || 1;

    return list.map((item) => ({
      ...item,
      percentage: Math.round((item.count / totalHits) * 100)
    }));
  }, [logs]);

  // Filtered log table
  const filteredLogs = useMemo(() => {
    if (!searchFilter.trim()) return logs;
    const query = searchFilter.toLowerCase();
    return logs.filter(
      (log) =>
        log.ip.toLowerCase().includes(query) ||
        log.city.toLowerCase().includes(query) ||
        log.region.toLowerCase().includes(query) ||
        log.country.toLowerCase().includes(query) ||
        log.isp.toLowerCase().includes(query) ||
        log.device.toLowerCase().includes(query)
    );
  }, [logs, searchFilter]);

  // Export CSV
  const handleExportCSV = () => {
    const headers = ['ID', 'Alamat IP', 'Kota / Daerah', 'Provinsi', 'Negara', 'ISP / Jaringan', 'Perangkat', 'Jumlah Hits', 'Aktivitas Terakhir'];
    const rows = logs.map((log) => [
      log.id,
      log.ip,
      `"${log.city}"`,
      `"${log.region}"`,
      `"${log.country}"`,
      `"${log.isp}"`,
      `"${log.device}"`,
      log.pageViews,
      log.lastActive
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `gunungready_visitor_analytics_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('File CSV analitik pengunjung berhasil diunduh!');
  };

  // Simulate new incoming hiker visitor
  const handleSimulateVisitor = () => {
    const mockCities = [
      { city: 'Surakarta (Solo)', region: 'Jawa Tengah', ip: `182.253.${Math.floor(Math.random() * 200)}.${Math.floor(Math.random() * 200)}`, isp: 'PT Telkom Indonesia' },
      { city: 'Makassar', region: 'Sulawesi Selatan', ip: `180.254.${Math.floor(Math.random() * 200)}.${Math.floor(Math.random() * 200)}`, isp: 'PT Telekomunikasi Selular' },
      { city: 'Padang', region: 'Sumatera Barat', ip: `114.121.${Math.floor(Math.random() * 200)}.${Math.floor(Math.random() * 200)}`, isp: 'PT XL Axiata Tbk' },
      { city: 'Batu / Malang', region: 'Jawa Timur', ip: `103.111.${Math.floor(Math.random() * 200)}.${Math.floor(Math.random() * 200)}`, isp: 'PT Supra Primatama Nusantara (Biznet)' },
      { city: 'Cirebon', region: 'Jawa Barat', ip: `110.138.${Math.floor(Math.random() * 200)}.${Math.floor(Math.random() * 200)}`, isp: 'PT Indosat Ooredoo Hutchison' }
    ];
    const picked = mockCities[Math.floor(Math.random() * mockCities.length)];
    const newEntry: VisitorLogEntry = {
      id: `log-${Date.now()}`,
      ip: picked.ip,
      city: picked.city,
      region: picked.region,
      country: 'Indonesia',
      countryCode: 'ID',
      isp: picked.isp,
      device: 'Chrome · Android Mobile (Pendaki Lapangan)',
      pageViews: 1,
      firstSeen: new Date().toISOString(),
      lastActive: new Date().toISOString()
    };

    const updated = [newEntry, ...logs];
    setLogs(updated);
    saveVisitorLogs(updated);
    showToast(`Simulasi kunjungan baru dari ${picked.city} berhasil ditambahkan!`);
  };

  const handleClearLogs = () => {
    if (confirm('Apakah Anda yakin ingin mereset riwayat log pengunjung ke data bawaan sistem?')) {
      localStorage.removeItem('gunungready_visitor_logs_v1');
      setLogs(getVisitorLogs());
      showToast('Data log pengunjung berhasil direset!');
    }
  };

  // Helper to mask IP
  const formatIp = (ip: string) => {
    if (!isMaskedIp) return ip;
    const parts = ip.split('.');
    if (parts.length === 4) {
      return `${parts[0]}.${parts[1]}.***.***`;
    }
    return ip.slice(0, 8) + '***';
  };

  // SVG Chart Dimensions & Math
  const maxVisits = Math.max(...dailyTrends.map((d) => d.visits), 100);
  const chartHeight = 220;
  const chartWidth = 720;
  const paddingX = 40;
  const paddingY = 30;
  const innerWidth = chartWidth - paddingX * 2;
  const innerHeight = chartHeight - paddingY * 2;

  // Compute SVG Points for Line Chart
  const linePoints = dailyTrends.map((d, index) => {
    const x = paddingX + (index / (dailyTrends.length - 1)) * innerWidth;
    const y = chartHeight - paddingY - (d.visits / maxVisits) * innerHeight;
    return { x, y, data: d };
  });

  const svgPathD = linePoints.reduce((acc, curr, idx) => {
    return idx === 0 ? `M ${curr.x} ${curr.y}` : `${acc} L ${curr.x} ${curr.y}`;
  }, '');

  const svgAreaD = `${svgPathD} L ${linePoints[linePoints.length - 1]?.x || 0} ${chartHeight - paddingY} L ${paddingX} ${chartHeight - paddingY} Z`;

  return (
    <div className="space-y-6 text-slate-100">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-xs font-bold text-white shadow-2xl animate-in slide-in-from-bottom duration-200">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header Banner */}
      <div className="rounded-2xl border border-slate-800 bg-gradient-to-r from-slate-900 via-slate-900/95 to-emerald-950/40 p-5 sm:p-6 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-wider mb-1">
            <Radio className="h-3.5 w-3.5 animate-pulse text-emerald-400" />
            <span>Pusat Analisis & Pemantauan Pengunjung</span>
            <span className="text-slate-600">·</span>
            <span className="text-slate-400">Live Traffic & Geolocation</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2.5">
            <span>Grafik & Analisis Pengunjung Aplikasi</span>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-950 border border-emerald-500/40 text-xs font-mono font-bold text-emerald-300">
              Real-time
            </span>
          </h2>
          <p className="mt-1 text-xs text-slate-400 max-w-2xl leading-relaxed">
            Statistik komprehensif kunjungan pengguna GunungReady yang meliputi kota/daerah asal, negara, log alamat IP pengunjung, serta grafik tren volume kunjungan harian.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-700 bg-slate-800/80 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition-colors cursor-pointer"
            title="Muat ulang data terbaru"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${isRefreshing ? 'animate-spin text-emerald-400' : ''}`} />
            <span>Perbarui</span>
          </button>

          <button
            onClick={handleSimulateVisitor}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-emerald-500/30 bg-emerald-950/60 hover:bg-emerald-900/60 text-xs font-bold text-emerald-300 transition-colors cursor-pointer shadow-xs"
            title="Simulasikan kunjungan pendaki baru dari daerah lain"
          >
            <PlusCircle className="h-3.5 w-3.5 text-emerald-400" />
            <span>+ Simulasi Kunjungan</span>
          </button>

          <button
            onClick={handleExportCSV}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all cursor-pointer shadow-md"
            title="Ekspor seluruh log ke file CSV"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Ekspor CSV</span>
          </button>
        </div>
      </div>

      {/* 4 Metric Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {/* Card 1: Total Kunjungan */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 relative overflow-hidden">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
            <span>Total Kunjungan</span>
            <Users className="h-4 w-4 text-emerald-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-black text-white font-mono tabular-nums">
              {stats.totalVisits.toLocaleString('id-ID')}
            </span>
            <span className="text-[10px] text-emerald-400 font-semibold bg-emerald-950/80 border border-emerald-500/30 px-1.5 py-0.5 rounded">
              +14.8% bln ini
            </span>
          </div>
          <p className="mt-1 text-[11px] text-slate-400">
            Akumulasi seluruh sesi pengguna website
          </p>
        </div>

        {/* Card 2: Kunjungan Hari Ini */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 relative overflow-hidden">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
            <span>Kunjungan Hari Ini</span>
            <Activity className="h-4 w-4 text-teal-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-black text-teal-300 font-mono tabular-nums">
              {stats.todayVisits.toLocaleString('id-ID')}
            </span>
            <span className="text-[10px] text-teal-400 font-medium">
              Sesi Aktif
            </span>
          </div>
          <p className="mt-1 text-[11px] text-slate-400">
            Puncak akses: 06:00 - 08:30 & 19:00 - 21:30 WIB
          </p>
        </div>

        {/* Card 3: Alamat IP Unik Terdata */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 relative overflow-hidden">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
            <span>IP Unik Terdata</span>
            <Globe className="h-4 w-4 text-orange-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-black text-white font-mono tabular-nums">
              {logs.length}
            </span>
            <span className="text-[10px] text-orange-400 font-semibold">
              Unik Provider
            </span>
          </div>
          <p className="mt-1 text-[11px] text-slate-400">
            Tersebar di {cityDistribution.length} kota & wilayah
          </p>
        </div>

        {/* Card 4: Wilayah & Negara */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 relative overflow-hidden">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
            <span>Asal Negara</span>
            <MapPin className="h-4 w-4 text-purple-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-black text-white font-mono tabular-nums">
              {countryDistribution[0]?.percentage || 94}%
            </span>
            <span className="text-xs text-purple-300 font-semibold">
              Domestik (ID 🇮🇩)
            </span>
          </div>
          <p className="mt-1 text-[11px] text-slate-400">
            {countryDistribution.length} negara terdeteksi (ID, MY, SG, dll.)
          </p>
        </div>
      </div>

      {/* GRAFIK 1: TREN JUMLAH KUNJUNGAN APLIKASI */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-emerald-400" />
              <h3 className="text-base font-extrabold text-white tracking-tight">
                Grafik Tren Jumlah Kunjungan Aplikasi
              </h3>
            </div>
            <p className="text-xs text-slate-400">
              Volume kunjungan harian aplikasi gunung, menunjukkan lonjakan aktivitas pendaki di akhir pekan (*weekend*).
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {/* View Type Toggle */}
            <div className="flex items-center bg-slate-950 border border-slate-800 rounded-xl p-0.5 text-xs">
              <button
                onClick={() => setChartViewType('line')}
                className={`px-2.5 py-1 rounded-lg font-semibold transition-all cursor-pointer ${
                  chartViewType === 'line' ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-400 hover:text-white'
                }`}
              >
                Garis Area
              </button>
              <button
                onClick={() => setChartViewType('bar')}
                className={`px-2.5 py-1 rounded-lg font-semibold transition-all cursor-pointer ${
                  chartViewType === 'bar' ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-400 hover:text-white'
                }`}
              >
                Batang
              </button>
            </div>

            {/* Range Toggle */}
            <div className="flex items-center bg-slate-950 border border-slate-800 rounded-xl p-0.5 text-xs">
              {([7, 14, 30] as const).map((days) => (
                <button
                  key={days}
                  onClick={() => setTimeRange(days)}
                  className={`px-2.5 py-1 rounded-lg font-semibold transition-all cursor-pointer ${
                    timeRange === days ? 'bg-slate-800 text-emerald-400 font-bold' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {days} Hari
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Visual Chart Box */}
        <div className="relative pt-2">
          {/* Hover Tooltip Box */}
          {hoveredPoint && (
            <div className="absolute top-2 right-4 z-10 rounded-xl bg-slate-950/90 border border-emerald-500/40 px-3 py-1.5 text-xs shadow-xl backdrop-blur-md pointer-events-none">
              <span className="text-slate-400 text-[10px] block">
                {hoveredPoint.dayName}, {hoveredPoint.date} ({hoveredPoint.fullDate})
              </span>
              <div className="flex items-center gap-2 font-mono mt-0.5">
                <span className="text-emerald-400 font-black text-sm">{hoveredPoint.visits} Kunjungan</span>
                <span className="text-slate-500">·</span>
                <span className="text-teal-300 font-semibold text-xs">{hoveredPoint.uniqueIps} IP Unik</span>
              </div>
            </div>
          )}

          {chartViewType === 'line' ? (
            /* Responsive SVG Line / Area Chart */
            <div className="w-full overflow-x-auto pb-2">
              <div className="min-w-[620px]">
                <svg
                  viewBox={`0 0 ${chartWidth} ${chartHeight}`}
                  className="w-full h-56 select-none overflow-visible"
                >
                  <defs>
                    {/* Area Fill Gradient */}
                    <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10b981" stopOpacity="0.45" />
                      <stop offset="60%" stopColor="#059669" stopOpacity="0.15" />
                      <stop offset="100%" stopColor="#047857" stopOpacity="0.0" />
                    </linearGradient>

                    {/* Line Stroke Gradient */}
                    <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#10b981" />
                      <stop offset="50%" stopColor="#14b8a6" />
                      <stop offset="100%" stopColor="#34d399" />
                    </linearGradient>
                  </defs>

                  {/* Horizontal Gridlines */}
                  {[0, 0.25, 0.5, 0.75, 1].map((pct, idx) => {
                    const y = chartHeight - paddingY - pct * innerHeight;
                    const val = Math.round(pct * maxVisits);
                    return (
                      <g key={idx}>
                        <line
                          x1={paddingX}
                          y1={y}
                          x2={chartWidth - paddingX}
                          y2={y}
                          stroke="#334155"
                          strokeWidth="1"
                          strokeDasharray="4 4"
                          strokeOpacity="0.4"
                        />
                        <text
                          x={paddingX - 8}
                          y={y + 3}
                          fill="#64748b"
                          fontSize="9"
                          fontFamily="monospace"
                          textAnchor="end"
                        >
                          {val}
                        </text>
                      </g>
                    );
                  })}

                  {/* Shaded Area Under Curve */}
                  <path d={svgAreaD} fill="url(#areaGradient)" />

                  {/* Main Line Curve */}
                  <path
                    d={svgPathD}
                    fill="none"
                    stroke="url(#lineGradient)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* Interactive Dot Points */}
                  {linePoints.map((pt, idx) => {
                    const isHovered = hoveredPoint?.fullDate === pt.data.fullDate;
                    return (
                      <g
                        key={idx}
                        className="cursor-pointer"
                        onMouseEnter={() => setHoveredPoint(pt.data)}
                        onMouseLeave={() => setHoveredPoint(null)}
                      >
                        {/* Invisible larger hover target circle */}
                        <circle cx={pt.x} cy={pt.y} r="14" fill="transparent" />

                        {/* Visible glowing outer ring */}
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={isHovered ? '6.5' : '4'}
                          fill="#0f172a"
                          stroke={isHovered ? '#34d399' : '#10b981'}
                          strokeWidth={isHovered ? '3' : '2'}
                          className="transition-all duration-150"
                        />

                        {/* Center dot */}
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={isHovered ? '2.5' : '1.5'}
                          fill={isHovered ? '#ffffff' : '#34d399'}
                        />

                        {/* X-axis Date Labels */}
                        <text
                          x={pt.x}
                          y={chartHeight - 8}
                          fill={isHovered ? '#34d399' : '#94a3b8'}
                          fontSize={isHovered ? '10' : '9'}
                          fontWeight={isHovered ? 'bold' : 'normal'}
                          fontFamily="monospace"
                          textAnchor="middle"
                        >
                          {pt.data.date}
                        </text>
                        <text
                          x={pt.x}
                          y={chartHeight - 20}
                          fill="#64748b"
                          fontSize="8"
                          textAnchor="middle"
                        >
                          {pt.data.dayName}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          ) : (
            /* Bar Chart Alternative View */
            <div className="w-full overflow-x-auto pb-2">
              <div className="min-w-[620px] flex items-end justify-between gap-2 h-56 pt-6 px-4">
                {dailyTrends.map((d, idx) => {
                  const barHeightPct = Math.max(8, (d.visits / maxVisits) * 100);
                  const isHovered = hoveredPoint?.fullDate === d.fullDate;
                  return (
                    <div
                      key={idx}
                      className="flex-1 flex flex-col items-center justify-end h-full gap-1 group cursor-pointer"
                      onMouseEnter={() => setHoveredPoint(d)}
                      onMouseLeave={() => setHoveredPoint(null)}
                    >
                      <span className="text-[9px] font-mono font-bold text-slate-400 group-hover:text-emerald-400 transition-colors">
                        {d.visits}
                      </span>
                      <div className="w-full bg-slate-800 rounded-t-lg overflow-hidden flex flex-col justify-end h-36">
                        <div
                          style={{ height: `${barHeightPct}%` }}
                          className={`w-full rounded-t-lg transition-all duration-300 ${
                            isHovered
                              ? 'bg-gradient-to-t from-emerald-500 to-teal-400 shadow-lg shadow-emerald-500/30'
                              : 'bg-gradient-to-t from-emerald-700 to-teal-600 group-hover:from-emerald-600 group-hover:to-teal-500'
                          }`}
                        />
                      </div>
                      <div className="text-center mt-1">
                        <span className="text-[10px] font-mono block text-slate-400 group-hover:text-white">
                          {d.date}
                        </span>
                        <span className="text-[9px] text-slate-500 block">
                          {d.dayName}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 2-COLUMN SECTION: GRAFIK ASAL KOTA & ASAL NEGARA */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* GRAFIK 2: ASAL KOTA / DAERAH PENGUNJUNG (Span 7) */}
        <div className="lg:col-span-7 rounded-2xl border border-slate-800 bg-slate-900/90 p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-orange-400" />
                <h3 className="text-base font-extrabold text-white tracking-tight">
                  Grafik Asal Kota / Daerah Pengunjung
                </h3>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Distribusi persentase kota asal pendaki yang mengakses aplikasi GunungReady.
              </p>
            </div>
            <span className="text-[11px] font-mono text-slate-400 bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800">
              {cityDistribution.length} Daerah
            </span>
          </div>

          <div className="space-y-3 pt-1">
            {cityDistribution.slice(0, 8).map((city, idx) => (
              <div key={city.city} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] text-slate-500 w-4 text-right">
                      {idx + 1}.
                    </span>
                    <strong className="text-slate-200">{city.city}</strong>
                    <span className="text-slate-500 text-[11px]">({city.region})</span>
                  </div>
                  <div className="flex items-center gap-2 font-mono">
                    <span className="text-slate-400 text-[11px]">{city.count} hits</span>
                    <span className="font-bold text-orange-400 text-xs w-9 text-right">
                      {city.percentage}%
                    </span>
                  </div>
                </div>

                {/* Percentage Bar */}
                <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-orange-600 via-amber-500 to-yellow-400 transition-all duration-500"
                    style={{ width: `${Math.max(city.percentage, 4)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* GRAFIK 3: ASAL NEGARA PENGUNJUNG (Span 5) */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-800 bg-slate-900/90 p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <div className="flex items-center gap-2">
                <Globe className="h-4 w-4 text-teal-400" />
                <h3 className="text-base font-extrabold text-white tracking-tight">
                  Grafik Asal Negara
                </h3>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Cakupan demografi internasional pendaki.
              </p>
            </div>
            <span className="text-[11px] font-mono text-slate-400 bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800">
              {countryDistribution.length} Negara
            </span>
          </div>

          <div className="space-y-3 pt-1">
            {countryDistribution.map((c) => {
              const flagEmoji =
                c.countryCode === 'ID'
                  ? '🇮🇩'
                  : c.countryCode === 'MY'
                  ? '🇲🇾'
                  : c.countryCode === 'SG'
                  ? '🇸🇬'
                  : c.countryCode === 'AU'
                  ? '🇦🇺'
                  : '🌐';

              return (
                <div key={c.country} className="space-y-1.5 p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="text-base">{flagEmoji}</span>
                      <strong className="text-white">{c.country}</strong>
                      <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-800 text-slate-400 font-mono">
                        {c.countryCode}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 font-mono">
                      <span className="text-slate-400 text-[11px]">{c.count} sesi</span>
                      <span className="font-extrabold text-teal-300 text-xs">
                        {c.percentage}%
                      </span>
                    </div>
                  </div>

                  <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-teal-500 to-emerald-400 transition-all duration-500"
                      style={{ width: `${Math.max(c.percentage, 3)}%` }}
                    />
                  </div>
                </div>
              );
            })}

            <div className="rounded-xl border border-slate-800/80 bg-slate-950/40 p-3 text-[11px] text-slate-400 leading-relaxed">
              💡 <em>Catatan:</em> Pengunjung mancanegara umumnya mencari informasi SIMAKSI internasional dan jalur tektok terukur untuk Gunung Rinjani, Bromo, Semeru, Ijen, dan Leuser.
            </div>
          </div>
        </div>
      </div>

      {/* GRAFIK 4: TABEL & LOG RINCI ALAMAT IP PENGUNJUNG */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/90 shadow-sm overflow-hidden space-y-4 p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <Radio className="h-4 w-4 text-emerald-400" />
              <h3 className="text-base font-extrabold text-white tracking-tight">
                Log Rinci Alamat IP & Lokasi Pengunjung
              </h3>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Daftar rekam jejak koneksi pengunjung, alamat IP, ISP penyedia layanan, perangkat, dan jumlah frekuensi kunjungan.
            </p>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            {/* Search Filter */}
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                placeholder="Cari IP, kota, ISP, perangkat..."
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 py-1.5 pl-8 pr-3 text-xs text-slate-200 placeholder-slate-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
              />
              {searchFilter && (
                <button
                  onClick={() => setSearchFilter('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 text-xs"
                >
                  ×
                </button>
              )}
            </div>

            {/* Masking IP Toggle */}
            <button
              onClick={() => setIsMaskedIp(!isMaskedIp)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-700 bg-slate-800/80 hover:bg-slate-700 text-xs font-semibold text-slate-300 transition-colors cursor-pointer"
              title={isMaskedIp ? 'Tampilkan IP Lengkap' : 'Samarkan IP untuk Privasi'}
            >
              {isMaskedIp ? <EyeOff className="h-3.5 w-3.5 text-amber-400" /> : <Eye className="h-3.5 w-3.5 text-slate-400" />}
              <span>{isMaskedIp ? 'IP Disamarkan' : 'IP Terbuka'}</span>
            </button>

            {/* Clear Logs */}
            <button
              onClick={handleClearLogs}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-slate-800 bg-slate-950 hover:bg-rose-950/40 text-slate-400 hover:text-rose-400 text-xs transition-colors cursor-pointer"
              title="Reset data log"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto w-full -mx-2 sm:mx-0">
          <table className="w-full min-w-[760px] text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-[11px] font-bold uppercase tracking-wider text-slate-400 bg-slate-950/40">
                <th className="py-3 px-3">Alamat IP</th>
                <th className="py-3 px-3">Kota / Daerah</th>
                <th className="py-3 px-3">Provinsi & Negara</th>
                <th className="py-3 px-3">ISP / Jaringan</th>
                <th className="py-3 px-3">Perangkat</th>
                <th className="py-3 px-3 text-center">Frekuensi Kunjungan</th>
                <th className="py-3 px-3 text-right">Aktivitas Terakhir</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-medium">
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-500">
                    Tidak ada data log yang cocok dengan kata kunci pencarian "{searchFilter}".
                  </td>
                </tr>
              ) : (
                filteredLogs.map((log) => (
                  <tr
                    key={log.id}
                    className={`hover:bg-slate-800/40 transition-colors ${
                      log.isCurrentSession ? 'bg-emerald-950/20' : ''
                    }`}
                  >
                    {/* Alamat IP */}
                    <td className="py-3 px-3 whitespace-nowrap">
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono font-bold text-emerald-400">
                          {formatIp(log.ip)}
                        </span>
                        {log.isCurrentSession && (
                          <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-emerald-500 text-slate-950">
                            Sesi Anda
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Kota / Daerah */}
                    <td className="py-3 px-3 whitespace-nowrap">
                      <div className="flex items-center gap-1 text-slate-200 font-semibold">
                        <MapPin className="h-3 w-3 text-orange-400 shrink-0" />
                        <span>{log.city}</span>
                      </div>
                    </td>

                    {/* Provinsi & Negara */}
                    <td className="py-3 px-3 whitespace-nowrap text-slate-400">
                      <span>{log.region}, </span>
                      <strong className="text-slate-300">{log.country}</strong>
                    </td>

                    {/* ISP / Provider */}
                    <td className="py-3 px-3 whitespace-nowrap text-slate-300 text-[11px]">
                      <span className="truncate max-w-[180px] block" title={log.isp}>
                        {log.isp}
                      </span>
                    </td>

                    {/* Perangkat */}
                    <td className="py-3 px-3 whitespace-nowrap text-slate-400 text-[11px]">
                      <div className="flex items-center gap-1.5">
                        {log.device.includes('Mobile') || log.device.includes('iOS') || log.device.includes('iPhone') ? (
                          <Smartphone className="h-3.5 w-3.5 text-slate-500 shrink-0" />
                        ) : (
                          <Laptop className="h-3.5 w-3.5 text-slate-500 shrink-0" />
                        )}
                        <span>{log.device}</span>
                      </div>
                    </td>

                    {/* Frekuensi Kunjungan */}
                    <td className="py-3 px-3 text-center whitespace-nowrap">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-800 text-emerald-300 font-mono font-bold text-[11px] border border-slate-700">
                        {log.pageViews}× Kunjungan
                      </span>
                    </td>

                    {/* Aktivitas Terakhir */}
                    <td className="py-3 px-3 text-right whitespace-nowrap text-slate-400 font-mono text-[11px]">
                      {new Date(log.lastActive).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* SECTION: Moderasi Form Visitor (Rating Bintang, Email, Instagram, Kritik & Saran) */}
      <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-4 sm:p-6 shadow-xl space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <MessageSquare className="h-5 w-5 text-amber-400" />
              <h3 className="text-base sm:text-lg font-extrabold text-white">
                Buku Tamu, Rating &amp; Kritik Saran Visitor
              </h3>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
                <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                {averageFeedbackRating} / 5.0 ({feedbackEntries.length} ulasan)
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Data formulir dari menu Visitor (nama lengkap &amp; email ditampilkan utuh khusus admin; di halaman publik otomatis disamarkan demi privasi).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 sm:flex-initial min-w-[210px]">
              <Search className="h-3.5 w-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={feedbackSearch}
                onChange={(e) => setFeedbackSearch(e.target.value)}
                placeholder="Cari nama, email, IG, ulasan..."
                className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-amber-500/60"
              />
            </div>

            <button
              type="button"
              onClick={handleExportFeedbackCSV}
              disabled={feedbackEntries.length === 0}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-amber-300 text-xs font-bold transition-colors disabled:opacity-50 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export CSV Ulasan</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto w-full -mx-2 sm:mx-0">
          <table className="w-full min-w-[820px] text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-[11px] font-bold uppercase tracking-wider text-slate-400 bg-slate-950/40">
                <th className="py-3 px-3">Pengunjung &amp; Kontak</th>
                <th className="py-3 px-3">Instagram</th>
                <th className="py-3 px-3">Rating</th>
                <th className="py-3 px-3">Kritik &amp; Saran</th>
                <th className="py-3 px-3 whitespace-nowrap">Waktu</th>
                <th className="py-3 px-3 text-right">Moderasi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredFeedbackEntries.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-500">
                    {feedbackSearch.trim()
                      ? `Tidak ada ulasan yang cocok dengan "${feedbackSearch}".`
                      : 'Belum ada masukan dari pengunjung.'}
                  </td>
                </tr>
              ) : (
                filteredFeedbackEntries.map((entry) => (
                  <tr key={entry.id} className="hover:bg-slate-800/35 transition-colors align-top">
                    <td className="py-3 px-3">
                      <div className="font-bold text-slate-100 flex items-center gap-1.5">
                        <span>{entry.name}</span>
                        {entry.verifiedHuman && (
                          <span
                            className="inline-flex items-center gap-0.5 px-1.5 py-0.2 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 text-[9px] font-semibold"
                            title="Lolos verifikasi anti-spam"
                          >
                            <ShieldCheck className="h-2.5 w-2.5" />
                            Human
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-1 text-[11px] text-slate-400 mt-1 font-mono">
                        <Mail className="h-3 w-3 text-slate-500 shrink-0" />
                        <span>{entry.email}</span>
                      </div>
                    </td>

                    <td className="py-3 px-3 whitespace-nowrap">
                      {entry.instagram ? (
                        <a
                          href={`https://instagram.com/${encodeURIComponent(entry.instagram)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-pink-500/10 border border-pink-500/25 text-pink-300 hover:bg-pink-500/20 font-medium transition-colors"
                        >
                          <Instagram className="h-3 w-3 shrink-0" />
                          <span>@{entry.instagram}</span>
                        </a>
                      ) : (
                        <span className="text-slate-500">—</span>
                      )}
                    </td>

                    <td className="py-3 px-3 whitespace-nowrap">
                      <div className="flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`h-3.5 w-3.5 ${
                              star <= entry.rating
                                ? 'fill-amber-400 text-amber-400'
                                : 'text-slate-700'
                            }`}
                          />
                        ))}
                        <span className="ml-1.5 font-mono font-bold text-amber-300">
                          {entry.rating}.0
                        </span>
                      </div>
                      <div className="text-[10px] text-slate-500 mt-1">
                        {entry.helpfulCount}× bermanfaat
                      </div>
                    </td>

                    <td className="py-3 px-3 max-w-md">
                      <p className="text-slate-200 leading-relaxed whitespace-pre-line break-words">
                        {entry.feedback}
                      </p>
                    </td>

                    <td className="py-3 px-3 whitespace-nowrap text-slate-400 font-mono text-[11px]">
                      {new Date(entry.createdAt).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </td>

                    <td className="py-3 px-3 text-right whitespace-nowrap">
                      {confirmDeleteFeedbackId === entry.id ? (
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleDeleteFeedbackEntry(entry.id)}
                            className="px-2 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-[11px] font-bold transition-colors cursor-pointer"
                          >
                            Ya, Hapus
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteFeedbackId(null)}
                            className="px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] font-semibold transition-colors cursor-pointer"
                          >
                            Batal
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteFeedbackId(entry.id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-300 text-[11px] font-bold transition-colors cursor-pointer"
                          title="Hapus ulasan ini"
                        >
                          <Trash2 className="h-3 w-3" />
                          <span>Hapus</span>
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
