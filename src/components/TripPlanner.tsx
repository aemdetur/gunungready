import React, { useState } from 'react';
import { Mountain } from '../data/mountains';
import {
  Users,
  Calendar,
  Compass,
  Plus,
  Trash2,
  Share2,
  CheckCircle2,
  Clock,
  ShieldCheck,
  UserCheck
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { copyToClipboard } from '../utils/clipboard';
import { useData } from '../GUIDE/DataContext';

interface TeamMember {
  id: string;
  name: string;
  role: 'Leader' | 'Sweeper' | 'Medic' | 'Logistics' | 'Anggota';
  phone: string;
  hasMedicalCert: boolean;
  emergencyContact: string;
}

interface TripPlannerProps {
  initialMountain?: Mountain;
}

export const TripPlanner: React.FC<TripPlannerProps> = ({ initialMountain }) => {
  const { language, t, tr } = useLanguage();
  const { mountains } = useData();
  const [selectedMountainId, setSelectedMountainId] = useState<string>(
    initialMountain ? initialMountain.id : (mountains[0]?.id || '')
  );
  const [teamName, setTeamName] = useState<string>('Ekspedisi Sobat Rimba');
  const [startDate, setStartDate] = useState<string>('2026-10-15');
  const [endDate, setEndDate] = useState<string>('2026-10-18');
  const [selectedTrailIndex, setSelectedTrailIndex] = useState<number>(0);
  const [copiedNotification, setCopiedNotification] = useState<boolean>(false);

  const [members, setMembers] = useState<TeamMember[]>([
    {
      id: 'm1',
      name: 'Rian Pratama',
      role: 'Leader',
      phone: '0812-3456-7890',
      hasMedicalCert: true,
      emergencyContact: 'Ibu Rian (0813-1122-3344)'
    },
    {
      id: 'm2',
      name: 'Dimas Wijaya',
      role: 'Sweeper',
      phone: '0821-9876-5432',
      hasMedicalCert: true,
      emergencyContact: 'Kakak Dimas (0812-4455-6677)'
    },
    {
      id: 'm3',
      name: 'Siti Rahma',
      role: 'Medic',
      phone: '0857-1122-3344',
      hasMedicalCert: true,
      emergencyContact: 'Ayah Siti (0878-9900-1122)'
    },
    {
      id: 'm4',
      name: 'Budi Santoso',
      role: 'Logistics',
      phone: '0819-5566-7788',
      hasMedicalCert: false,
      emergencyContact: 'Keluarga Budi (0811-2233-4455)'
    }
  ]);

  // Form add member
  const [newMemberName, setNewMemberName] = useState('');
  const [newMemberRole, setNewMemberRole] = useState<TeamMember['role']>('Anggota');
  const [newMemberPhone, setNewMemberPhone] = useState('');
  const [newMemberEmergency, setNewMemberEmergency] = useState('');

  const currentMountain = mountains.find(m => m.id === selectedMountainId) || mountains[0] || {} as Mountain;
  const currentTrail = currentMountain?.trails?.[selectedTrailIndex] || currentMountain?.trails?.[0];

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMemberName.trim()) return;

    const newMem: TeamMember = {
      id: `mem-${Date.now()}`,
      name: newMemberName.trim(),
      role: newMemberRole,
      phone: newMemberPhone.trim() || '-',
      hasMedicalCert: false,
      emergencyContact: newMemberEmergency.trim() || '-'
    };

    setMembers(prev => [...prev, newMem]);
    setNewMemberName('');
    setNewMemberPhone('');
    setNewMemberEmergency('');
  };

  const handleToggleCert = (id: string) => {
    setMembers(prev =>
      prev.map(m => (m.id === id ? { ...m, hasMedicalCert: !m.hasMedicalCert } : m))
    );
  };

  const handleDeleteMember = (id: string) => {
    setMembers(prev => prev.filter(m => m.id !== id));
  };

  const handleCopyExpeditionBrief = async () => {
    const text = `📋 *GUNUNGREADY - RENCANA RESMI EKSPEDISI TIM*
Komunitas / Tim: ${teamName}
Gunung Tujuan: ${currentMountain.name} (${currentMountain.elevation} mdpl)
Jalur Pendakian: ${currentTrail.name}
Tanggal Pendakian: ${startDate} s/d ${endDate}

👥 *SUSUNAN ANGGOTA & PERAN (${members.length} Orang):*
${members.map((m, idx) => `${idx + 1}. ${m.name} [${m.role.toUpperCase()}]
   • Kontak: ${m.phone}
   • Kontak Darurat: ${m.emergencyContact}
   • Surat Sehat: ${m.hasMedicalCert ? 'Sudah Ada (Valid)' : 'Belum Ada'}`).join('\n\n')}

📌 *INFORMASI RESOR & SIMAKSI:*
• Portal Resmi: ${currentMountain.simaksiPortal}
• Status Jalur: ${currentMountain.pvmbgLevel === 'DITUTUP' ? 'Ditutup (PVMBG DITUTUP)' : currentMountain.statusJalur}
• Kontak Basecamp: ${currentMountain.emergencyContact.basecampName} (${currentMountain.emergencyContact.phone})
• SAR Lokal: ${currentMountain.emergencyContact.sarLocal}

_Briefing tim disahkan via GunungReady Mountain Expedition Planner._`;

    if (!(await copyToClipboard(text))) return;
    setCopiedNotification(true);
    setTimeout(() => setCopiedNotification(false), 3000);
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6">
        <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 uppercase tracking-wider">
          <span>Manajemen Rombongan</span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span className="text-teal-600">Koordinasi Keselamatan Tim</span>
        </div>
        <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Rencana Ekspedisi & Susunan Peran Tim
        </h2>
        <p className="mt-1 text-sm text-slate-600 max-w-3xl leading-relaxed">
          Struktur komando yang jelas meminimalkan resiko anggota tertinggal di jalur. Tunjuk Leader berpengalaman di barisan depan dan Sweeper tangguh di barisan paling belakang.
        </p>
      </div>

      {/* Expedition Details Grid */}
      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              Nama Tim / Rombongan:
            </label>
            <input
              type="text"
              value={teamName}
              onChange={e => setTeamName(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 shadow-2xs"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              Gunung Tujuan:
            </label>
            <select
              value={selectedMountainId}
              onChange={e => {
                setSelectedMountainId(e.target.value);
                setSelectedTrailIndex(0);
              }}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 cursor-pointer shadow-2xs"
            >
              {mountains.map(m => (
                <option key={m.id} value={m.id}>
                  {m.name} ({m.elevation} mdpl)
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              Jalur Pendakian:
            </label>
            <select
              value={selectedTrailIndex}
              onChange={e => setSelectedTrailIndex(Number(e.target.value))}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 cursor-pointer shadow-2xs"
            >
              {currentMountain.trails.map((t, idx) => (
                <option key={t.id} value={idx}>
                  {t.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              Rentang Tanggal Trip:
            </label>
            <div className="flex items-center gap-1.5">
              <input
                type="date"
                value={startDate}
                onChange={e => setStartDate(e.target.value)}
                className="w-1/2 rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs text-slate-900 font-semibold focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 shadow-2xs"
              />
              <span className="text-xs text-slate-400 font-bold">-</span>
              <input
                type="date"
                value={endDate}
                onChange={e => setEndDate(e.target.value)}
                className="w-1/2 rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs text-slate-900 font-semibold focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 shadow-2xs"
              />
            </div>
          </div>
        </div>

        {/* Selected Mountain Visual Preview */}
        <div className="mt-4 flex items-center gap-4 rounded-xl border border-slate-200 bg-slate-50 p-3 overflow-hidden">
          <img
            src={currentMountain.image}
            alt={currentMountain.name}
            className="h-16 w-24 rounded-lg object-cover border border-slate-200 shrink-0"
          />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h4 className="font-bold text-slate-900 text-base">
                {currentMountain.name}
              </h4>
              <span className="text-xs font-bold text-emerald-800 bg-emerald-100 border border-emerald-200 px-2 py-0.5 rounded-full">
                {currentMountain.elevation.toLocaleString('id-ID')} mdpl
              </span>
              <span className="text-xs font-medium text-slate-600 bg-white border border-slate-200 px-2 py-0.5 rounded-full">
                {currentMountain.location}
              </span>
            </div>
            <p className="text-xs text-slate-600 line-clamp-1 mt-1 font-normal">
              Jalur: <span className="text-slate-900 font-semibold">{currentTrail.name}</span> ({currentTrail.distanceKm} km · Est. {currentTrail.avgHoursAscent} jam) · Status: <span className={currentMountain.pvmbgLevel === 'DITUTUP' || currentMountain.statusJalur === 'Ditutup' ? 'text-rose-600 font-bold' : 'text-emerald-700 font-bold'}>{currentMountain.pvmbgLevel === 'DITUTUP' ? 'Ditutup' : currentMountain.statusJalur}</span>
            </p>
          </div>
        </div>
      </div>

      {/* Add Member Form */}
      <form
        onSubmit={handleAddMember}
        className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 text-xs sm:text-sm shadow-xs"
      >
        <div className="font-bold text-slate-900 mb-3 flex items-center gap-2 text-sm">
          <Plus className="h-4 w-4 text-emerald-600" />
          <span>Tambah Anggota Rombongan Baru</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <div>
            <label className="text-xs font-semibold text-slate-700">Nama Lengkap:</label>
            <input
              type="text"
              placeholder="Misal: Ahmad Fauzi"
              value={newMemberName}
              onChange={e => setNewMemberName(e.target.value)}
              required
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 shadow-2xs"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700">Peran di Jalur:</label>
            <select
              value={newMemberRole}
              onChange={e => setNewMemberRole(e.target.value as TeamMember['role'])}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 cursor-pointer shadow-2xs font-semibold"
            >
              <option value="Leader">Leader (Pemandu Depan)</option>
              <option value="Sweeper">Sweeper (Pengaman Belakang)</option>
              <option value="Medic">Medic (Petugas P3K)</option>
              <option value="Logistics">Logistik & Air</option>
              <option value="Anggota">Anggota Pendaki</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700">Nomor WhatsApp:</label>
            <input
              type="text"
              placeholder="0812-xxxx-xxxx"
              value={newMemberPhone}
              onChange={e => setNewMemberPhone(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 shadow-2xs"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700">Kontak Darurat Keluarga:</label>
            <input
              type="text"
              placeholder="Ibu/Ayah (0813-xxxx)"
              value={newMemberEmergency}
              onChange={e => setNewMemberEmergency(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 shadow-2xs"
            />
          </div>
        </div>

        <div className="mt-4 flex justify-end">
          <button
            type="submit"
            className="flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 transition-colors cursor-pointer shadow-xs"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Tambahkan ke Tim</span>
          </button>
        </div>
      </form>

      {/* Member Cards List */}
      <div className="mt-6 space-y-3">
        <div className="flex items-center justify-between text-xs text-slate-600">
          <span>
            Total Personil: <strong className="text-slate-900 tabular-nums">{members.length} Orang</strong> (
            <strong className="text-emerald-700 tabular-nums font-bold">{members.filter(m => m.hasMedicalCert).length}</strong> sudah memiliki surat sehat)
          </span>
          <button
            onClick={handleCopyExpeditionBrief}
            className="flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700 transition-colors cursor-pointer shadow-xs"
          >
            <Share2 className="h-3.5 w-3.5" />
            <span>{copiedNotification ? 'Tersalin!' : 'Salin Rencana Tim (WhatsApp)'}</span>
          </button>
        </div>

        {members.map(member => (
          <div
            key={member.id}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 text-xs sm:text-sm shadow-2xs hover:border-slate-300"
          >
            <div className="flex items-start gap-3">
              <div
                className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-bold text-sm ${
                  member.role === 'Leader'
                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                    : member.role === 'Sweeper'
                    ? 'bg-orange-100 text-orange-800 border border-orange-300'
                    : member.role === 'Medic'
                    ? 'bg-teal-100 text-teal-800 border border-teal-300'
                    : 'bg-slate-100 text-slate-700 border border-slate-200'
                }`}
              >
                {member.role.charAt(0)}
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-900 text-sm">{member.name}</span>
                  <span
                    className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${
                      member.role === 'Leader'
                        ? 'bg-emerald-100 text-emerald-800'
                        : member.role === 'Sweeper'
                        ? 'bg-orange-100 text-orange-800'
                        : member.role === 'Medic'
                        ? 'bg-teal-100 text-teal-800'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {member.role}
                  </span>
                </div>

                <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                  <span>HP: <strong className="text-slate-800 font-semibold">{member.phone}</strong></span>
                  <span>·</span>
                  <span>Kontak Darurat: <strong className="text-slate-800 font-semibold">{member.emergencyContact}</strong></span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
              <button
                onClick={() => handleToggleCert(member.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                  member.hasMedicalCert
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                    : 'border-slate-200 bg-slate-50 text-slate-500 hover:text-slate-900'
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>{member.hasMedicalCert ? 'Surat Sehat Ada' : 'Belum Ada Surat Sehat'}</span>
              </button>

              <button
                onClick={() => handleDeleteMember(member.id)}
                className="p-1.5 text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                title="Hapus anggota"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
