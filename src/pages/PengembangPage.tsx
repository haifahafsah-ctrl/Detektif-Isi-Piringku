import React from 'react';
import { Award, BookOpen, Building2, GraduationCap, UserCheck, Users } from 'lucide-react';
import { UpiLogo } from '../components/UpiLogo';
import { NaraGuide } from '../components/NaraGuide';
import { PageNavFooter } from '../components/PageNavFooter';

interface DeveloperMember {
  order: string;
  name: string;
  nim: string;
  initials: string;
  accentBg: string;
  accentText: string;
}

const DEVELOPER_TEAM: DeveloperMember[] = [
  {
    order: '01',
    name: 'Divaliya Nafisa',
    nim: '2304491',
    initials: 'DN',
    accentBg: 'bg-[#E9F3EC]',
    accentText: 'text-[#255238]',
  },
  {
    order: '02',
    name: 'Haifa Hafsah Tsalisa',
    nim: '2304227',
    initials: 'HH',
    accentBg: 'bg-[#FDF0C4]',
    accentText: 'text-[#6A5209]',
  },
  {
    order: '03',
    name: 'Zahra Aulia Yusuf',
    nim: '2310857',
    initials: 'ZA',
    accentBg: 'bg-[#FDE4CF]',
    accentText: 'text-[#874312]',
  },
  {
    order: '04',
    name: 'Zahra Imelda Putri',
    nim: '2306017',
    initials: 'ZI',
    accentBg: 'bg-[#EDE7F6]',
    accentText: 'text-[#4B3482]',
  },
];

export const PengembangPage: React.FC = () => {
  return (
    <div className="space-y-10">
      {/* Page Header */}
      <div className="space-y-2">
        <p className="text-xs sm:text-sm font-semibold text-[#3D7A55]">
          Bagian Akhir · Profil Akademik & Tim Penyusun
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1E2D24] text-balance">
          Informasi Pengembang dan Identitas Kampus
        </h1>
      </div>

      {/* Institutional Identity Hero Card */}
      <section className="bg-white rounded-3xl border border-[#DCE6DC] p-6 sm:p-8 space-y-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-[#ECEFE9]">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-bold text-[#3D7A55]">Identitas Institusi</p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#1E2D24]">
              Universitas Pendidikan Indonesia (UPI) Kampus Daerah Cibiru
            </h2>
            <p className="text-[15px] text-[#425849] leading-relaxed">
              Website pembelajaran interaktif <strong>Detektif Isi Piringku</strong> dikembangkan
              sebagai media pembelajaran digital IPAS Fase C (Kelas V–VI SD) yang menerapkan model
              pembelajaran <strong>DHETIK</strong> (Dekatkan, Hubungkan, Eksplorasi, Tukar Gagasan,
              Ikat Konsep, Karya dan Refleksi).
            </p>
          </div>
          <div className="bg-[#FAF8F3] rounded-2xl border border-[#DCE6DC] px-6 py-5 flex items-center justify-center shrink-0">
            <UpiLogo size="lg" />
          </div>
        </div>

        {/* Academic Information Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl bg-[#FAF8F3] border border-[#DCE6DC] p-5 flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#E9F3EC] text-[#255238] flex items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#4A5D50]">Mata Kuliah</p>
              <p className="font-display text-lg font-bold text-[#1E2D24] mt-0.5">
                Desain Sistem Pembelajaran Digital
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#FAF8F3] border border-[#DCE6DC] p-5 flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#FDF0C4] text-[#6A5209] flex items-center justify-center shrink-0">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#4A5D50]">Program Studi</p>
              <p className="font-display text-lg font-bold text-[#1E2D24] mt-0.5">
                Pendidikan Guru Sekolah Dasar (PGSD)
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#FAF8F3] border border-[#DCE6DC] p-5 flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#FDE4CF] text-[#874312] flex items-center justify-center shrink-0">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#4A5D50]">Institusi</p>
              <p className="font-display text-lg font-bold text-[#1E2D24] mt-0.5">
                Universitas Pendidikan Indonesia (UPI) Kampus Daerah Cibiru
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#FAF8F3] border border-[#DCE6DC] p-5 flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#EDE7F6] text-[#4B3482] flex items-center justify-center shrink-0">
              <UserCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#4A5D50]">Dosen Pengampu</p>
              <p className="font-display text-lg font-bold text-[#1E2D24] mt-0.5">
                Dr. Dede Trie Kurniawan, S.Si., M.Pd.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Developer Team Section */}
      <section className="bg-white rounded-3xl border border-[#DCE6DC] p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#3D7A55]">
              <Users className="w-4 h-4" />
              <span>Tim Penyusun Media Pembelajaran</span>
            </div>
            <h2 className="font-display text-2xl font-bold text-[#1E2D24]">
              Nama Pengembang
            </h2>
          </div>
          <span className="text-xs sm:text-sm font-semibold text-[#4A5D50]">
            Mahasiswa PGSD · UPI Kampus Daerah Cibiru
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {DEVELOPER_TEAM.map((member) => (
            <div
              key={member.nim}
              className="rounded-2xl bg-[#FAF8F3] border border-[#DCE6DC] p-5 flex flex-col justify-between gap-4"
            >
              <div className="flex items-center justify-between">
                <div
                  className={`w-12 h-12 rounded-2xl ${member.accentBg} ${member.accentText} font-display font-extrabold text-lg flex items-center justify-center`}
                >
                  {member.initials}
                </div>
                <span className="font-display text-sm font-bold text-[#4A5D50] tabular-nums">
                  {member.order}
                </span>
              </div>

              <div className="space-y-1">
                <h3 className="font-display text-lg font-bold text-[#1E2D24] leading-snug">
                  {member.name}
                </h3>
                <p className="text-sm font-semibold text-[#3D7A55] tabular-nums">
                  NIM {member.nim}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Closing Note from Nara */}
      <NaraGuide
        pose="celebrating"
        message="Terima kasih sudah belajar bersama Detektif Isi Piringku! Semoga pengetahuan tentang gizi seimbang dan kebiasaan hidup sehat selalu bermanfaat dalam kehidupan sehari-hari."
      />

      {/* Footer Attribution Card */}
      <section className="rounded-2xl bg-[#F1F6F1] border border-[#C5DEC9] p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-sm text-[#255238]">
          <Award className="w-5 h-5 shrink-0" />
          <span className="font-semibold">
            Dikembangkan oleh Kelompok Pengembang PGSD UPI Kampus Daerah Cibiru
          </span>
        </div>
        <UpiLogo size="sm" />
      </section>

      <PageNavFooter prevRoute="evaluasi" prevLabel="Kembali ke Evaluasi" />
    </div>
  );
};
