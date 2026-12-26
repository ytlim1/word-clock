'use strict';
// First day of lunar month 1, indexed by Gregorian year from 2024.
// https://www.hko.gov.hk/en/gts/time/calendar/text/files/T2027e.txt (replace year)
const newYearDates = [
  '02-10','01-29','02-17','02-06','01-26','02-13','02-03','01-23','02-11','01-31','02-19','02-08',
  '01-28','02-15','02-04','01-24','02-12','02-01','01-22','02-10','01-30','02-17','02-06','01-26'
];
const animals = 'dragon snake horse goat monkey rooster dog pig rat ox tiger rabbit'.split(' ');

function zodiacScene(now) {
  const year = now.getFullYear();
  const index = year - 2024;
  if (!newYearDates[index]) return null;
  const [month,day] = newYearDates[index].split('-').map(Number);
  // Compare civil dates without letting timezone offsets or DST change day lengths.
  const elapsed = Date.UTC(year,now.getMonth(),now.getDate()) - Date.UTC(year,month-1,day);
  if (elapsed < 0 || elapsed >= 15*86400000) return null;
  const minute = now.getHours() * 60 + now.getMinutes();
  return animals[index % 12] + '-' + (minute % 4 + 1);
}
