import React, { useState } from 'react';
import { ToolPanel } from './ToolPanel';

const goals = [
  { action: 'Teklif istesin', result: 'Hizmet sitesi',
    first: 'Her hizmetin yanına örnek bir iş ve kısa bir teklif formu koyun.',
    test: 'Telefondan bir teklif isteyin. Seçilen hizmetin ve iletişim bilgilerinin doğru kişiye ulaştığını kontrol edin.' },
  { action: 'Randevu alsın', result: 'Randevu sitesi',
    first: 'Hizmet süresini ve uygun saatleri gösterin. Müşteriye onay ve iptal bağlantısı gönderin.',
    test: 'İki telefondan aynı saat için randevu alın. Yalnızca ilk rezervasyon onaylanmalı.' },
  { action: 'Ürün satın alsın', result: 'Online mağaza',
    first: 'Ürün sayfasında stok ve teslim süresini, sepette kargo dahil toplam tutarı gösterin.',
    test: 'Test ödemesini yarıda bırakın. Siparişin yanlışlıkla ödendi olarak işaretlenmediğini kontrol edin.' },
  { action: 'İşini takip etsin', result: 'Müşteri portalı',
    first: 'Güvenli girişten sonra işin son durumunu ve planlanan teslim tarihini gösterin.',
    test: 'İki örnek müşteriyle deneyin. Her biri yalnızca kendi kayıtlarını görebilmeli.' }
];

const features = [
  ['İçerikleri ekibimiz güncelleyecek', 'Ekibiniz için düzenleme ve yayınlama yetkilerini ayırın.'],
  ['Başka bir programla veri paylaşacağız', 'İki programın paylaşacağı alanları listeleyin. Tek bir örnek kayıtla aktarımı deneyin.'],
  ['Birden fazla dil kullanacağız', 'Her dil için ayrı bir sayfa adresi ve çevirileri kontrol edecek bir sorumlu belirleyin.']
];

export default function Needs() {
  const [goal, setGoal] = useState(goals[0]);
  const [selected, setSelected] = useState<string[]>([]);
  const summary = [goal.result + ' yaptırmak istiyorum', ...selected].join('. ') + '.';

  return <ToolPanel label="Önerilen ilk sürüm" result={goal.result} summary={summary} detail={<div className="space-y-4">
    <p>{goal.first}</p>
    {features.filter(([label]) => selected.includes(label)).map(([label, tip]) => <p key={label}>{tip}</p>)}
    <p><strong className="block text-white">Teslimde nasıl sınarsınız?</strong>{goal.test}</p>
  </div>}>
    <fieldset>
      <legend className="mb-4 text-xl font-semibold text-white">Ziyaretçi öncelikle ne yapsın?</legend>
      <div className="grid gap-3 sm:grid-cols-2">
        {goals.map(option => <label key={option.action}
          className={'flex cursor-pointer items-center gap-3 rounded-xl border px-3 py-4 ' +
            (goal === option ? 'border-indigo-300 bg-indigo-400/15 text-white' : 'border-white/20 text-slate-300 hover:border-white/50')}>
          <input type="radio" name="goal" className="h-4 w-4 shrink-0 accent-indigo-300" checked={goal === option} onChange={() => setGoal(option)} />
          {option.action}
        </label>)}
      </div>
    </fieldset>
    <fieldset className="mt-8">
      <legend className="mb-2 font-medium text-white">Ekibinizin başka hangi ihtiyaçları var?</legend>
      {features.map(([label]) => <label key={label} className="flex cursor-pointer items-center gap-3 border-b border-white/10 py-3 text-sm text-slate-200 hover:text-white">
        <input type="checkbox" className="h-5 w-5 shrink-0 accent-indigo-300" checked={selected.includes(label)}
          onChange={e => setSelected(e.currentTarget.checked ? [...selected, label] : selected.filter(x => x !== label))} />
        {label}
      </label>)}
    </fieldset>
  </ToolPanel>;
}
