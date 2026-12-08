import { useRef, useState, type FormEvent } from 'react';
import { doctors, services } from './clinicData';
import { availableTimes, clinicNow } from './schedule';

type Doctor = (typeof doctors)[number];
const formatDate = (day:Date) => [day.getFullYear(),String(day.getMonth()+1).padStart(2,'0'),String(day.getDate()).padStart(2,'0')].join('-');
const dayFromInput = (value:string) => new Date(value+'T00:00:00');
const label = (value:string,options:Intl.DateTimeFormatOptions) => dayFromInput(value).toLocaleDateString('ru-RU',options);

function Schedule({doctor,minutes}:{doctor:Doctor;minutes:number}) {
  const slotsFor = (day:Date) => availableTimes(doctor,day,minutes,clinicNow());
  const [date,setDate] = useState(()=>{
    const day = clinicNow();
    while (!slotsFor(day).length) day.setDate(day.getDate()+1);
    return formatDate(day);
  });
  const slots = date ? slotsFor(dayFromInput(date)) : [];
  const [time,setTime] = useState<string>(()=>slots[0]??'');
  function changeDate(value:string) {
    setDate(value);
    setTime(value ? slotsFor(dayFromInput(value))[0]??'' : '');
  }
  return <>
    <label className="picker"><span>{date?label(date,{day:'numeric',month:'short'}):'Дата'}</span><img src="./gleam/chevron.svg" alt=""/>
      <input type="date" name="date" aria-label="Дата приёма" min={formatDate(clinicNow())} value={date} required onChange={e=>changeDate(e.target.value)} onClick={e=>{try{e.currentTarget.showPicker();}catch{/* Используется встроенный календарь браузера. */}}}/></label>
    <label className="picker"><span>{time||'Нет времени'}</span><img src="./gleam/chevron.svg" alt=""/>
      <select aria-label="Время приёма" name="time" value={time} disabled={!slots.length} onChange={e=>setTime(e.target.value)}>{slots.map(hour=><option key={hour}>{hour}</option>)}</select></label>
    <button className="submit-visit" disabled={!slots.includes(time)}>Подтвердить запись</button>
    {!slots.length&&<p className="form-message" role="status">На эту дату нет свободного времени. Выберите другой день.</p>}
  </>;
}

type Booking = {name:string;service:string;doctor:string;price:string;date:string;time:string};
export default function VisitForm({serviceId,onServiceChange}:{serviceId:string;onServiceChange:(id:string)=>void}) {
  const service = services.find(s=>s.id===serviceId)!;
  const dentist = doctors.find(d=>d.services.includes(service.id))!;
  const [error,setError] = useState('');
  const [booking,setBooking] = useState<Booking|null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  function book(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get('name')??'').trim();
    const phone = String(form.get('phone')??'');
    const date = String(form.get('date')??'');
    const time = String(form.get('time')??'');
    if (!name||!/^[+\d()\s-]+$/.test(phone)||!/^\d{10,15}$/.test(phone.replace(/\D/g,''))) {
      setError('Укажите имя и номер телефона из 10–15 цифр.');
      return;
    }
    if (!availableTimes(dentist,dayFromInput(date),service.minutes,clinicNow()).includes(time)) {
      setError('Это время уже прошло. Выберите другую дату или время.');
      return;
    }
    setError('');
    setBooking({name,service:service.name,doctor:dentist.name,price:service.price,date,time});
    dialog.current?.showModal();
  }

  return <section id="visit" className="visit dark-panel"><h2>Запись на приём</h2>
    <form onSubmit={book} onChange={()=>setError('')}>
      <div className="visit-service"><label>Услуга<select aria-label="Услуга" value={serviceId} onChange={e=>onServiceChange(e.target.value)}>{services.map(s=><option key={s.id} value={s.id}>{s.name} · {s.price}</option>)}</select></label>
        <p><span>Ваш врач</span>{dentist.name}</p></div>
      <input aria-label="Ваше имя" name="name" autoComplete="name" placeholder="Ваше имя" required/>
      <input aria-label="Номер телефона" name="phone" type="tel" autoComplete="tel" placeholder="Номер телефона" required/>
      <Schedule key={serviceId} doctor={dentist} minutes={service.minutes}/>
      {error&&<p className="form-message" role="alert">{error}</p>}
    </form><p className="demo-note">Демонстрационная запись. Время указано для Алматы.</p>
    <dialog ref={dialog} aria-labelledby="confirmation-heading" className="visit-dialog">
      {booking&&<><h3 id="confirmation-heading">Спасибо, {booking.name}!</h3><p>Демонстрационная запись оформлена.</p>
        <dl><dt>Услуга</dt><dd>{booking.service} · {booking.price}</dd><dt>Врач</dt><dd>{booking.doctor}</dd><dt>Дата и время</dt><dd>{label(booking.date,{day:'numeric',month:'long',year:'numeric'})}, {booking.time}</dd></dl>
        <button onClick={()=>dialog.current?.close()}>Вернуться на сайт</button></>}
    </dialog>
  </section>;
}
