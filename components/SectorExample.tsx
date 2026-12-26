import React, { useState } from 'react';
import { CalendarDays, ClipboardList } from 'lucide-react';

const requests = {
  guzellik: { tr: ['Manikür', 'Kalıcı oje', 'Tırnak tasarımı'], en: ['Manicure', 'Gel polish', 'Nail art'] },
  yuzme: { tr: ['Çocuk başlangıç grubu', 'Yetişkin başlangıç grubu', 'Teknik geliştirme'], en: ['Children’s beginners', 'Adult beginners', 'Stroke improvement'] },
  antrenor: { tr: ['Salonda birebir ders', 'Açık havada antrenman', 'Online görüşme'], en: ['One-to-one gym session', 'Outdoor training', 'Online consultation'] },
  fitness: { tr: ['Salon turu', 'Deneme antrenmanı', 'Grup dersi'], en: ['Gym tour', 'Trial workout', 'Group class'] },
  kuafor: { tr: ['Saç kesimi', 'Dip boya', 'Renk değişimi'], en: ['Haircut', 'Root touch-up', 'Colour change'] }
};
const jobs = {
  oto: { tr: ['Silecek değişimi', 'Yağ ve filtre değişimi', 'Lastik değişimi'], en: ['Wiper replacement', 'Oil and filter change', 'Tyre change'] },
  telefon: { tr: ['Ekran değişimi', 'Batarya değişimi', 'Şarj soketi onarımı'], en: ['Screen replacement', 'Battery replacement', 'Charging port repair'] },
  baski: { tr: ['500 kartvizit', '100 adet A5 broşür', '20 adet A3 afiş'], en: ['500 business cards', '100 A5 flyers', '20 A3 posters'] }
};

export default function SectorExample({ id, en }: { id: string; en: boolean }) {
  const [choice, setChoice] = useState(0);
  const [slot, setSlot] = useState(0);
  const job = id in jobs;
  const list = job ? jobs[id as keyof typeof jobs] : requests[id as keyof typeof requests];
  const options = list[en ? 'en' : 'tr'];
  const times = job ? (en ? ['Today', 'Tomorrow', 'Friday'] : ['Bugün', 'Yarın', 'Cuma']) :
    [id === 'fitness' ? '07:30' : '11:00','14:30','17:00'];
  const Icon = job ? ClipboardList : CalendarDays;
  const service = options[choice].toLocaleLowerCase(en ? 'en' : 'tr');
  const time = times[slot];
  return (
    <section data-example={id} className="min-w-0 rounded-3xl border border-indigo-200/15 bg-gradient-to-br from-indigo-950 to-slate-900 p-5 md:p-8">
      <Icon size={28} className="mb-5 text-indigo-300" aria-hidden />
      <h2 className="font-serif text-3xl">{job ? (en ? 'Sample job ticket' : 'Örnek iş fişi') : (en ? 'Try a booking request' : 'Randevu talebini deneyin')}</h2>
      <div className="my-6 grid gap-4">
        {[options, times].map((values, index) => (
          <label key={index} className="min-w-0 text-sm text-slate-300">
            {index === 0 ? (en ? 'Service' : 'Hizmet') : job ? (en ? 'Pickup day' : 'Teslim günü') : (en ? 'Preferred time' : 'Tercih edilen saat')}
            <select className="block w-full mt-2 rounded-lg bg-slate-950 p-3 text-base text-white"
              value={index ? slot : choice} onChange={e => (index ? setSlot : setChoice)(Number(e.target.value))}>
              {values.map((value,i) => <option key={i} value={i}>{value}</option>)}
            </select>
          </label>
        ))}
      </div>
      <div aria-live="polite" className="rounded-xl bg-white p-4 text-base text-slate-900">
        {job ? <><strong className="block">{options[choice]}</strong>{en ? 'Pickup' : 'Teslim'} · {time}</>
          : en ? `Hello, is there a place available at ${time} for ${service}?` : `Merhaba, ${service} için saat ${time} uygun mu?`}
      </div>
      <p className="mt-4 text-xs leading-relaxed text-slate-300">
        {job ? (en ? 'Example only. No job is saved to Seyrinde.' : 'Bu örnek Seyrinde’ye iş kaydetmez.') :
          (en ? 'Preview only. No message or booking is sent.' : 'Örnek önizleme. Mesaj gönderilmez, randevu oluşturulmaz.')}
      </p>
    </section>
  );
}
