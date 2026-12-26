'use strict';
// First day of lunar month 1, indexed by Gregorian year from 2024.
// https://www.hko.gov.hk/en/gts/time/calendar/text/files/T2027e.txt (replace year)
const newYearDates = [
  '02-10','01-29','02-17','02-06','01-26','02-13','02-03','01-23','02-11','01-31','02-19','02-08',
  '01-28','02-15','02-04','01-24','02-12','02-01','01-22','02-10','01-30','02-17','02-06','01-26'
];
const animals = 'dragon snake horse goat monkey rooster dog pig rat ox tiger rabbit'.split(' ');

const landscapes = ['dawn','daylight','sunset','moonlake'];

function automaticBackground(now) {
  const minute = now.getHours() * 60 + now.getMinutes();
  const index = now.getFullYear() - 2024;
  if (!newYearDates[index]) return {surface: landscapes[minute % 4]};

  const [month,day] = newYearDates[index].split('-').map(Number);
  const offset = Date.UTC(now.getFullYear(),now.getMonth(),now.getDate()) -
    Date.UTC(now.getFullYear(),month-1,day);
  const festival = offset >= 0 && offset < 15 * 86400000;
  // Every group ends with one zodiac scene. Advance landscapes independently.
  const length = festival ? 2 : 3;
  const group = Math.floor(minute / length);
  if (minute % length === length - 1) {
    const animal = animals[(index + (offset < 0 ? 11 : 12)) % 12];
    return {surface:'zodiac', scene:animal + '-' + (group % 4 + 1)};
  }
  return {surface: landscapes[(minute - group) % 4]};
}
