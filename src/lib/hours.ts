const hourFmt = new Intl.DateTimeFormat('ru-RU', { timeZone: 'Europe/Moscow', hour: 'numeric', hourCycle: 'h23' });

export function isOpenAt(now: Date, [openH, closeH]: readonly [number, number]): boolean {
  const h = Number(hourFmt.format(now));
  return h >= openH && h < closeH;
}
