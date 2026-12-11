(() => {
  const words = new Map();
  const add = (english, kannada) => {
    const keys = english.split('|');
    const values = kannada.split('|');
    if (keys.length !== values.length) throw Error('Kannada translation table mismatch');
    keys.forEach((key, i) => words.set(key, values[i]));
  };

  add('Panchanga|Samvatsara|Ayana|Arka (Saura Maasa)|Ritu|Amanta Maasa|Paksha|Tithi|Vaara|Nakshatra|Yoga|Karana|Sooryodaya',
      'ಪಂಚಾಂಗ|ಸಂವತ್ಸರ|ಅಯನ|ಅರ್ಕ (ಸೌರ ಮಾಸ)|ಋತು|ಅಮಾಂತ ಮಾಸ|ಪಕ್ಷ|ತಿಥಿ|ವಾರ|ನಕ್ಷತ್ರ|ಯೋಗ|ಕರಣ|ಸೂರ್ಯೋದಯ');
  add('Daily timings|Amrutha Galige|Visha Galige|Rahu Kaala|Yamaganda|Guligai Kaala|Dur Muhurtha|Abhijith Muhurtha|None|Daily timings unavailable.',
      'ದಿನದ ಸಮಯಗಳು|ಅಮೃತ ಗಳಿಗೆ|ವಿಷ ಗಳಿಗೆ|ರಾಹು ಕಾಲ|ಯಮಗಂಡ|ಗುಳಿಕ ಕಾಲ|ದುರ್ಮುಹೂರ್ತ|ಅಭಿಜಿತ್ ಮುಹೂರ್ತ|ಇಲ್ಲ|ದಿನದ ಸಮಯಗಳು ಲಭ್ಯವಿಲ್ಲ.');
  add('Mesha|Vrishabha|Mithuna|Karka|Simha|Kanya|Tula|Vrischika|Dhanu|Makara|Kumbha|Meena',
      'ಮೇಷ|ವೃಷಭ|ಮಿಥುನ|ಕರ್ಕಾಟಕ|ಸಿಂಹ|ಕನ್ಯಾ|ತುಲಾ|ವೃಶ್ಚಿಕ|ಧನು|ಮಕರ|ಕುಂಭ|ಮೀನ');
  add('Chaitra|Vaishakha|Jyeshtha|Ashadha|Shravana|Bhadrapada|Ashwina|Ashwayuja|Kartika|Margashirsha|Pausha|Magha|Phalguna|Adhika|Nija',
      'ಚೈತ್ರ|ವೈಶಾಖ|ಜ್ಯೇಷ್ಠ|ಆಷಾಢ|ಶ್ರಾವಣ|ಭಾದ್ರಪದ|ಆಶ್ವಯುಜ|ಆಶ್ವಯುಜ|ಕಾರ್ತಿಕ|ಮಾರ್ಗಶಿರ|ಪುಷ್ಯ|ಮಾಘ|ಫಾಲ್ಗುಣ|ಅಧಿಕ|ನಿಜ');
  add('Vishvavasu|Vishwavasu|Parabhava|Plavanga|Uttarayana|Dakshinayana|Vasanta|Grishma|Varsha|Sharad|Sharad (Autumn)|Hemant (Prewinter)|Shishira (Winter)|Hemanta|Shishira|Spring|Summer|Monsoon|Autumn|Winter|Prewinter',
      'ವಿಶ್ವಾವಸು|ವಿಶ್ವಾವಸು|ಪರಾಭವ|ಪ್ಲವಂಗ|ಉತ್ತರಾಯಣ|ದಕ್ಷಿಣಾಯನ|ವಸಂತ|ಗ್ರೀಷ್ಮ|ವರ್ಷಾ|ಶರದ್|ಶರದೃತು|ಹೇಮಂತ|ಶಿಶಿರ|ಹೇಮಂತ|ಶಿಶಿರ|ವಸಂತ|ಬೇಸಿಗೆ|ಮಳೆಗಾಲ|ಶರದೃತು|ಚಳಿಗಾಲ|ಹೇಮಂತ');
  add('Shukla|Krishna|Pratipada|Prathama|Dwitiya|Tritiya|Chaturthi|Panchami|Shashthi|Saptami|Ashtami|Navami|Dashami|Ekadashi|Dwadashi|Trayodashi|Chaturdashi|Purnima|Amavasya',
      'ಶುಕ್ಲ|ಕೃಷ್ಣ|ಪ್ರತಿಪದಾ|ಪ್ರಥಮಾ|ದ್ವಿತೀಯಾ|ತೃತೀಯಾ|ಚತುರ್ಥಿ|ಪಂಚಮಿ|ಷಷ್ಠಿ|ಸಪ್ತಮಿ|ಅಷ್ಟಮಿ|ನವಮಿ|ದಶಮಿ|ಏಕಾದಶಿ|ದ್ವಾದಶಿ|ತ್ರಯೋದಶಿ|ಚತುರ್ದಶಿ|ಪೌರ್ಣಮಿ|ಅಮಾವಾಸ್ಯೆ');
  add('Ravivara|Somavara|Mangalavara|Budhavara|Guruvara|Shukravara|Shanivara',
      'ಭಾನುವಾರ|ಸೋಮವಾರ|ಮಂಗಳವಾರ|ಬುಧವಾರ|ಗುರುವಾರ|ಶುಕ್ರವಾರ|ಶನಿವಾರ');
  add('Ashwini|Bharani|Krittika|Rohini|Mrigashira|Ardra|Punarvasu|Pushya|Ashlesha|Magha|Purva Phalguni|Uttara Phalguni|Hasta|Chitra|Swati|Vishakha|Anuradha|Jyeshtha|Moola|Purva Ashadha|Uttara Ashadha|Shravana|Dhanishta|Shatabhisha|Purva Bhadrapada|Uttara Bhadrapada|Revati',
      'ಅಶ್ವಿನಿ|ಭರಣಿ|ಕೃತ್ತಿಕಾ|ರೋಹಿಣಿ|ಮೃಗಶಿರ|ಆರ್ದ್ರಾ|ಪುನರ್ವಸು|ಪುಷ್ಯ|ಆಶ್ಲೇಷಾ|ಮಖಾ|ಪೂರ್ವ ಫಲ್ಗುಣಿ|ಉತ್ತರ ಫಲ್ಗುಣಿ|ಹಸ್ತ|ಚಿತ್ರಾ|ಸ್ವಾತಿ|ವಿಶಾಖಾ|ಅನುರಾಧಾ|ಜ್ಯೇಷ್ಠಾ|ಮೂಲ|ಪೂರ್ವಾಷಾಢಾ|ಉತ್ತರಾಷಾಢಾ|ಶ್ರವಣ|ಧನಿಷ್ಠಾ|ಶತಭಿಷಾ|ಪೂರ್ವಾಭಾದ್ರಾ|ಉತ್ತರಾಭಾದ್ರಾ|ರೇವತಿ');
  add('Vishkambha|Priti|Ayushman|Saubhagya|Shobhana|Atiganda|Sukarma|Dhriti|Shula|Ganda|Vriddhi|Dhruva|Vyaghata|Harshana|Vajra|Siddhi|Vyatipata|Variyana|Parigha|Shiva|Siddha|Sadhya|Shubha|Shukla|Brahma|Indra|Vaidhriti',
      'ವಿಷ್ಕಂಭ|ಪ್ರೀತಿ|ಆಯುಷ್ಮಾನ್|ಸೌಭಾಗ್ಯ|ಶೋಭನ|ಅತಿಗಂಡ|ಸುಕರ್ಮ|ಧೃತಿ|ಶೂಲ|ಗಂಡ|ವೃದ್ಧಿ|ಧ್ರುವ|ವ್ಯಾಘಾತ|ಹರ್ಷಣ|ವಜ್ರ|ಸಿದ್ಧಿ|ವ್ಯತೀಪಾತ|ವರೀಯಾನ್|ಪರಿಘ|ಶಿವ|ಸಿದ್ಧ|ಸಾಧ್ಯ|ಶುಭ|ಶುಕ್ಲ|ಬ್ರಹ್ಮ|ಇಂದ್ರ|ವೈಧೃತಿ');
  add('Bava|Balava|Kaulava|Taitila|Garaja|Vanija|Vishti|Shakuni|Chatushpada|Naga|Kimstughna|upto|until next sunrise|Full Night|AM|PM',
      'ಬವ|ಬಾಲವ|ಕೌಲವ|ತೈತಿಲ|ಗರಜ|ವಣಿಜ|ವಿಷ್ಟಿ|ಶಕುನಿ|ಚತುಷ್ಪಾದ|ನಾಗ|ಕಿಂಸ್ತುಘ್ನ|ವರೆಗೆ|ಮುಂದಿನ ಸೂರ್ಯೋದಯದವರೆಗೆ|ರಾತ್ರಿಯಿಡೀ|ಪೂರ್ವಾಹ್ನ|ಅಪರಾಹ್ನ');
  add('Graha positions at sunrise|Rashi chart|Rashi|At local sunrise|Graha details|Graha|Position|Pada|Motion|Direct|Retrograde|Sunrise|All times are local.|Lagna|Surya|Chandra|Mangala|Budha|Guru|Shukra|Shani|Rahu|Ketu',
      'ಸೂರ್ಯೋದಯದ ಗ್ರಹ ಸ್ಥಾನಗಳು|ರಾಶಿ ಚಕ್ರ|ರಾಶಿ|ಸ್ಥಳೀಯ ಸೂರ್ಯೋದಯದಲ್ಲಿ|ಗ್ರಹ ವಿವರಗಳು|ಗ್ರಹ|ಸ್ಥಾನ|ಪಾದ|ಗತಿ|ನೇರ|ವಕ್ರ|ಸೂರ್ಯೋದಯ|ಎಲ್ಲ ಸಮಯಗಳು ಸ್ಥಳೀಯವಾಗಿವೆ.|ಲಗ್ನ|ಸೂರ್ಯ|ಚಂದ್ರ|ಮಂಗಳ|ಬುಧ|ಗುರು|ಶುಕ್ರ|ಶನಿ|ರಾಹು|ಕೇತು');
  add('Your daily Panchanga|Today’s Panchanga|Change city|Find your city|City or alternate name|Browse by country|All countries|Copy today’s link for this city|Copy link for this city and date|Date|Aradhane|Observances|Festivals|Sankramana|Loading…',
      'ನಿಮ್ಮ ದಿನದ ಪಂಚಾಂಗ|ಇಂದಿನ ಪಂಚಾಂಗ|ನಗರ ಬದಲಿಸಿ|ನಿಮ್ಮ ನಗರ ಹುಡುಕಿ|ನಗರ ಅಥವಾ ಪರ್ಯಾಯ ಹೆಸರು|ದೇಶದ ಮೂಲಕ ಹುಡುಕಿ|ಎಲ್ಲ ದೇಶಗಳು|ಈ ನಗರದ ಇಂದಿನ ಲಿಂಕ್ ನಕಲಿಸಿ|ಈ ನಗರ ಮತ್ತು ದಿನಾಂಕದ ಲಿಂಕ್ ನಕಲಿಸಿ|ದಿನಾಂಕ|ಆರಾಧನೆ|ಆಚರಣೆಗಳು|ಹಬ್ಬಗಳು|ಸಂಕ್ರಮಣ|ಲೋಡ್ ಆಗುತ್ತಿದೆ…');
  add('Vedavedya Teertharu|Sri Sode Matha|Ekadashi fasting guidance and Parana times included.|Choose your city once. The next daily link remembers it in this browser.|Try Fremont, Bengaluru or Bangalore',
      'ವೇದವೇದ್ಯ ತೀರ್ಥರು|ಶ್ರೀ ಸೋದೆ ಮಠ|ಏಕಾದಶಿ ಉಪವಾಸದ ಮಾರ್ಗದರ್ಶನ ಮತ್ತು ಪಾರಣೆಯ ಸಮಯಗಳನ್ನು ನೀಡಲಾಗಿದೆ.|ಒಮ್ಮೆ ನಿಮ್ಮ ನಗರವನ್ನು ಆಯ್ಕೆಮಾಡಿ. ಈ ಬ್ರೌಸರ್ ಮುಂದಿನ ಬಾರಿ ಅದನ್ನು ನೆನಪಿಡುತ್ತದೆ.|ಫ್ರೀಮಾಂಟ್, ಬೆಂಗಳೂರು ಅಥವಾ ಬ್ಯಾಂಗಲೋರ್ ಎಂದು ಹುಡುಕಿ');
  add('Daily Panchanga|Choose a date in|All 2,237 locations|Every day of|All times are local to your selected city.|Mula|Dhanishtha|Hemant|Grishma (Summer)|Varsha (Monsoon)|Vasanta (Spring)|Sharad (Autumn)',
      'ದಿನದ ಪಂಚಾಂಗ|ದಿನಾಂಕ ಆಯ್ಕೆಮಾಡಿ|ಎಲ್ಲ 2,237 ಸ್ಥಳಗಳು|ವರ್ಷದ ಪ್ರತಿದಿನ|ಎಲ್ಲ ಸಮಯಗಳು ನೀವು ಆಯ್ಕೆಮಾಡಿದ ನಗರದ ಸ್ಥಳೀಯ ಸಮಯದಲ್ಲಿವೆ.|ಮೂಲ|ಧನಿಷ್ಠಾ|ಹೇಮಂತ|ಗ್ರೀಷ್ಮ|ವರ್ಷಾ|ವಸಂತ|ಶರದೃತು');
  add('Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec',
      'ಜನವರಿ|ಫೆಬ್ರವರಿ|ಮಾರ್ಚ್|ಏಪ್ರಿಲ್|ಮೇ|ಜೂನ್|ಜುಲೈ|ಆಗಸ್ಟ್|ಸೆಪ್ಟೆಂಬರ್|ಅಕ್ಟೋಬರ್|ನವೆಂಬರ್|ಡಿಸೆಂಬರ್');

  add('Select date|Language|Acknowledgements|Choose your city. This browser will remember it for your next visit.',
      'ದಿನಾಂಕ ಆಯ್ಕೆಮಾಡಿ|ಭಾಷೆ|ಕೃತಜ್ಞತೆಗಳು|ನಿಮ್ಮ ನಗರವನ್ನು ಆಯ್ಕೆಮಾಡಿ. ಮುಂದಿನ ಭೇಟಿಗಾಗಿ ಈ ಬ್ರೌಸರ್ ಅದನ್ನು ನೆನಪಿಡುತ್ತದೆ.');

  const tokens = [...words.keys()].sort((a, b) => b.length - a.length)
    .map(key => key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const phrases = new RegExp('\\b(?:' + tokens.join('|') + ')(?![A-Za-z])', 'g');
  const storage = 'panchanga.language';
  let language = 'en';
  try { if (localStorage.getItem(storage) === 'kn') language = 'kn'; } catch {}
  const originals = new WeakMap();
  function translate(text) {
    if (language !== 'kn') return text;
    return words.get(text) ?? text.replace(phrases, key => words.get(key));
  }
  function localize(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: text => text.parentElement.closest('script, style, #calendar-language, #city, #location, #results, #country option[value]:not([value=""]), article p')
        ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT,
    });
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const original = originals.get(node) ?? node.data;
      originals.set(node, original);
      node.data = translate(original);
    }
  }
  window.calendarLanguage = {
    get locale() { return language === 'kn' ? 'kn-IN' : 'en-US'; },
    translate,
    localize,
    init(refresh) {
      const select = document.getElementById('calendar-language');
      const search = document.getElementById('search');
      const apply = () => {
        document.documentElement.lang = language;
        search.placeholder = translate('Try Fremont, Bengaluru or Bangalore');
        localize(document.querySelector('main'));
      };
      select.value = language;
      select.addEventListener('change', () => {
        language = select.value;
        try { localStorage.setItem(storage, language); } catch {}
        apply();
        refresh();
      });
      apply();
    },
  };
})();
