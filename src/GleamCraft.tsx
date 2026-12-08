import { useEffect, useRef, useState } from 'react';
import { Smile } from 'lucide-react';
import { doctors, photos, services } from './clinicData';
import { reviews } from './reviewsData';
import { scheduleLabel } from './schedule';
import VisitForm from './VisitForm';
import './gleam.css';

const details = (section: string) => '?clinic#' + section;
const art = (name: string) => './gleam/' + name;
const menuLinks = [
  ['Услуги и цены','#offerings'], ['Расписание врачей','#team'], ['Онлайн-запись','#visit'],
  ['О клинике','#our-story'], ['Преимущества',details('advantages')], ['Акции и скидки',details('offers')],
  ['Отзывы','#stories'], ['Контакты','#address'],
];

function Header() {
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    function key(event: KeyboardEvent) {
      if (event.key === 'Escape') {setOpen(false); trigger.current?.focus();}
    }
    function outside(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    }
    window.addEventListener('keydown',key);
    window.addEventListener('pointerdown',outside);
    return () => {window.removeEventListener('keydown',key); window.removeEventListener('pointerdown',outside);};
  },[open]);
  return <header className="gleam-header flex items-center justify-between" ref={header}>
    <a className="clinic-brand" href="#top" aria-label="Стоматология Улыбка, главная"><Smile aria-hidden="true"/>Улыбка</a>
    <div className="header-tools"><a className="header-price" href="#offerings">Цены</a><a className="header-price" href="#team">Врачи</a><a className="pill appointment-link" href="#visit">Записаться</a>
      <button ref={trigger} aria-controls="main-menu" aria-expanded={open} className="pill" onClick={()=>setOpen(!open)}>{open?'Закрыть':'Меню'}</button></div>
    <nav id="main-menu" hidden={!open} aria-label="Навигация по сайту">{menuLinks.map(([name,href])=><a key={href} href={href} onClick={()=>setOpen(false)}>{name}</a>)}</nav>
  </header>;
}

function Stories() {
  const rail = useRef<HTMLDivElement>(null);
  function slide(direction:number) {
    const list = rail.current;
    if (!list) return;
    const cards = Array.from(list.children) as HTMLElement[];
    const end = list.scrollWidth - list.clientWidth;
    const left = list.scrollLeft;
    const stops = [...new Set(cards.map(card=>Math.min(end,card.offsetLeft-cards[0].offsetLeft)))];
    const target = direction>0 ? stops.find(x=>x>left+2)??0 : stops.reverse().find(x=>x<left-2)??end;
    list.scrollTo({left:target,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  }
  return <section className="stories" id="stories"><h2>Отзывы пациентов</h2><p className="section-note">10 демонстрационных отзывов о приёме в «Улыбке»</p>
    <div className="story-rail flex" ref={rail} role="region" aria-label="Отзывы пациентов" tabIndex={0}>{reviews.map(([name,service,rating,quote])=>
      <article key={name} className="story flex flex-col justify-between items-center">
        <div><p>«{quote}»</p><div className="stars flex justify-center" aria-label={rating+' из 5 звёзд'}>{Array.from({length:rating},(_,i)=><img key={i} src={art('star.svg')} alt=""/>)}</div></div>
        <div className="story-author"><strong>{name}</strong><small>{service}</small></div>
      </article>)}</div>
    <div className="story-controls flex justify-center">{['previous','next'].map((name,i)=><button key={name} onClick={()=>slide(i?1:-1)} aria-label={i?'Следующий отзыв':'Предыдущий отзыв'}><img src={art(name+'.svg')} alt=""/></button>)}</div>
  </section>;
}

export default function GleamCraft() {
  const [serviceId,setServiceId] = useState('checkup');
  function chooseService(id:string) {
    setServiceId(id);
    document.getElementById('visit')?.scrollIntoView();
  }
  return <div className="gleam relative" id="top"><Header/>
    <main className="gleam-flow flex flex-col">
      <section className="gleam-hero"><p className="tagline">Клиника «Улыбка» · Алматы</p>
        <h1 aria-label="Лучшая стоматология в Алмате">
          <span className="hero-line flex"><span className="hero-first">Лучшая <small>стоматология</small></span><img src={art('hero-portrait.png')} alt=""/></span>
          <span className="hero-line flex"><img src={art('hero-brush.png')} alt=""/><span>в Алмате</span></span>
        </h1>
        <p className="intro">На первом приёме врач покажет снимки, объяснит варианты лечения и составит план с ценами в тенге. Вы сможете выбрать подходящий вариант и удобное время.</p>
      </section>
      <section className="about-gleam relative overflow-hidden" id="our-story">
        <img className="about-portrait" src={photos.hero} alt="Фасад стоматологии «Улыбка» в Алматы"/>
        <p className="yellow-note">Алматы, проспект Абая, 150/230. Ждём вас ежедневно с 9:00 до 21:00.</p>
        <div className="blue-note"><a className="pill" href={details('about')}>О клинике</a><h2>Знакомство<br/>с вашим<br/>врачом</h2>
          <a className="arrow-link inline-flex items-center" href="#team">Расписание<img src={art('arrow.svg')} alt=""/></a></div>
      </section>
      <section className="offerings" id="offerings"><h2>Услуги и цены</h2>
        <div className="offering-grid grid">{services.map((service,i)=><article className={'offering flex flex-col justify-between '+['blue','ink','green'][i%3]} key={service.id}>
          <div><h3>{service.name}</h3><p className="service-price">{service.price} · {service.duration}</p></div>
          <button className="arrow-link inline-flex items-center" onClick={()=>chooseService(service.id)} aria-label={'Записаться на услугу: '+service.name}>Записаться<img src={art('arrow.svg')} alt=""/></button>
        </article>)}<a href={details('offers')} className="offering offer-promo flex flex-col justify-between"><h3>Акции<br/>и скидки</h3><span>Посмотреть предложения ↗</span></a></div>
      </section>
      <section id="team"><h2>Наши врачи</h2><p className="section-note">Расписание приёма по времени Алматы</p>
        <div className="team-grid">{doctors.map(d=><article key={d.name}><img src={d.photo} alt={d.name} loading="lazy"/><div><h3>{d.name}</h3><p>{d.role}</p><strong>{scheduleLabel(d)}</strong></div></article>)}</div>
      </section>
      <VisitForm serviceId={serviceId} onServiceChange={setServiceId}/><Stories/>
      <footer className="gleam-footer dark-panel" id="address"><div className="footer-columns">
        <a href="#top" className="clinic-brand"><Smile aria-hidden="true"/>Улыбка</a>
        <div><h3>Часы работы</h3><p>Ежедневно<br/>09:00–21:00</p><a className="footer-detail" href="#team">Расписание врачей</a></div>
        <div><h3>Адрес</h3><address>Алматы<br/>пр. Абая, 150/230</address><a className="footer-detail" href="https://maps.google.com/?q=Алматы+Абая+150/230">На карте ↗</a></div>
        <div><h3>Связаться</h3><ul><li><a href="tel:+77273123456">+7 (727) 312-34-56</a></li><li><a href="https://wa.me/77273123456">WhatsApp ↗</a></li><li><a href="#visit">Запись на приём</a></li></ul></div>
      </div><div className="footer-base flex items-center justify-between"><p>© {new Date().getFullYear()} Стоматология «Улыбка»</p><a href="#top">Наверх ↑</a></div></footer>
    </main></div>;
}
