import { useState, useEffect } from 'react';

function getTimePassed(startDate) {
  const now = new Date();
  if (now < startDate) {
    return { years: 0, months: 0, weeks: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  let years = now.getFullYear() - startDate.getFullYear();
  let months = now.getMonth() - startDate.getMonth();
  let days = now.getDate() - startDate.getDate();
  let hours = now.getHours() - startDate.getHours();
  let minutes = now.getMinutes() - startDate.getMinutes();
  let seconds = now.getSeconds() - startDate.getSeconds();

  if (seconds < 0) {
    minutes--;
    seconds += 60;
  }
  if (minutes < 0) {
    hours--;
    minutes += 60;
  }
  if (hours < 0) {
    days--;
    hours += 24;
  }
  if (days < 0) {
    months--;
    const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
    days += prevMonth.getDate();
  }
  if (months < 0) {
    years--;
    months += 12;
  }

  let weeks = Math.floor(days / 7);
  days = days % 7;

  return { years, months, weeks, days, hours, minutes, seconds };
}

function getUkrainianPlural(number, forms) {
  const n = Math.abs(number) % 100;
  const n1 = n % 10;
  if (n > 10 && n < 20) return forms[2];
  if (n1 > 1 && n1 < 5) return forms[1];
  if (n1 === 1) return forms[0];
  return forms[2];
}

const timeLabels = {
  years: ['рік', 'роки', 'років'],
  months: ['місяць', 'місяці', 'місяців'],
  weeks: ['тиждень', 'тижні', 'тижнів'],
  days: ['день', 'дні', 'днів'],
  hours: ['година', 'години', 'годин'],
  minutes: ['хвилина', 'хвилини', 'хвилин'],
  seconds: ['секунда', 'секунди', 'секунд'],
};

export function useTimeSince(startDate) {
  const [timePassed, setTimePassed] = useState(() => getTimePassed(startDate));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimePassed(getTimePassed(startDate));
    }, 1000);

    return () => clearInterval(timer);
  }, [startDate]);

  return {
    ...timePassed,
    labels: {
      years: getUkrainianPlural(timePassed.years, timeLabels.years),
      months: getUkrainianPlural(timePassed.months, timeLabels.months),
      weeks: getUkrainianPlural(timePassed.weeks, timeLabels.weeks),
      days: getUkrainianPlural(timePassed.days, timeLabels.days),
      hours: getUkrainianPlural(timePassed.hours, timeLabels.hours),
      minutes: getUkrainianPlural(timePassed.minutes, timeLabels.minutes),
      seconds: getUkrainianPlural(timePassed.seconds, timeLabels.seconds),
    },
  };
}
