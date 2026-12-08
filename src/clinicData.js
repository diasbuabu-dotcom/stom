export const photos={hero:'./images/clinic-exterior.jpg', clinic:'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1400&q=85', room:'./images/clinic-equipment.png', smile:'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=900&q=85', doctor1:'./images/staff-1.jpg', doctor2:'./images/staff-2.jpg', doctor3:'./images/staff-3.jpg'};
export const services=[
 {id:'therapy', minutes:90,name:'Лечение зубов',title:'Здоровье начинается с заботы',desc:'Лечим кариес и корневые каналы бережно, с увеличением и эффективной анестезией.',price:'от 18 000 ₸',duration:'45–90 минут',image:photos.room},
 {id:'implants', minutes:60,name:'Имплантация',title:'Уверенная улыбка на годы',desc:'Восстанавливаем утраченные зубы с помощью современных имплантационных систем.',price:'от 180 000 ₸',duration:'от 60 минут',image:photos.clinic,icon:'implant'},
 {id:'prosthetics', minutes:60,name:'Протезирование',title:'Комфорт и естественный вид',desc:'Коронки и виниры с точной посадкой и оттенком, который подходит именно вам.',price:'от 95 000 ₸',duration:'от 60 минут',image:photos.smile,icon:'smile'},
 {id:'whitening', minutes:60,name:'Отбеливание',title:'Естественная яркость улыбки',desc:'Профессиональное отбеливание с заботой о чувствительности эмали.',price:'от 75 000 ₸',duration:'60 минут',image:'https://images.unsplash.com/photo-1606265752439-1f18756aa5fc?auto=format&fit=crop&w=900&q=85',icon:'sparkles'},
 {id:'checkup', minutes:45,name:'Профилактика',title:'Профилактика и гигиена',desc:'Профессиональная чистка, диагностика и понятный план ухода за зубами.',price:'от 25 000 ₸',duration:'45 минут',image:photos.room,icon:'care'}
];
export const doctors = [
  {name:'Алия Нурланова', role:'Стоматолог-терапевт', photo:photos.doctor1, days:[1,2,3,4,5], from:540, until:1080, services:['therapy','whitening','checkup']},
  {name:'Данияр Садыков', role:'Хирург-имплантолог', photo:photos.doctor2, days:[2,4,6], from:600, until:1140, services:['implants']},
  {name:'Мадина Касымова', role:'Стоматолог-ортопед', photo:photos.doctor3, days:[1,3,5,0], from:720, until:1260, services:['prosthetics']},
];
