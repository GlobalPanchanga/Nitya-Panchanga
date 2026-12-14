(() => {
  const cache = new Map();
  let manifestPromise;
  const read = async file => {
    const response = await fetch('daily-timings/' + file);
    if (!response.ok) throw Error('Could not load daily timing data');
    return response.json();
  };
  const segment = (start, end, count, first, last = first) => [
    start + (end - start) * (first - 1) / count,
    start + (end - start) * last / count,
  ];
  function overlappingWindows(windows, rise, next) {
    let first = 0;
    let last = windows.length;
    while (first < last) {
      const middle = Math.floor((first + last) / 2);
      if (windows[middle][1] <= rise) first = middle + 1;
      else last = middle;
    }
    const result = [];
    for (let i = first; i < windows.length && windows[i][0] < next; i++) result.push(windows[i]);
    return result;
  }

  window.loadDailyTimings = async place => {
    manifestPromise ??= read('manifest.json').catch(error => {
      manifestPromise = undefined;
      throw error;
    });
    const manifest = await manifestPromise;
    const id = place.place_id;
    if (!manifest.files[id]) throw Error('City missing from the daily timing catalog');
    if (!cache.has(id)) {
      if (cache.size >= 5) cache.delete(cache.keys().next().value);
      cache.set(id, read(manifest.files[id]).catch(error => {
        cache.delete(id);
        throw error;
      }));
    }
    const city = await cache.get(id);
    if (city.place_id !== id) throw Error('Daily timing city mismatch');
    return { manifest, city };
  };

  window.calculateDailyTimings = (data, grahas, day) => {
    const { manifest, city } = data;
    const date = new Date(day + 'T00:00:00Z');
    const weekday = date.getUTCDay();
    const offset = (date.getTime() - Date.UTC(manifest.year, 0, 1)) / 86400000;
    const rise = grahas.sunrise;
    const set = city.sunset[offset];
    const next = grahas.nextSunrise ?? city.final_next_sunrise;
    if (!(rise < set && set < next)) throw Error('Invalid sunrise and sunset order');

    const byDay = (count, first, last) => segment(rise, set, count, first, last);
    const durmuhurta = [
      [[14]], [[9], [12]], [[4]], [[8]], [[6], [12]], [[4], [9]], [[1, 2]],
    ][weekday].map(([first, last]) => byDay(15, first, last));
    if (weekday === 2) durmuhurta.push(segment(set, next, 15, 7));

    return {
      'Amrutha Galige': overlappingWindows(manifest.amrita, rise, next),
      'Visha Galige': overlappingWindows(manifest.visha, rise, next),
      'Rahu Kaala': [byDay(8, [8, 2, 7, 5, 6, 4, 3][weekday])],
      Yamaganda: [byDay(8, [5, 4, 3, 2, 1, 7, 6][weekday])],
      'Guligai Kaala': [byDay(8, 7 - weekday)],
      'Dur Muhurtha': durmuhurta,
      'Abhijith Muhurtha': weekday === 3 ? [] : [byDay(15, 8)],
    };
  };

  window.renderDailyTimings = (data, grahas, day, timezone, translate, language) => {
    const section = document.createElement('section');
    const title = document.createElement('h2');
    title.className = 'panchanga-heading';
    title.textContent = translate('Daily timings');
    section.append(title);
    if (!data || !grahas) {
      section.append(translate('Daily timings unavailable.'));
      return section;
    }
    const date = new Intl.DateTimeFormat('en-CA', {
      timeZone: timezone, year: 'numeric', month: '2-digit', day: '2-digit',
    });
    const kannada = language === 'kn-IN';
    const time = new Intl.DateTimeFormat('en-US', { timeZone: timezone, hour: 'numeric', minute: '2-digit' });
    const monthDay = new Intl.DateTimeFormat('en-US', { timeZone: timezone, month: 'short', day: 'numeric' });
    const dateTime = new Intl.DateTimeFormat(language, {
      timeZone: timezone, month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit',
    });
    const format = seconds => {
      const instant = new Date(Math.round(seconds / 60) * 60000);
      const parts = Object.fromEntries(date.formatToParts(instant).map(({ type, value }) => [type, value]));
      const localDay = `${parts.year}-${parts.month}-${parts.day}`;
      if (kannada && localDay !== day) return `${time.format(instant)}, ${monthDay.format(instant)}`;
      return (localDay === day ? time : dateTime).format(instant);
    };
    const list = document.createElement('dl');
    for (const [key, windows] of Object.entries(window.calculateDailyTimings(data, grahas, day))) {
      const label = document.createElement('dt');
      const value = document.createElement('dd');
      label.textContent = translate(key);
      for (const [start, end] of windows) {
        const line = document.createElement('div');
        line.textContent = translate(`${format(start)} – ${format(end)}`);
        value.append(line);
      }
      if (!windows.length) value.textContent = translate('None');
      list.append(label, value);
    }
    section.append(list);
    return section;
  };
})();
