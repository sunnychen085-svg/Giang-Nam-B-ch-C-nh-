import React, { useMemo, useState } from 'react';
import {
  ArrowUpDown,
  BookOpen,
  Building2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Languages,
  Loader2,
  LockOpen,
  MapPin,
  Search,
  X,
} from 'lucide-react';
import type { BuildingKind, CityId, CityInfo, WikiBuilding } from '../types';
import { buildBiligameWikiUrl, normalizeText, RARITY_META } from '../utils/graphHelpers';
import { hasRemainingCjk } from '../utils/viTranslator';

interface BuildingsViewProps {
  buildings: WikiBuilding[];
  cities: CityInfo[];
  citiesById: Record<CityId, CityInfo>;
}

type BuildingSortMode = 'unlock-asc' | 'unlock-desc' | 'prosperity-desc' | 'name-asc';

const KIND_META: Record<BuildingKind, { labelVi: string; shortVi: string }> = {
  production: { labelVi: 'Sản xuất', shortVi: 'Sản xuất' },
  commercial: { labelVi: 'Thương nghiệp', shortVi: 'Thương nghiệp' },
  residential: { labelVi: 'Cư trú & Kho', shortVi: 'Cư trú' },
  entertainment: { labelVi: 'Giải trí & Viên lâm', shortVi: 'Giải trí' },
  special: { labelVi: 'Kỳ quan & Địa danh', shortVi: 'Kỳ quan' },
};

const SORT_OPTIONS: Array<{ id: BuildingSortMode; label: string }> = [
  { id: 'unlock-asc', label: 'Cấp mở khóa: Thấp → Cao' },
  { id: 'unlock-desc', label: 'Cấp mở khóa: Cao → Thấp' },
  { id: 'prosperity-desc', label: 'Phồn Vinh: Cao → Thấp' },
  { id: 'name-asc', label: 'Tên công trình: A → Z' },
];

export const BuildingsView: React.FC<BuildingsViewProps> = ({
  buildings,
  cities,
  citiesById,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [kindFilter, setKindFilter] = useState<BuildingKind | 'all'>('all');
  const [cityFilter, setCityFilter] = useState<CityId | 'all' | 'universal' | 'event'>('all');
  const [sortBy, setSortBy] = useState<BuildingSortMode>('unlock-asc');
  const [visibleCount, setVisibleCount] = useState(48);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const [aiDescMap, setAiDescMap] = useState<Record<string, string>>({});
  const [translatingId, setTranslatingId] = useState<string | null>(null);
  const [translateError, setTranslateError] = useState<string | null>(null);
  const [expandedStories, setExpandedStories] = useState<Record<string, boolean>>({});
  const [readerBuilding, setReaderBuilding] = useState<WikiBuilding | null>(null);
  const [showOriginalInReader, setShowOriginalInReader] = useState(false);

  const normQuery = normalizeText(searchQuery);

  const { prefectures, observatories, towns, prefectureIds } = useMemo(() => {
    const prefs = cities.filter((c) => c.regionGroup === 'prefecture');
    const obs = cities.filter((c) => c.regionGroup === 'observatory');
    const twn = cities.filter((c) => c.regionGroup === 'town');
    return {
      prefectures: prefs,
      observatories: obs,
      towns: twn,
      prefectureIds: new Set(prefs.map((p) => p.id)),
    };
  }, [cities]);

  const countsByKind = useMemo(() => {
    const counts: Record<BuildingKind, number> = {
      production: 0,
      commercial: 0,
      residential: 0,
      entertainment: 0,
      special: 0,
    };
    for (const b of buildings) {
      counts[b.kind] = (counts[b.kind] ?? 0) + 1;
    }
    return counts;
  }, [buildings]);

  const leveledCount = useMemo(
    () => buildings.filter((b) => b.unlockLevel !== undefined).length,
    [buildings]
  );

  const filteredBuildings = useMemo(() => {
    const matched = buildings.filter((b) => {
      if (kindFilter !== 'all' && b.kind !== kindFilter) return false;
      if (cityFilter === 'universal') {
        const prefCount = b.cities.filter((cid) => prefectureIds.has(cid)).length;
        if (prefCount < 8) return false;
      } else if (cityFilter === 'event') {
        if (b.cities.length > 0) return false;
      } else if (cityFilter !== 'all') {
        if (!b.cities.includes(cityFilter)) return false;
      }

      if (!normQuery) return true;
      const cityNames = b.cities
        .map((cid) => `${citiesById[cid]?.nameVi ?? ''} ${citiesById[cid]?.nameZh ?? ''}`)
        .join(' ');
      const unlockStr =
        b.unlockLevel !== undefined
          ? `cap ${b.unlockLevel} lv${b.unlockLevel} lv ${b.unlockLevel} ${b.unlockLevel}`
          : 'ky quan tu sua dac biet';
      const haystack = normalizeText(
        `${b.nameVi} ${b.nameZh} ${KIND_META[b.kind].labelVi} ${b.productVi} ${b.productZh} ${b.usageVi} ${b.descVi} ${cityNames} ${unlockStr}`
      );
      return haystack.includes(normQuery);
    });

    return [...matched].sort((a, b) => {
      if (sortBy === 'unlock-asc') {
        const aHas = a.unlockLevel !== undefined;
        const bHas = b.unlockLevel !== undefined;
        if (aHas && !bHas) return -1;
        if (!aHas && bHas) return 1;
        if (aHas && bHas && a.unlockLevel !== b.unlockLevel) {
          return (a.unlockLevel as number) - (b.unlockLevel as number);
        }
        const aPref = a.prefectureLevel ?? 999;
        const bPref = b.prefectureLevel ?? 999;
        if (aPref !== bPref) return aPref - bPref;
        return a.nameVi.localeCompare(b.nameVi, 'vi');
      }

      if (sortBy === 'unlock-desc') {
        const aHas = a.unlockLevel !== undefined;
        const bHas = b.unlockLevel !== undefined;
        if (aHas && !bHas) return -1;
        if (!aHas && bHas) return 1;
        if (aHas && bHas && a.unlockLevel !== b.unlockLevel) {
          return (b.unlockLevel as number) - (a.unlockLevel as number);
        }
        const aPref = a.prefectureLevel ?? 0;
        const bPref = b.prefectureLevel ?? 0;
        if (aPref !== bPref) return bPref - aPref;
        return a.nameVi.localeCompare(b.nameVi, 'vi');
      }

      if (sortBy === 'prosperity-desc') {
        const aPros = a.prosperity ?? -1;
        const bPros = b.prosperity ?? -1;
        if (aPros !== bPros) return bPros - aPros;
        return a.nameVi.localeCompare(b.nameVi, 'vi');
      }

      return a.nameVi.localeCompare(b.nameVi, 'vi');
    });
  }, [buildings, kindFilter, cityFilter, normQuery, citiesById, prefectureIds, sortBy]);

  const translateBuildingDesc = async (b: WikiBuilding) => {
    if (!b.descZh) return;
    setTranslatingId(b.id);
    setTranslateError(null);
    try {
      const res = await fetch('/api/ai/translate-lore', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subjectName: `Kiến trúc ${b.nameVi} (${b.nameZh})`,
          sections: [
            {
              key: b.id,
              label: 'Mô tả & câu chuyện kiến trúc',
              textZh: b.descZh.slice(0, 1200),
            },
          ],
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setTranslateError(data.error || 'Không thể dịch mô tả kiến trúc bằng AI.');
      } else if (Array.isArray(data.translations)) {
        const hit = data.translations.find((t: { key: string; textVi: string }) => t.key === b.id);
        if (hit?.textVi) {
          setAiDescMap((prev) => ({ ...prev, [b.id]: hit.textVi }));
        }
      }
    } catch {
      setTranslateError('Mất kết nối máy chủ dịch AI.');
    } finally {
      setTranslatingId(null);
    }
  };

  const formatCityTags = (cityIds: CityId[]): { text: string; toneClass: string } => {
    if (cityIds.length === 0) {
      return {
        text: 'Khu vực đặc biệt / Sự kiện',
        toneClass: 'text-[#9A6B2F]',
      };
    }

    const prefList = cityIds.filter((cid) => citiesById[cid]?.regionGroup === 'prefecture');
    const obsList = cityIds.filter((cid) => citiesById[cid]?.regionGroup === 'observatory');
    const townList = cityIds.filter((cid) => citiesById[cid]?.regionGroup === 'town');

    const parts: string[] = [];

    if (prefList.length === 8) {
      parts.push('Cả 8 phủ');
      if (obsList.length > 0) parts.push('Kê Minh Sơn');
      if (townList.length > 0) parts.push(`+${townList.length} tiểu trấn`);
      return { text: parts.join(' · '), toneClass: 'text-[#266554]' };
    }

    if (prefList.length === 0) {
      for (const cid of obsList) {
        parts.push(citiesById[cid]?.nameVi ?? cid);
      }
      const shownTowns = townList.slice(0, 4).map((cid) => citiesById[cid]?.nameVi ?? cid);
      parts.push(...shownTowns);
      if (townList.length > 4) {
        parts.push(`+${townList.length - 4} tiểu trấn khác`);
      }
      return {
        text: parts.join(' · '),
        toneClass: obsList.length > 0 && townList.length === 0 ? 'text-[#9A6B2F]' : 'text-[#266554]',
      };
    }

    parts.push(
      ...prefList.map((cid) => (citiesById[cid]?.nameVi ?? cid).replace(' Phủ', ''))
    );
    for (const cid of obsList) {
      parts.push(citiesById[cid]?.nameVi ?? cid);
    }
    if (townList.length > 0 && townList.length <= 2) {
      parts.push(...townList.map((cid) => citiesById[cid]?.nameVi ?? cid));
    } else if (townList.length > 2) {
      parts.push(`+${townList.length} tiểu trấn`);
    }

    return { text: parts.join(' · '), toneClass: 'text-[#266554]' };
  };

  const selectedTownId = towns.some((t) => t.id === cityFilter) ? cityFilter : '';

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="border-b border-[#DCD4C6] pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#7C756B]">
            Đồng bộ trọn bộ {buildings.length} công trình từ Biligame Wiki · Sắp xếp theo cấp Tri Phủ mở khóa & đủ 24 địa khu (8 Thành Phủ · Kê Minh Sơn · 15 Tiểu Trấn)
          </p>
          <h1 className="mt-1.5 font-editorial text-3xl sm:text-4xl font-semibold text-[#1E1C1A] text-balance">
            Thư viện Kiến trúc & Công trình Giang Nam
          </h1>
          <p className="mt-2 text-sm text-[#57524B] max-w-2xl leading-relaxed">
            Tra cứu toàn bộ công trình Sản xuất, Thương nghiệp, Cư trú, Giải trí và Kỳ quan kèm ảnh chính thức, cấp độ Tri Phủ mở khóa ({leveledCount} công trình theo cấp), Phồn Vinh, sản phẩm tạo ra và địa khu sở hữu.
          </p>
        </div>

        <div className="text-xs text-[#57524B] tabular-nums whitespace-nowrap">
          Tổng số: <strong className="text-[#1E1C1A]">{buildings.length}</strong> kiến trúc ·{' '}
          Hiển thị: <strong className="text-[#A83226]">{filteredBuildings.length}</strong>
        </div>
      </div>

      {/* Filter Bar */}
      <section className="bg-[#FDFBF7] border border-[#DCD4C6] rounded-lg p-4 space-y-3.5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* Building Kind Tabs */}
          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EBE5D9] rounded-md">
            <button
              type="button"
              onClick={() => {
                setKindFilter('all');
                setVisibleCount(48);
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer ${
                kindFilter === 'all'
                  ? 'bg-[#FDFBF7] text-[#1E1C1A] shadow-xs'
                  : 'text-[#57524B] hover:text-[#1E1C1A]'
              }`}
            >
              Tất cả ({buildings.length})
            </button>
            {(Object.keys(KIND_META) as BuildingKind[]).map((kind) => (
              <button
                key={kind}
                type="button"
                onClick={() => {
                  setKindFilter(kind);
                  setVisibleCount(48);
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                  kindFilter === kind
                    ? 'bg-[#FDFBF7] text-[#1E1C1A] shadow-xs'
                    : 'text-[#57524B] hover:text-[#1E1C1A]'
                }`}
              >
                {KIND_META[kind].shortVi}{' '}
                <span className="font-mono text-[11px] text-[#7C756B] tabular-nums">
                  ({countsByKind[kind]})
                </span>
              </button>
            ))}
          </div>

          {/* Search Input + Unlock Level Sort Select */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 flex-1 lg:max-w-lg">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#7C756B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setVisibleCount(48);
                }}
                placeholder="Tìm tên kiến trúc, sản phẩm, cấp mở khóa (vd: cấp 19)..."
                className="w-full pl-9 pr-8 py-2 text-xs sm:text-sm bg-[#FAF7F0] border border-[#DCD4C6] rounded-md text-[#1E1C1A] placeholder:text-[#9B9284] focus:outline-none focus:border-[#A83226]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Xóa từ khóa tìm kiếm"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#7C756B] hover:text-[#1E1C1A] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="relative shrink-0">
              <ArrowUpDown className="w-3.5 h-3.5 text-[#7C756B] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                aria-label="Sắp xếp kiến trúc"
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value as BuildingSortMode);
                  setVisibleCount(48);
                }}
                className="w-full sm:w-auto pl-8 pr-3 py-2 text-xs bg-[#FAF7F0] border border-[#DCD4C6] rounded-md text-[#1E1C1A] focus:outline-none focus:border-[#A83226]"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* 24-Region Filter Row (8 Prefectures + Ke Minh Son + 15 Towns dropdown) */}
        <div className="pt-2.5 border-t border-[#EFEAE0] flex flex-wrap items-center gap-1.5 text-xs">
          <span className="inline-flex items-center gap-1 text-[#7C756B] mr-1">
            <MapPin className="w-3.5 h-3.5" />
            Địa khu:
          </span>
          {(
            [
              { id: 'all', label: 'Mọi địa khu' },
              ...prefectures.map((c) => ({ id: c.id, label: c.nameVi.replace(' Phủ', '') })),
              ...observatories.map((c) => ({ id: c.id, label: c.nameVi })),
              { id: 'universal', label: 'Cả 8 phủ' },
              { id: 'event', label: 'Sự kiện / Đặc biệt' },
            ] as Array<{ id: CityId | 'all' | 'universal' | 'event'; label: string }>
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => {
                setCityFilter(opt.id);
                setVisibleCount(48);
              }}
              className={`px-2.5 py-1 rounded border transition-colors cursor-pointer ${
                cityFilter === opt.id
                  ? 'bg-[#A83226] text-white border-[#A83226]'
                  : opt.id === 'jimingshan'
                  ? 'bg-[#FAF7F0] text-[#9A6B2F] border-[#C9A86A] hover:text-[#1E1C1A]'
                  : 'bg-[#FAF7F0] text-[#57524B] border-[#DCD4C6] hover:text-[#1E1C1A]'
              }`}
            >
              {opt.label}
            </button>
          ))}

          {/* 15 Towns & Counties Selector */}
          <select
            aria-label="Lọc theo Tiểu Trấn & Huyện Đảo"
            value={selectedTownId}
            onChange={(e) => {
              const val = e.target.value as CityId | '';
              setCityFilter(val || 'all');
              setVisibleCount(48);
            }}
            className={`px-2.5 py-1 rounded border text-xs transition-colors focus:outline-none cursor-pointer ${
              selectedTownId
                ? 'bg-[#A83226] text-white border-[#A83226] font-medium'
                : 'bg-[#FAF7F0] text-[#57524B] border-[#DCD4C6] hover:text-[#1E1C1A]'
            }`}
          >
            <option value="" className="bg-[#FAF7F0] text-[#1E1C1A]">
              Tiểu Trấn & Huyện Đảo ({towns.length})…
            </option>
            {towns.map((t) => (
              <option key={t.id} value={t.id} className="bg-[#FAF7F0] text-[#1E1C1A]">
                {t.nameVi} ({t.nameZh})
              </option>
            ))}
          </select>
        </div>
      </section>

      {translateError && (
        <div className="p-3.5 rounded-lg border border-[#A83226]/30 bg-[#FDF2F0] text-xs text-[#A83226]">
          {translateError}
        </div>
      )}

      {/* Buildings Grid */}
      {filteredBuildings.length === 0 ? (
        <div className="bg-[#FDFBF7] border border-[#DCD4C6] rounded-lg p-10 text-center text-sm text-[#7C756B]">
          Không có kiến trúc nào khớp bộ lọc hiện tại. Thử chọn “Mọi địa khu” hoặc xóa từ khóa tìm kiếm.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredBuildings.slice(0, visibleCount).map((b) => {
            const rMeta = RARITY_META[b.rarity];
            const translated = aiDescMap[b.id] || b.descVi;
            const hasCjkStory = Boolean(
              b.descZh && (!translated || hasRemainingCjk(translated))
            );
            const cityTagInfo = formatCityTags(b.cities);
            const showImg = Boolean(b.imageUrl && !failedImages[b.id]);

            return (
              <article
                key={b.id}
                className="bg-[#FDFBF7] border border-[#DCD4C6] rounded-lg p-4 sm:p-5 flex flex-col justify-between gap-3"
              >
                <div className="space-y-3">
                  {/* Top Row: Side-by-Side Official Artwork + Key Metadata */}
                  <div className="flex items-start gap-4">
                    {/* Official Biligame Wiki Building Image */}
                    <div className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 rounded-md border border-[#DCD4C6] bg-[#FAF7F0] flex items-center justify-center overflow-hidden p-1.5">
                      {showImg ? (
                        <img
                          src={b.imageUrl}
                          alt={b.nameVi}
                          loading="lazy"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [b.id]: true }))
                          }
                          className="w-full h-full object-contain"
                        />
                      ) : (
                        <div className="flex flex-col items-center justify-center text-center px-1">
                          <Building2
                            className="w-6 h-6 opacity-60"
                            style={{ color: rMeta.color }}
                          />
                          <span className="mt-1 font-cjk text-[11px] text-[#7C756B] line-clamp-2">
                            {b.nameZh}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Title, Kind Tag, Unlock Level, Size & City Tags */}
                    <div className="flex-1 min-w-0 space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-[11px] text-[#7C756B]">
                        <span className="inline-flex items-center gap-1 flex-wrap">
                          <Building2 className="w-3 h-3 text-[#A83226] shrink-0" />
                          <strong className="font-semibold text-[#1E1C1A]">
                            {KIND_META[b.kind].labelVi}
                          </strong>
                          {b.size && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="font-mono text-[#57524B]">{b.size}</span>
                            </>
                          )}
                        </span>
                        <span
                          className="font-semibold shrink-0"
                          style={{ color: rMeta.color }}
                        >
                          {rMeta.fullLabel}
                        </span>
                      </div>

                      <div>
                        <h3 className="text-base font-semibold text-[#1E1C1A] leading-snug">
                          {b.nameVi}
                        </h3>
                        {b.nameVi !== b.nameZh && (
                          <p className="font-cjk text-xs text-[#7C756B] mt-0.5">{b.nameZh}</p>
                        )}
                      </div>

                      {/* Official Unlock Level Line */}
                      <div className="flex items-center gap-1.5 text-xs tabular-nums">
                        <LockOpen className="w-3.5 h-3.5 text-[#9A6B2F] shrink-0" />
                        {b.unlockLevel !== undefined ? (
                          <span className="text-[#57524B]">
                            <span className="font-medium text-[#1E1C1A]">Mở khóa: </span>
                            <strong className="font-mono text-[#A83226]">
                              Tri Phủ Cấp {b.unlockLevel}
                            </strong>
                            {b.prefectureLevel !== undefined && (
                              <span className="text-[#7C756B]">
                                {' '}
                                · Châu phủ Cấp {b.prefectureLevel}
                              </span>
                            )}
                          </span>
                        ) : (
                          <span className="text-[#7C756B]">
                            <span className="font-medium text-[#1E1C1A]">Mở khóa: </span>
                            {b.cities.length > 0
                              ? 'Tu sửa công trình / Kỳ quan bản đồ'
                              : 'Sự kiện / Hoạt động đặc biệt'}
                          </span>
                        )}
                      </div>

                      {/* Accurate 24-Region Tag Line */}
                      <div className="flex items-start gap-1.5 text-xs">
                        <MapPin className="w-3.5 h-3.5 text-[#A83226] shrink-0 mt-0.5" />
                        <span className="text-[#57524B] leading-snug">
                          <span className="font-medium text-[#1E1C1A]">Địa khu: </span>
                          <span className={`font-medium ${cityTagInfo.toneClass}`}>
                            {cityTagInfo.text}
                          </span>
                        </span>
                      </div>

                      {/* Stats & Product */}
                      {(b.productVi ||
                        b.prosperity !== undefined ||
                        b.environment !== undefined) && (
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#57524B] tabular-nums pt-1 border-t border-[#EFEAE0]">
                          {b.productVi && (
                            <span>
                              Sản phẩm:{' '}
                              <strong className="text-[#1E1C1A]">{b.productVi}</strong>
                            </span>
                          )}
                          {b.prosperity !== undefined && (
                            <span>
                              Phồn Vinh:{' '}
                              <strong className="font-mono text-[#266554]">
                                +{b.prosperity}
                              </strong>
                            </span>
                          )}
                          {b.environment !== undefined && (
                            <span>
                              Môi trường:{' '}
                              <strong
                                className={`font-mono ${
                                  b.environment >= 0 ? 'text-[#266554]' : 'text-[#A83226]'
                                }`}
                              >
                                {b.environment > 0 ? `+${b.environment}` : b.environment}
                              </strong>
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Usage & Full Verbatim Vietnamese Building Story */}
                  <div className="text-xs space-y-2 pt-2 border-t border-[#EFEAE0]">
                    <p className="text-[#57524B] leading-relaxed">
                      <span className="font-semibold text-[#1E1C1A]">Công dụng: </span>
                      {b.usageVi}
                    </p>
                    {translated && translated !== b.usageVi ? (() => {
                      const paragraphs = translated
                        .split(/\n+/)
                        .map((p) => p.trim())
                        .filter(Boolean);
                      const isLongStory = translated.length > 260 || paragraphs.length > 3;
                      const isExpanded = Boolean(expandedStories[b.id]);

                      return (
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-semibold text-[#1E1C1A] inline-flex items-center gap-1">
                              <BookOpen className="w-3 h-3 text-[#A83226]" />
                              Câu chuyện kiến trúc
                            </span>
                            {isLongStory && (
                              <button
                                type="button"
                                onClick={() => {
                                  setReaderBuilding(b);
                                  setShowOriginalInReader(false);
                                }}
                                className="inline-flex items-center gap-1 text-[11px] font-medium text-[#A83226] hover:underline cursor-pointer"
                              >
                                Mở khung đọc truyện
                              </button>
                            )}
                          </div>

                          {isExpanded || !isLongStory ? (
                            <div className="space-y-2 text-[#3D3934] leading-relaxed">
                              {paragraphs.map((para, pIdx) => (
                                <p key={pIdx} className="whitespace-pre-line">
                                  {para}
                                </p>
                              ))}
                            </div>
                          ) : (
                            <p className="text-[#3D3934] leading-relaxed whitespace-pre-line line-clamp-4">
                              {translated}
                            </p>
                          )}

                          {isLongStory && (
                            <div className="flex items-center gap-3 pt-0.5">
                              <button
                                type="button"
                                onClick={() =>
                                  setExpandedStories((prev) => ({
                                    ...prev,
                                    [b.id]: !prev[b.id],
                                  }))
                                }
                                className="inline-flex items-center gap-1 text-[11px] font-medium text-[#266554] hover:underline cursor-pointer"
                              >
                                {isExpanded ? (
                                  <>
                                    Thu gọn
                                    <ChevronUp className="w-3 h-3" />
                                  </>
                                ) : (
                                  <>
                                    Đọc trọn câu chuyện ({translated.length.toLocaleString('vi-VN')} ký tự)
                                    <ChevronDown className="w-3 h-3" />
                                  </>
                                )}
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })() : hasCjkStory ? (
                      <p className="font-cjk text-[11px] text-[#7C756B] leading-relaxed line-clamp-3">
                        「{b.descZh}」
                      </p>
                    ) : null}
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="pt-2.5 border-t border-[#EFEAE0] flex items-center justify-between gap-2 text-[11px]">
                  <div className="flex items-center gap-3">
                    {hasCjkStory ? (
                      <button
                        type="button"
                        disabled={translatingId === b.id}
                        onClick={() => translateBuildingDesc(b)}
                        className="inline-flex items-center gap-1 font-medium text-[#266554] hover:underline disabled:opacity-60 cursor-pointer"
                      >
                        {translatingId === b.id ? (
                          <Loader2 className="w-3 h-3 animate-spin" />
                        ) : (
                          <Languages className="w-3 h-3" />
                        )}
                        Dịch câu chuyện kiến trúc bằng AI
                      </button>
                    ) : (
                      <span className="text-[#7C756B]">
                        {aiDescMap[b.id]
                          ? 'Đã dịch bởi AI'
                          : translated && translated !== b.usageVi
                          ? 'Dịch toàn văn câu chuyện'
                          : 'Đã dịch tiếng Việt'}
                      </span>
                    )}

                    {b.descZh && translated && translated !== b.usageVi && (
                      <button
                        type="button"
                        onClick={() => {
                          setReaderBuilding(b);
                          setShowOriginalInReader(false);
                        }}
                        className="inline-flex items-center gap-1 text-[#7C756B] hover:text-[#1E1C1A] cursor-pointer"
                      >
                        <BookOpen className="w-3 h-3" />
                        Đọc & đối chiếu
                      </button>
                    )}
                  </div>

                  <a
                    href={buildBiligameWikiUrl(b.nameZh)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#7C756B] hover:text-[#A83226]"
                  >
                    Wiki gốc
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {visibleCount < filteredBuildings.length && (
        <div className="text-center pt-2">
          <button
            type="button"
            onClick={() => setVisibleCount((n) => n + 48)}
            className="px-4 py-2 text-xs font-medium rounded border border-[#DCD4C6] bg-[#FDFBF7] text-[#1E1C1A] hover:bg-[#EFEAE0] cursor-pointer"
          >
            Tải thêm ({filteredBuildings.length - visibleCount} kiến trúc nữa)
          </button>
        </div>
      )}

      {/* Full-Screen Editorial Building Story Reader Modal */}
      {readerBuilding && (() => {
        const storyVi = aiDescMap[readerBuilding.id] || readerBuilding.descVi;
        const viParagraphs = storyVi
          .split(/\n+/)
          .map((p) => p.trim())
          .filter(Boolean);
        const zhParagraphs = (readerBuilding.descZh || '')
          .split(/\n+/)
          .map((p) => p.trim())
          .filter(Boolean);
        const rMeta = RARITY_META[readerBuilding.rarity];
        const cityInfo = formatCityTags(readerBuilding.cities);

        return (
          <div
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-6"
            onClick={() => setReaderBuilding(null)}
          >
            <div
              className="bg-[#FDFBF7] border border-[#DCD4C6] rounded-xl shadow-2xl w-full max-w-3xl max-h-[88vh] flex flex-col overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="px-5 py-4 border-b border-[#DCD4C6] flex items-center justify-between gap-4 bg-[#FAF7F0]">
                <div className="flex items-center gap-3.5 min-w-0">
                  {readerBuilding.imageUrl && !failedImages[readerBuilding.id] && (
                    <div className="w-12 h-12 shrink-0 rounded-md border border-[#DCD4C6] bg-[#FDFBF7] p-1 flex items-center justify-center overflow-hidden">
                      <img
                        src={readerBuilding.imageUrl}
                        alt={readerBuilding.nameVi}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="text-[11px] text-[#7C756B] truncate">
                      <span style={{ color: rMeta.color }} className="font-semibold">
                        {rMeta.fullLabel}
                      </span>{' '}
                      · {KIND_META[readerBuilding.kind].labelVi}
                      {readerBuilding.unlockLevel !== undefined
                        ? ` · Tri Phủ Cấp ${readerBuilding.unlockLevel}`
                        : ''}
                    </p>
                    <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#1E1C1A] truncate">
                      {readerBuilding.nameVi}{' '}
                      {readerBuilding.nameVi !== readerBuilding.nameZh && (
                        <span className="font-cjk text-sm font-normal text-[#7C756B]">
                          {readerBuilding.nameZh}
                        </span>
                      )}
                    </h2>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {readerBuilding.descZh && (
                    <button
                      type="button"
                      onClick={() => setShowOriginalInReader((v) => !v)}
                      className={`px-3 py-1.5 text-xs font-medium rounded border transition-colors cursor-pointer ${
                        showOriginalInReader
                          ? 'bg-[#A83226] text-white border-[#A83226]'
                          : 'bg-[#FDFBF7] text-[#57524B] border-[#DCD4C6] hover:text-[#1E1C1A]'
                      }`}
                    >
                      {showOriginalInReader ? 'Xem bản tiếng Việt' : 'Đối chiếu bản gốc'}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setReaderBuilding(null)}
                    aria-label="Đóng khung đọc truyện"
                    className="p-1.5 rounded border border-[#DCD4C6] text-[#57524B] hover:text-[#1E1C1A] hover:bg-[#EFEAE0] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-5 sm:p-7 overflow-y-auto space-y-5">
                <div className="text-xs text-[#57524B] pb-4 border-b border-[#EFEAE0] space-y-1.5">
                  <p>
                    <strong className="text-[#1E1C1A]">Công dụng:</strong> {readerBuilding.usageVi}
                  </p>
                  <p>
                    <strong className="text-[#1E1C1A]">Địa khu:</strong>{' '}
                    <span className={cityInfo.toneClass}>{cityInfo.text}</span>
                  </p>
                </div>

                <div className="space-y-3.5">
                  <h3 className="font-editorial text-lg font-semibold text-[#1E1C1A] flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[#A83226]" />
                    {showOriginalInReader
                      ? `Nguyên văn câu chuyện (${readerBuilding.nameZh})`
                      : `Câu chuyện của ${readerBuilding.nameVi}`}
                  </h3>

                  {showOriginalInReader ? (
                    <div className="space-y-3 font-cjk text-sm text-[#3D3934] leading-8">
                      {zhParagraphs.map((para, idx) => (
                        <p key={idx}>{para}</p>
                      ))}
                    </div>
                  ) : (
                    <div className="space-y-3.5 text-sm sm:text-[15px] text-[#3D3934] leading-7">
                      {viParagraphs.map((para, idx) => (
                        <p key={idx} className="whitespace-pre-line">
                          {para}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Modal Footer */}
              <div className="px-5 py-3 border-t border-[#DCD4C6] bg-[#FAF7F0] flex items-center justify-between text-xs text-[#7C756B]">
                <span>Dịch toàn văn 100% từ hồ sơ kiến trúc Biligame Wiki</span>
                <a
                  href={buildBiligameWikiUrl(readerBuilding.nameZh)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#A83226] hover:underline font-medium"
                >
                  Mở trang Wiki gốc
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
};
