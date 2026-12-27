import React, { useState } from 'react';
import { ToolPanel } from './ToolPanel';
import { NumberField, tl, useAmount } from './Budget';

export default function ReturnTool() {
  const hours = useAmount(40, 1, 100000);
  const hourly = useAmount(450, 1, 100000);
  const setup = useAmount(30000);
  const monthly = useAmount(1800);
  const [share, setShare] = useState(60);
  const valid = hours.valid && hourly.valid && setup.valid && monthly.valid;
  const saved = hours.value * share / 100;
  const benefitCents = hours.value * share * hourly.value;
  const benefit = benefitCents / 100;
  const netCents = benefitCents - monthly.value * 100;
  const cost = setup.value + 12 * monthly.value;
  const balance = (12 * benefitCents - cost * 100) / 100;
  const percent = cost > 0 ? '%' + (100 * balance / cost).toLocaleString('tr-TR', { maximumFractionDigits: 1 }) : 'Gider yok';
  const months = netCents > 0 ? Math.ceil(100 * setup.value / netCents) : null;

  return <ToolPanel label="İlk yıl yatırım getirisi" result={valid ? percent : '—'}
    summary={valid ? `Aylık ${hours.value} saatlik işin %${share} kadarını otomatikleştirmek istiyorum. Saat maliyeti ${tl(hourly.value)}, kurulum ${tl(setup.value)} ve aylık gider ${tl(monthly.value)} varsayımıyla ilk yıl net değer farkı ${tl(balance)} çıktı.` : null}
    detail={valid ? <>
      <p>Ayda {saved.toLocaleString('tr-TR')} saatlik zaman kazanımı öngörülüyor. Bu sürenin tahmini değeri {tl(benefit)}.</p>
      <p>İlk yıl net değer<br />{tl(benefit * 12)} − {tl(cost)} = {tl(balance)}</p>
      <p>{netCents < 0 ? 'Aylık gider, kazanılan sürenin değerini aşıyor.'
        : setup.value === 0 ? 'Başlangıçta kurulum gideri yok.'
        : months === null ? 'Aylık gider kazanılan sürenin değerine eşit. Kurulum gideri karşılanmıyor.'
        : `Aylık net değer ${tl(netCents / 100)} olarak kalırsa kurulum gideri ${months.toLocaleString('tr-TR')}. ayda karşılanır.`}</p>
      <p>{cost > 0 ? 'Getiri yüzdesi, ilk yıl net değerinin kurulum ve 12 aylık gider toplamına bölünmesiyle hesaplanır.' : 'Toplam maliyet sıfır olduğunda getiri yüzdesi hesaplanamaz.'}</p>
    </> : <p>Hesabı görmek için işaretli alanları düzeltin.</p>}>
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-white">Tekrarlanan işin maliyeti</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">Örneğin iki kişi ayda 20’şer saat sipariş kaydı giriyorsa toplam 40 saat yazın. Saatlik maliyet için kişi başı ortalamayı kullanın.</p>
      </div>
      <div className="grid items-end gap-4 sm:grid-cols-2">
        <NumberField label="Aylık toplam süre (saat)" amount={hours} />
        <NumberField label="Saatlik maliyet (TL)" amount={hourly} />
      </div>
      <label className="block text-sm font-medium text-slate-200">
        <span className="flex justify-between gap-3">Otomasyonla kazanılacak süre <span aria-hidden className="text-indigo-200">%{share}</span></span>
        <input type="range" min="0" max="100" value={share} aria-valuetext={'%' + share}
          onChange={e => setShare(Number(e.target.value))} className="mt-1 h-9 w-full cursor-pointer accent-indigo-300" />
        <span className="block font-normal text-slate-400">Kontrol ve düzeltme için harcanacak süreyi dışarıda bırakın.</span>
      </label>
      <div className="grid items-end gap-4 sm:grid-cols-2">
        <NumberField label="Tek seferlik kurulum (TL)" amount={setup} />
        <NumberField label="Aylık bakım ve lisans (TL)" amount={monthly} />
      </div>
      <p className="text-sm leading-relaxed text-slate-400">Örnek tutarları kendi değerlerinizle değiştirin. Boşa çıkan zamanı başka işlerde kullanabileceğinizi varsayıyoruz. Nakit tasarrufu, fiilî giderlerinizin ne kadar azaldığına bağlıdır.</p>
    </div>
  </ToolPanel>;
}
