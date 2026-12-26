import React, { useState } from 'react';
import { ClipboardList } from 'lucide-react';

const jobs = {
  oto: { tr: ['Silecek değişimi', 'Yağ ve filtre değişimi', 'Lastik değişimi'], en: ['Wiper replacement', 'Oil and filter change', 'Tyre change'] },
  telefon: { tr: ['Ekran değişimi', 'Batarya değişimi', 'Şarj soketi onarımı'], en: ['Screen replacement', 'Battery replacement', 'Charging port repair'] },
  baski: { tr: ['500 kartvizit', '100 adet A5 broşür', '20 adet A3 afiş'], en: ['500 business cards', '100 A5 flyers', '20 A3 posters'] }
};

export default function SectorExample({ id, en }: { id: string; en: boolean }) {
  const [choice, setChoice] = useState(0);
  const [slot, setSlot] = useState(0);
  const options = jobs[id as keyof typeof jobs][en ? 'en' : 'tr'];
  const times = en ? ['Today', 'Tomorrow', 'Friday'] : ['Bugün', 'Yarın', 'Cuma'];
  return (
    <section data-example={id} className="min-w-0 rounded-3xl border border-indigo-200/15 bg-gradient-to-br from-indigo-950 to-slate-900 p-5 md:p-8">
      <ClipboardList size={28} className="mb-5 text-indigo-300" aria-hidden />
      <h2 className="font-serif text-3xl">{en ? 'Sample job ticket' : 'Örnek iş fişi'}</h2>
      <div className="my-6 grid gap-4">
        {[options, times].map((values, index) => (
          <label key={index} className="min-w-0 text-sm text-slate-300">
            {index === 0 ? (en ? 'Service' : 'Hizmet') : (en ? 'Pickup day' : 'Teslim günü')}
            <select className="block w-full mt-2 rounded-lg bg-slate-950 p-3 text-base text-white"
              value={index ? slot : choice} onChange={e => (index ? setSlot : setChoice)(Number(e.target.value))}>
              {values.map((value,i) => <option key={i} value={i}>{value}</option>)}
            </select>
          </label>
        ))}
      </div>
      <div aria-live="polite" className="rounded-xl bg-white p-4 text-base text-slate-900">
        <strong className="block">{options[choice]}</strong>{en ? 'Pickup' : 'Teslim'} · {times[slot]}
      </div>
      <p className="mt-4 text-xs leading-relaxed text-slate-300">
        {en ? 'Example only. No job is saved to Seyrinde.' : 'Bu örnek Seyrinde’ye iş kaydetmez.'}
      </p>
    </section>
  );
}
