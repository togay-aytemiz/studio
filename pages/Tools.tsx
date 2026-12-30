import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowUpRight, PanelsTopLeft, Smartphone, Blocks, Timer, Sheet, ListChecks } from 'lucide-react';
import RelatedLinks, { serviceLink, storyLinks } from '../components/RelatedLinks';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FooterCta from '../components/FooterCta';
import { setResourceHead } from '../components/RouteMeta';
import { contactFromPath, toolRoot, toolTitles, toolSlugs, toolByGuide } from '../shared/toolIndex.mjs';
import { guidePath } from '../shared/guideIndex.mjs';
import footerCopy from './footerCta.txt?raw';
import Budget from './tools/Budget';
import ReturnTool from './tools/Return';
import Excel from './tools/Excel';
import Needs from './tools/Needs';

const hub = {
  title: 'İşletmeler için ücretsiz araçlar',
  description: 'Proje bütçenizi hesaplayın, sitenizde hangi özelliklere ihtiyaç duyduğunuzu belirleyin veya işlerinizi Excel’de takip edin. Üyelik gerekmez.'
};
const examples = {
  [toolSlugs.web]: ['lumiso-crm', '/kurumsal-web-sitesi/'],
  [toolSlugs.mobile]: ['biriko', '/mobil-uygulama-gelistirme/'],
  [toolSlugs.software]: ['lumiso-crm', '/musteri-portali/'],
  [toolSlugs.roi]: ['askqualy', '/is-surecleri-otomasyonu/'],
  [toolSlugs.excel]: ['seyrinde', '/yazilim-modernizasyonu/'],
  [toolSlugs.needs]: ['askqualy', '/kurumsal-web-sitesi/']
};

const tools = [
  {
    slug: toolSlugs.web, icon: PanelsTopLeft, title: toolTitles[toolSlugs.web],
    description: 'Sitenizin kapsamını seçin. Yeni bir özellik eklediğinizde tahmini web sitesi maliyetinin nasıl değiştiğini görün.',
    tip: 'Bir kafe için menü yayınlamak ve masalara rezervasyon almak farklı işlerdir. Önce açılışta gerekenleri seçin. Ardından ikinci aşamaya bırakabileceğiniz işlevleri ekleyip farkı karşılaştırın.',
    link: 'Web sitesi tekliflerini karşılaştırın', view: <Budget kind="web" />
  },
  {
    slug: toolSlugs.mobile, icon: Smartphone, title: toolTitles[toolSlugs.mobile],
    description: 'İlk sürümde hangi özelliklerin yer alacağını seçin ve mobil uygulamanızın geliştirme bütçesini hesaplayın.',
    tip: 'Bir kurs uygulamasında öğrencinin ders saatini görmesiyle derse kayıt olup ödeme yapması farklı kapsamlar gerektirir. İlk sürüm için öğrencinin tamamlaması gereken tek bir işle başlamak bütçeyi netleştirir.',
    link: 'Mobil uygulama tekliflerini değerlendirin', view: <Budget kind="mobile" />
  },
  {
    slug: toolSlugs.software, icon: Blocks, title: toolTitles[toolSlugs.software],
    description: 'İşletmenize özel yazılımın kapsamını belirleyin. Ekibinizin kullanacağı özelliklerin proje bütçesine etkisini hesaplayın.',
    tip: 'Örnek bir siparişi teslimata kadar izleyin. Kim kayıt açıyor, kim değişiklikleri onaylıyor, hangi bilgi muhasebeye gidiyor? Bu adımlar ekran ve entegrasyon ihtiyacını belirlemenize yardımcı olur.',
    link: 'Hazır program ve özel yazılımı karşılaştırın', view: <Budget kind="software" />
  },
  {
    slug: toolSlugs.roi, icon: Timer, title: toolTitles[toolSlugs.roi],
    description: 'Tekrarlanan işlere ayırdığınız zamanı ve otomasyon giderlerini girin. Kazanacağınız zamanı ve yatırımın geri dönüşünü görün.',
    tip: 'Örneğin her siparişte beş dakika veri giriyor ve otomasyondan sonra bir dakika kontrol yapıyorsanız işlem başına dört dakika kazanırsınız. Bu süreyi ekibinizin başka işler için kullanabileceği kapasite olarak değerlendirin.',
    link: 'WhatsApp otomasyonunda iş bölümünü planlayın', view: <ReturnTool />
  },
  {
    slug: toolSlugs.excel, icon: Sheet, title: toolTitles[toolSlugs.excel],
    description: 'İşletmenize uygun tabloyu seçin, örnek kaydı inceleyin ve Excel dosyasını indirin. İndirmek için e-posta gerekmez.',
    tip: 'Önce açık işlerinizi girin. Gün sonunda teslim tarihi yaklaşanları kontrol edin. Aynı kayıt üzerinde birkaç kişi çalışıyorsa ekipte kimin güncelleme yapacağını belirleyin.',
    link: 'Excel’den iş takip programına ne zaman geçmeli?', view: <Excel />
  },
  {
    slug: toolSlugs.needs, icon: ListChecks, title: toolTitles[toolSlugs.needs],
    description: 'Müşterilerinizin sitenizde ne yapmasını istediğinizi belirtin. Teklif isterken paylaşabileceğiniz bir ihtiyaç listesi oluşturun.',
    tip: 'Örneğin bir stüdyo, ziyaretçiden deneme dersi talebi alıp saati telefonla doğrulayabilir. Ziyaretçi doğrudan boş saat seçebilecekse güncel takvimi kimin yöneteceğini de belirleyin.',
    link: 'Web sitesi için teklif dosyası hazırlayın', view: <Needs />
  }
];

export default function Tools() {
  const slug = useLocation().pathname.split('/')[2];
  const tool = tools.find(item => item.slug === slug);
  const [project, service] = examples[slug] ?? [];
  const meta = tool || hub;
  const path = tool ? toolRoot + tool.slug + '/' : toolRoot;
  const guide = Object.keys(toolByGuide).find(key => toolByGuide[key] === tool?.slug);
  useEffect(() => {
    setResourceHead(path, meta.title, meta.description, tool ? 'WebPage' : 'CollectionPage');
  }, [path, meta, tool]);

  return <div className="bg-slate-950 text-white">
    <Navbar />
    <main className="mx-auto max-w-6xl px-5 pb-20 pt-24 sm:px-8 md:pt-32">
      {tool && <a href={toolRoot} className="mb-6 inline-block text-sm text-indigo-200 hover:underline">← Tüm araçlar</a>}
      <h1 className="max-w-4xl text-balance font-serif text-4xl leading-tight md:text-6xl">{meta.title}</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">{meta.description}</p>
      {tool && <div key={tool.slug} className="mt-9 border-t border-white/15 pt-8">
        {tool.view}
        <section className="mt-12 max-w-3xl">
          <h2 className="font-serif text-3xl">Uygulama örneği</h2>
          <p className="my-4 text-lg leading-relaxed text-slate-300">{tool.tip}</p>
          <RelatedLinks label="Rehber, proje ve hizmet" links={[
            [guidePath(guide), tool.link], storyLinks[project], serviceLink(service)
          ]} />
        </section>
        <h2 className="mt-16 font-serif text-3xl">Diğer ücretsiz araçlar</h2>
      </div>}
      <ul className="mt-8 grid gap-x-12 sm:grid-cols-2">
        {tools.filter(item => item !== tool).map(({slug, icon: Icon, title, description}) =>
          <li key={slug} className="border-t border-white/15">
            <a href={toolRoot + slug + '/'} className="group block py-7">
              <div className="flex items-center justify-between text-indigo-300"><Icon aria-hidden size={30} /><ArrowUpRight aria-hidden className="transition-transform group-hover:translate-x-1" /></div>
              <h2 className="mb-2 mt-5 text-xl font-semibold group-hover:text-indigo-200">{title}</h2>
              {!tool && <p className="leading-relaxed text-slate-300">{description}</p>}
            </a>
          </li>)}
      </ul>
    </main>
    <FooterCta href={contactFromPath(path)} title={JSON.parse(footerCopy).tr} description="Hangi işi kolaylaştırmak istediğinizi anlatın. İlk sürümün kapsamını birlikte belirleyelim." buttonLabel="Projemi anlatayım" />
    <Footer />
  </div>;
}
