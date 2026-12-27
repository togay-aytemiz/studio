import React, { useId, useState } from 'react';
import { ToolPanel } from './ToolPanel';

type Scope = {
  project: string;
  base: string;
  days: number;
  monthly: number;
  extras: [string, number][];
};

const scopes: Record<'web' | 'mobile' | 'software', Scope> = {
  web: {
    project: 'Web sitesi',
    base: 'Ana sayfa, hizmetler, hakkımızda ve iletişim formu bulunan bir tanıtım sitesi.',
    days: 4, monthly: 250,
    extras: [['İkinci dil', 2], ['Blog ve içerik yönetimi', 3], ['Online randevu takvimi', 5], ['Ürün kataloğu ve filtreler', 4]]
  },
  mobile: {
    project: 'Mobil uygulama',
    base: 'iOS ve Android için ortak kodla geliştirilen bir rezervasyon uygulaması. Üye girişi, takvim, yönetim paneli ve yayın hazırlığı dahil.',
    days: 30, monthly: 5000,
    extras: [['Anlık bildirimler', 2], ['Harita ve konum arama', 4], ['Uygulama içi abonelik', 6], ['Çevrimdışı kullanım ve eşitleme', 8]]
  },
  software: {
    project: 'Özel yazılım',
    base: 'Ekibinizin müşteri kaydı açıp siparişlerin durumunu güncelleyebildiği bir web paneli.',
    days: 12, monthly: 1000,
    extras: [['Role göre erişim yetkileri', 3], ['Excel’den kayıt aktarımı', 2], ['Müşteri portalı', 6], ['Muhasebe yazılımı bağlantısı', 5]]
  }
};

export const tl = (n: number) => n.toLocaleString('tr-TR', { maximumFractionDigits: 2 }) + ' TL';

export function useAmount(initial: number, min = 0, max = 9999999) {
  const [raw, setRaw] = useState(String(initial));
  const value = Number(raw);
  const valid = /^\d+$/.test(raw) && value >= min && value <= max;
  return { value, raw, setRaw, min, max, valid };
}

export function NumberField({ label, amount }: { label: string; amount: ReturnType<typeof useAmount> }) {
  const id = useId();
  return <div className="min-w-0">
    <label className="block text-sm font-medium text-slate-200" htmlFor={id}>{label}</label>
    <input id={id} value={amount.raw} onChange={e => amount.setRaw(e.target.value)}
      inputMode="numeric" aria-invalid={!amount.valid} aria-describedby={amount.valid ? undefined : id + '-error'}
      className="mt-2 w-full rounded-lg border border-slate-600 bg-slate-950 px-3 py-2.5 text-base text-white tabular-nums outline-offset-2 focus:outline-indigo-300 aria-invalid:border-rose-300" />
    {!amount.valid && <p id={id + '-error'} className="mt-1 text-sm text-rose-200">
      {amount.min} ile {amount.max.toLocaleString('tr-TR')} arasında, ayraçsız bir tam sayı girin.
    </p>}
  </div>;
}

export default function Budget({ kind }: { kind: keyof typeof scopes }) {
  const scope = scopes[kind];
  const [selected, setSelected] = useState<string[]>([]);
  const base = useAmount(scope.days, 1, 1000);
  const daily = useAmount(6000, 1);
  const monthly = useAmount(scope.monthly);
  const valid = base.valid && daily.valid && monthly.valid;
  const extraDays = scope.extras.reduce((sum, [name, days]) => selected.includes(name) ? sum + days : sum, 0);
  const days = base.value + extraDays;
  const setup = days * daily.value;
  const annual = monthly.value * 12;
  const total = tl(setup + annual);
  const features = selected.length ? ' Ek özellikler olarak ' + selected.join(', ') + ' istiyorum.' : '';

  return <ToolPanel label="Tahmini ilk yıl maliyeti" result={valid ? total : '—'}
    summary={valid ? `${scope.project} projemi planlıyorum.${features} Örnek hesabımda ${days} iş günü × ${tl(daily.value)} ve aylık ${tl(monthly.value)} giderle ilk yıl toplamı ${total} çıktı.` : null}
    detail={valid ? <>
      <p>Temel kapsam için {base.value}, ek özellikler için {extraDays} iş günü ayırdınız.</p>
      <p>Geliştirme<br />{days} gün × {tl(daily.value)} = {tl(setup)}</p>
      <p>Yıllık işletme gideri<br />12 ay × {tl(monthly.value)} = {tl(annual)}</p>
      <p>Giderler değişmezse ikinci yıl için {tl(annual)} ayırın. Vergiler ve sonradan eklenen işler hesaba dahil değil.</p>
    </> : <p>Hesabı görmek için işaretli alanları düzeltin.</p>}>
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-white">Temel kapsam</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">{scope.base}</p>
      </div>
      <div className="grid items-end gap-4 sm:grid-cols-2">
        <NumberField label="Temel kapsam (iş günü)" amount={base} />
        <NumberField label="Günlük ücret (TL)" amount={daily} />
      </div>
      <fieldset>
        <legend className="mb-2 font-medium text-white">Hangi özellikler eklensin?</legend>
        {scope.extras.map(([name, count]) => {
          const checked = selected.includes(name);
          return <label key={name} className="flex cursor-pointer items-center gap-3 border-b border-white/10 py-3 text-sm text-slate-200 hover:text-white">
            <input type="checkbox" className="h-5 w-5 shrink-0 accent-indigo-300" checked={checked}
              onChange={() => setSelected(checked ? selected.filter(x => x !== name) : [...selected, name])} />
            {name}<span className="ml-auto shrink-0 text-indigo-200">+{count} gün</span>
          </label>;
        })}
      </fieldset>
      <NumberField label="Aylık işletme gideri (TL)" amount={monthly} />
      <p className="text-sm leading-relaxed text-slate-400">Süreler ve ücretler örnektir, teklif niteliği taşımaz. Barındırma, destek ve lisans gibi yıllık giderleri 12’ye bölerek aylık tutara ekleyin.</p>
    </div>
  </ToolPanel>;
}
