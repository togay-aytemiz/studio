import React, { useState } from 'react';
import { Download } from 'lucide-react';
import { ToolPanel } from './ToolPanel';

const templates = [
  { id: 'atolye', name: 'Atölye', fields: ['Ürün ve ölçü', 'İşlem'], sample: ['Ceket, 42 beden', 'Kol kısaltma'], status: 'Provada' },
  { id: 'servis', name: 'Teknik servis', fields: ['Cihaz ve model', 'Arıza'], sample: ['Telefon, A12', 'Şarj olmuyor'], status: 'Parça bekliyor' },
  { id: 'baski', name: 'Baskı', fields: ['Baskı ve adet', 'Malzeme'], sample: ['100 kartvizit', '350 g kuşe'], status: 'Onay bekliyor' }
];

export default function Excel() {
  const [template, setTemplate] = useState(templates[0]);
  const { id, name, fields, sample, status } = template;

  return <ToolPanel label="Seçtiğiniz şablon" result={name}
    summary={name + ' için iş ve teslimat takibini dijitalleştirmek istiyorum.'}
    detail={<div className="space-y-4">
      <a className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-100 px-4 py-3 font-semibold text-slate-950 hover:bg-white"
        href={'/araclar/' + id + '-is-takibi.xlsx'} download>
        <Download size={18} aria-hidden />Excel’i indir (.xlsx)
      </a>
      <p>Dosya 200 boş satırla açılır. Her işe bir fiş numarası verin. Durumu listeden seçtiğinizde teslim bekleyen ve teslim edilen işlerin sayısı güncellenir.</p>
      <p>Teslim tarihi geçen açık işler kırmızıyla işaretlenir.</p>
    </div>}>
    <fieldset>
      <legend className="mb-4 text-xl font-semibold text-white">Hangi işleri takip ediyorsunuz?</legend>
      <div className="flex flex-wrap gap-2">
        {templates.map(option => <label key={option.id}
          className={'flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-3 text-sm ' +
            (option.id === id ? 'border-indigo-300 bg-indigo-400/15 text-white' : 'border-white/20 text-slate-300 hover:border-white/50')}>
          <input type="radio" name="template" className="h-4 w-4 accent-indigo-300" checked={option.id === id} onChange={() => setTemplate(option)} />
          {option.name}
        </label>)}
      </div>
    </fieldset>
    <h3 className="mb-3 mt-8 font-medium text-white">Örnek iş kaydı</h3>
    <dl className="divide-y divide-white/10 rounded-xl border border-white/10 bg-slate-900 px-4 text-sm">
      {[['Fiş no', '001'], [fields[0], sample[0]], [fields[1], sample[1]], ['Durum', status]].map(([label, value]) =>
        <div key={label} className="flex flex-wrap justify-between gap-2 py-3">
          <dt className="text-slate-400">{label}</dt>
          <dd className="font-medium text-indigo-100">{value}</dd>
        </div>)}
    </dl>
    <p className="mt-4 text-sm leading-relaxed text-slate-300">Excel’de ayrıca müşteri, sorumlu, teslim tarihi ve not alanlarını doldurabilirsiniz.</p>
  </ToolPanel>;
}
