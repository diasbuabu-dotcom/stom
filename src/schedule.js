const weekdays = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
const clinicClock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Almaty', year: 'numeric', month: 'numeric', day: 'numeric',
  hour: 'numeric', minute: 'numeric', hourCycle: 'h23',
});

export function clinicNow() {
  const parts = Object.fromEntries(clinicClock.formatToParts(new Date()).map(({type, value}) => [type, Number(value)]));
  return new Date(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute);
}

function clockLabel(minutes) {
  return [Math.floor(minutes / 60), minutes % 60].map(n => String(n).padStart(2, '0')).join(':');
}

export function scheduleLabel({days, from, until}) {
  return days.map(day => weekdays[day]).join(', ') + ' · ' + clockLabel(from) + '–' + clockLabel(until);
}

export function availableTimes(doctor, date, duration, now) {
  if (!doctor || !doctor.days.includes(date.getDay())) return [];
  const times = [];
  for (let minutes = doctor.from; minutes + duration <= doctor.until; minutes += 90) {
    const start = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 0, minutes);
    const reserved = (date.getDate() + (minutes - doctor.from) / 90) % 5 === 0;
    if (start > now && !reserved) times.push(clockLabel(minutes));
  }
  return times;
}
