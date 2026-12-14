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

  add('Arka (Saura Maasa)|Amanta Maasa|Vrishabha|Karka|Margashirsha|Phalguna|Vasanta (Spring)|Grishma (Summer)|Varsha (Monsoon)|Sharad (Autumn)|Hemant (Prewinter)|Shishira (Winter)',
      'ಅರ್ಕ (ಸೌರಮಾನ ಮಾಸ)|ಅಮಾಂತ ಚಾಂದ್ರಮಾಸ|ವೃಷಭ|ಕರ್ಕಟಕ|ಮಾರ್ಗಶೀರ್ಷ|ಫಾಲ್ಗುನ|ವಸಂತ ಋತು|ಗ್ರೀಷ್ಮ ಋತು|ವರ್ಷಾ ಋತು|ಶರದ್ ಋತು|ಹೇಮಂತ ಋತು|ಶಿಶಿರ ಋತು');
  add('Ravivara|Somavara|Mangalavara|Budhavara|Guruvara|Shukravara|Shanivara|Pratipada|Prathama|Ashtami|Purnima|Amavasya',
      'ಭಾನುವಾಸರ|ಸೋಮವಾಸರ|ಮಂಗಳವಾಸರ|ಬುಧವಾಸರ|ಗುರುವಾಸರ|ಶುಕ್ರವಾಸರ|ಶನಿವಾಸರ|ಪ್ರಥಮಾ|ಪ್ರಥಮಾ|ಅಷ್ಟಮೀ|ಪೌರ್ಣಿಮಾ|ಅಮಾವಾಸ್ಯಾ');
  add('Ashwini|Bharani|Rohini|Mrigashira|Pushya|Magha|Purva Phalguni|Uttara Phalguni|Hasta|Swati|Moola|Mula|Shatabhisha|Purva Bhadrapada|Uttara Bhadrapada|Revati',
      'ಅಶ್ವಿನೀ|ಭರಣೀ|ರೋಹಿಣೀ|ಮೃಗಶಿರಾ|ಪುಷ್ಯ|ಮಘಾ|ಪೂರ್ವಫಲ್ಗುನೀ (ಹುಬ್ಬೆ)|ಉತ್ತರಾಫಲ್ಗುನೀ (ಉತ್ತರೆ)|ಹಸ್ತಾ|ಸ್ವಾತೀ|ಮೂಲಾ|ಮೂಲಾ|ಶತಭಿಷಾ|ಪೂರ್ವಾಭಾದ್ರಾ|ಉತ್ತರಾಭಾದ್ರಾ|ರೇವತೀ');
  add('Ayushman|Variyana|Indra|Kaulava|Taitila|Garaja|Vishti|Chatushpada|Naga|Kimstughna|Shukla Paksha|Krishna Paksha|until next sunrise',
      'ಆಯುಷ್ಮಾನ್|ವರೀಯಾನ್|ಇಂದ್ರ|ಕೌಲವ|ತೈತಿಲ|ಗರ|ಭದ್ರ|ಚತುಷ್ಪಾತ್|ನಾಗವಾನ್|ಕಿಂಸ್ತುಘ್ನ|ಶುಕ್ಲ ಪಕ್ಷ|ಕೃಷ್ಣ ಪಕ್ಷ|ಮುಂದಿನ ಸೂರ್ಯೋದಯದವರೆಗೆ');
  add('Chaandramaana Ugadi|Sauramaana Ugadi|Ugadi|Rama Navami|Hanuman Jayanti|Parashurama Jayanti|Akshaya Tritiya|Ganga Saptami|Ganga Utpatthi|Buddha Purnima|Kurma Jayanti|Narada Jayanti|Shani Jayanti|Bhagirathi Jayanthi|Guru Purnima|Narasimha Jayanti|Nag Panchami|Kalki Jayanti|Vara Mahalakshmi Vrat|Hayagriva Jayanti|Varaha Jayanti',
      'ಚಾಂದ್ರಮಾನ ಯುಗಾದಿ|ಸೌರಮಾನ ಯುಗಾದಿ|ಯುಗಾದಿ|ಶ್ರೀರಾಮನವಮಿ|ಹನುಮ ಜಯಂತಿ|ಪರಶುರಾಮ ಜಯಂತಿ|ಅಕ್ಷಯ ತೃತೀಯಾ|ಗಂಗಾ ಸಪ್ತಮೀ|ಗಂಗೋತ್ಪತ್ತಿ|ಬುದ್ಧ ಪೂರ್ಣಿಮೆ|ಕೂರ್ಮ ಜಯಂತಿ|ನಾರದ ಜಯಂತಿ|ಶನಿ ಜಯಂತಿ|ಭಾಗೀರಥಿ ಜಯಂತಿ|ಗುರು ಪೂರ್ಣಿಮೆ|ನರಸಿಂಹ ಜಯಂತಿ|ನಾಗರ ಪಂಚಮಿ|ಕಲ್ಕಿ ಜಯಂತಿ|ವರಮಹಾಲಕ್ಷ್ಮೀ ವ್ರತ|ಹಯಗ್ರೀವ ಜಯಂತಿ|ವರಾಹ ಜಯಂತಿ');
  add('Ganesh Chaturthi|Gauri Tritiya|Saama Upakarma|Rig Upakarma|Yajur Upakarma|Rishi Panchami|Anant Chaturdashi|Vamana Jayanti|Navratri Begins|Saraswati Avahana|Saraswati Puja|Durga Ashtami|Maha Navami|Vijayadashami|Pitru Paksha Begins|Mahalaya Amavasya|Madhwa Jayanthi|Naraka Chaturdashi|Yama Tarpana|Lakshmi Puje|Deepavali|Bali Padyami|Govu Puje',
      'ಗಣೇಶ ಚತುರ್ಥಿ|ಗೌರಿ ತೃತೀಯಾ|ಸಾಮವೇದ ಉಪಾಕರ್ಮ|ಋಗ್ವೇದ ಉಪಾಕರ್ಮ|ಯಜುರ್ವೇದ ಉಪಾಕರ್ಮ|ಋಷಿ ಪಂಚಮಿ|ಅನಂತ ಚತುರ್ದಶಿ|ವಾಮನ ಜಯಂತಿ|ನವರಾತ್ರಿ ಆರಂಭ|ಸರಸ್ವತೀ ಆವಾಹನೆ|ಸರಸ್ವತೀ ಪೂಜೆ|ದುರ್ಗಾಷ್ಟಮಿ|ಮಹಾನವಮಿ|ವಿಜಯದಶಮಿ|ಪಿತೃಪಕ್ಷ ಆರಂಭ|ಮಹಾಲಯ ಅಮಾವಾಸ್ಯೆ|ಮಧ್ವ ಜಯಂತಿ|ನರಕ ಚತುರ್ದಶಿ|ಯಮತರ್ಪಣ|ಲಕ್ಷ್ಮೀ ಪೂಜೆ|ದೀಪಾವಳಿ|ಬಲಿ ಪಾಡ್ಯಮಿ|ಗೋಪೂಜೆ');
  add('Dattatreya Jayanthi|Vasantha Panchami|Ratha Saptami|Bhishma Ashtami|Maha Shivaratri|Dhana Trayodashi|Yama Deepa|Yama Dwitiya|Skanda Shasthi|Vaikunta Chaturdashi|Dhanwantari Jayanthi|Madhwa Navami|Holika Dahan|Bhimana Amavasya|Krishna Janmashtami|Gita Jayanthi|Tulasi Pooje|Ellu Amavasya|Samudra Snaana|Surya Grahana|Chandra Grahana|Penumbral|Sankramana',
      'ದತ್ತಾತ್ರೇಯ ಜಯಂತಿ|ವಸಂತ ಪಂಚಮಿ|ರಥಸಪ್ತಮಿ|ಭೀಷ್ಮಾಷ್ಟಮಿ|ಮಹಾಶಿವರಾತ್ರಿ|ಧನ ತ್ರಯೋದಶಿ|ಯಮದೀಪ|ಯಮ ದ್ವಿತೀಯಾ|ಸ್ಕಂದ ಷಷ್ಠಿ|ವೈಕುಂಠ ಚತುರ್ದಶಿ|ಧನ್ವಂತರಿ ಜಯಂತಿ|ಮಧ್ವ ನವಮಿ|ಹೋಲಿಕಾ ದಹನ|ಭೀಮನ ಅಮಾವಾಸ್ಯೆ|ಶ್ರೀಕೃಷ್ಣ ಜನ್ಮಾಷ್ಟಮಿ|ಗೀತಾ ಜಯಂತಿ|ತುಳಸಿ ಪೂಜೆ|ಎಳ್ಳು ಅಮಾವಾಸ್ಯೆ|ಸಮುದ್ರ ಸ್ನಾನ|ಸೂರ್ಯಗ್ರಹಣ|ಚಂದ್ರಗ್ರಹಣ|ಉಪಛಾಯಾ ಗ್ರಹಣ|ಸಂಕ್ರಮಣ');
  add('Saphala|Putrada|Shattila|Jaya|Vijaya|Amalaki|Papamochani|Kamada|Varuthini|Mohini|Apara|Padmini|Parama|Nirjala|Yogini|Devshayani|Kamika|Aja|Parsva|Indira|Papankusha|Rama Ekadashi|Devutthana|Utpanna|Mokshada|Shravanopavaasa|Parana today|Parana|Upavaasa',
      'ಸಫಲಾ|ಪುತ್ರದಾ|ಷಟ್ತಿಲಾ|ಜಯಾ|ವಿಜಯಾ|ಆಮಲಕೀ|ಪಾಪಮೋಚನೀ|ಕಾಮದಾ|ವರೂಥಿನೀ|ಮೋಹಿನೀ|ಅಪರಾ|ಪದ್ಮಿನೀ|ಪರಮಾ|ನಿರ್ಜಲಾ|ಯೋಗಿನೀ|ದೇವಶಯನೀ|ಕಾಮಿಕಾ|ಅಜಾ|ಪಾರ್ಶ್ವ|ಇಂದಿರಾ|ಪಾಪಾಂಕುಶಾ|ರಮಾ ಏಕಾದಶಿ|ದೇವೋತ್ಥಾನ|ಉತ್ಪನ್ನಾ|ಮೋಕ್ಷದಾ|ಶ್ರವಣೋಪವಾಸ|ಇಂದಿನ ಪಾರಣೆ|ಪಾರಣೆ|ಉಪವಾಸ');
  add('Taptha Mudra Dharana|Dadhi Vrata Begins|Payo Vrata begins|Dwidala Vrata|Chaaturmasya Vrata Ends|Chaaturmasya Vrata Begins|Shakha Vrata|Nishita Puja|Maha Punya Kala|Punya Kala|ingress|Guligai Kaala|Hari Sarvotthama Vaayu Jeevotthama',
      'ತಪ್ತಮುದ್ರಾ ಧಾರಣೆ|ದಧಿವ್ರತ ಆರಂಭ|ಪಯೋವ್ರತ ಆರಂಭ|ದ್ವಿದಳ ವ್ರತ|ಚಾತುರ್ಮಾಸ್ಯ ವ್ರತ ಸಮಾಪ್ತಿ|ಚಾತುರ್ಮಾಸ್ಯ ವ್ರತ ಆರಂಭ|ಶಾಕವ್ರತ|ನಿಶೀಥ ಪೂಜೆ|ಮಹಾಪುಣ್ಯಕಾಲ|ಪುಣ್ಯಕಾಲ|ರಾಶಿ ಪ್ರವೇಶ|ಗುಳಿಕ ಕಾಲ|ಹರಿ ಸರ್ವೋತ್ತಮ ವಾಯು ಜೀವೋತ್ತಮ');
  add("Observe Upavaasa today.|Perform Parana today.|Observe Upavaasa today. Ekadashi is valid at today's sunrise; the previous day was Dashami Viddha.|Observe Upavaasa on Dwadashi today because Ekadashi tithi was skipped (Tithi Kshaya).|Observe Upavaasa today on Dwadashi. The Ekadashi sunrise was Dashami Viddha.|Observe Upavaasa today and tomorrow. Ekadashi extends across two days.|Observe Upavaasa today and tomorrow. Dwadashi extends across two days, so this observance includes fasting on Ekadashi and the first Dwadashi day.|Observe Upavaasa today and tomorrow for the Shravanopavaasa observance.",
      'ಇಂದು ಉಪವಾಸ ಮಾಡಿ.|ಇಂದು ಪಾರಣೆ ಮಾಡಿ.|ಇಂದು ಉಪವಾಸ ಮಾಡಿ. ಇಂದಿನ ಸೂರ್ಯೋದಯದಲ್ಲಿ ಶುದ್ಧ ಏಕಾದಶಿ ಇದೆ. ನಿನ್ನೆ ದಶಮೀವಿದ್ಧವಾಗಿತ್ತು.|ಏಕಾದಶಿ ತಿಥಿ ಕ್ಷಯವಾದುದರಿಂದ ಇಂದು ದ್ವಾದಶಿಯಂದು ಉಪವಾಸ ಮಾಡಿ.|ಏಕಾದಶಿಯ ಸೂರ್ಯೋದಯ ದಶಮೀವಿದ್ಧವಾಗಿದ್ದುದರಿಂದ ಇಂದು ದ್ವಾದಶಿಯಂದು ಉಪವಾಸ ಮಾಡಿ.|ಏಕಾದಶಿ ಎರಡು ದಿನ ವ್ಯಾಪಿಸಿರುವುದರಿಂದ ಇಂದು ಮತ್ತು ನಾಳೆ ಉಪವಾಸ ಮಾಡಿ.|ದ್ವಾದಶಿ ಎರಡು ದಿನ ವ್ಯಾಪಿಸಿರುವುದರಿಂದ ಇಂದು ಏಕಾದಶಿಯಂದು ಮತ್ತು ನಾಳೆ ಮೊದಲ ದ್ವಾದಶಿಯಂದು ಉಪವಾಸ ಮಾಡಿ.|ಶ್ರವಣೋಪವಾಸಕ್ಕಾಗಿ ಇಂದು ಮತ್ತು ನಾಳೆ ಉಪವಾಸ ಮಾಡಿ.');
  add('Continue Upavaasa today. This is the second day of the two-day observance.|This is the Shravanopavaasa observance.|A valid Ekadashi sunrise is followed by Dwadashi at two consecutive sunrises.|Ekadashi is valid at two consecutive sunrises.|Observe Upavaasa today on Dwadashi.|Ekadashi did not occur at sunrise.|Note: Bhishma Panchaka Vrata starts today and runs through Kartika Purnima',
      'ಇಂದು ಉಪವಾಸ ಮುಂದುವರಿಸಿ. ಇದು ಎರಡು ದಿನಗಳ ವ್ರತದ ಎರಡನೇ ದಿನ.|ಇದು ಶ್ರವಣೋಪವಾಸದ ಆಚರಣೆ.|ಶುದ್ಧ ಏಕಾದಶಿಯ ನಂತರ ಸತತ ಎರಡು ಸೂರ್ಯೋದಯಗಳಲ್ಲಿ ದ್ವಾದಶಿ ಇದೆ.|ಸತತ ಎರಡು ಸೂರ್ಯೋದಯಗಳಲ್ಲಿ ಶುದ್ಧ ಏಕಾದಶಿ ಇದೆ.|ಇಂದು ದ್ವಾದಶಿಯಂದು ಉಪವಾಸ ಮಾಡಿ.|ಸೂರ್ಯೋದಯದಲ್ಲಿ ಏಕಾದಶಿ ತಿಥಿ ಇರಲಿಲ್ಲ.|ಸೂಚನೆ: ಭೀಷ್ಮ ಪಂಚಕ ವ್ರತ ಇಂದಿನಿಂದ ಕಾರ್ತಿಕ ಪೌರ್ಣಿಮೆಯವರೆಗೆ ನಡೆಯುತ್ತದೆ.');
  add('Observe Upavaasa today and continue tomorrow.|Vrishchika|Shishir|Shishir (Winter)|Sankranthi|No Ekadashi observance today.|Aradhane could not be loaded for this date.',
      'ಇಂದು ಮತ್ತು ನಾಳೆ ಉಪವಾಸ ಮಾಡಿ.|ವೃಶ್ಚಿಕ|ಶಿಶಿರ|ಶಿಶಿರ ಋತು|ಸಂಕ್ರಾಂತಿ|ಇಂದು ಏಕಾದಶಿ ಆಚರಣೆ ಇಲ್ಲ.|ಈ ದಿನದ ಆರಾಧನೆಗಳ ವಿವರ ಲಭ್ಯವಿಲ್ಲ.');
  add('Observe Upavaasa today. Perform Nishita Puja tonight and break the fast after the regular morning Puja.|Parana after|Hari Vasara',
      'ಇಂದು ಉಪವಾಸ ಮಾಡಿ. ರಾತ್ರಿ ನಿಶೀಥ ಪೂಜೆ ಮಾಡಿ. ನಾಳೆ ಬೆಳಗಿನ ನಿತ್ಯಪೂಜೆಯ ನಂತರ ಪಾರಣೆ ಮಾಡಿ.|ಪಾರಣೆಯ ಆರಂಭ|ಹರಿವಾಸರ');
  add('Global Panchanga', 'ಗ್ಲೋಬಲ್ ಪಂಚಾಂಗ');
  add('Sutaka begins|Sutaka ends|Grahana begins|Grahana ends|Grahana and Sutaka end',
      'ಸೂತಕ ಆರಂಭ|ಸೂತಕ ಅಂತ್ಯ|ಗ್ರಹಣ ಆರಂಭ|ಗ್ರಹಣ ಅಂತ್ಯ|ಗ್ರಹಣ ಮತ್ತು ಸೂತಕದ ಅಂತ್ಯ');
  add('Not visible in your city. Sutaka is not applicable.|Penumbral lunar eclipse. Sutaka is not applicable.',
      'ಈ ಗ್ರಹಣ ನಿಮ್ಮ ನಗರದಲ್ಲಿ ಗೋಚರಿಸುವುದಿಲ್ಲ. ಸೂತಕ ಅನ್ವಯಿಸುವುದಿಲ್ಲ.|ಇದು ಉಪಛಾಯಾ ಚಂದ್ರಗ್ರಹಣ. ಸೂತಕ ಅನ್ವಯಿಸುವುದಿಲ್ಲ.');
  add('The usual Upakarma date is affected by a locally visible Chandra Grahana. Observe Yajur Upakarma today. You may also observe it on Bhadrapada Purnima.',
      'ನಿಮ್ಮ ನಗರದಲ್ಲಿ ಗೋಚರಿಸುವ ಚಂದ್ರಗ್ರಹಣದ ಕಾರಣದಿಂದ ಉಪಾಕರ್ಮದ ದಿನಾಂಕ ಬದಲಾಗಿದೆ. ಇಂದು ಯಜುರ್ವೇದ ಉಪಾಕರ್ಮ ಮಾಡಿ. ಭಾದ್ರಪದ ಪೌರ್ಣಿಮೆಯಂದೂ ಮಾಡಬಹುದು.');
  add('The usual Upakarma date is affected by Sankramana. Observe Yajur Upakarma today. You may also observe it on Bhadrapada Purnima.|The usual Upakarma date is affected by Sankramana. Observe Rig Upakarma today.',
      'ಸಂಕ್ರಮಣದ ಕಾರಣದಿಂದ ಉಪಾಕರ್ಮದ ದಿನಾಂಕ ಬದಲಾಗಿದೆ. ಇಂದು ಯಜುರ್ವೇದ ಉಪಾಕರ್ಮ ಮಾಡಿ. ಭಾದ್ರಪದ ಪೌರ್ಣಿಮೆಯಂದೂ ಮಾಡಬಹುದು.|ಸಂಕ್ರಮಣದ ಕಾರಣದಿಂದ ಉಪಾಕರ್ಮದ ದಿನಾಂಕ ಬದಲಾಗಿದೆ. ಇಂದು ಋಗ್ವೇದ ಉಪಾಕರ್ಮ ಮಾಡಿ.');
  add('If you already observed Yajur Upakarma on Shravana Shukla Panchami, you need not repeat it today.',
      'ಶ್ರಾವಣ ಶುಕ್ಲ ಪಂಚಮಿಯಂದು ಯಜುರ್ವೇದ ಉಪಾಕರ್ಮ ಮಾಡಿದ್ದರೆ, ಇಂದು ಮತ್ತೆ ಮಾಡುವ ಅಗತ್ಯವಿಲ್ಲ.');

  const months = new Map([
    ['Jyeshtha', 'ಜ್ಯೇಷ್ಠ'], ['Shravana', 'ಶ್ರಾವಣ'], ['Magha', 'ಮಾಘ'],
    ['Adhika', 'ಅಧಿಕ'], ['Nija', 'ನಿಜ'],
  ]);
  const stars = new Map([
    ['Jyeshtha', 'ಜ್ಯೇಷ್ಠಾ'], ['Shravana', 'ಶ್ರವಣಾ'], ['Magha', 'ಮಘಾ'],
  ]);
  const clock = String.raw`(\d{1,2}:\d{2}(?::\d{2})?)\s*([AP]M)(?:,\s*([A-Z][a-z]{2})\s+(\d{1,2}))?`;
  function clockText(time, period, month, day) {
    return (month ? `${words.get(month) ?? month} ${Number(day)}, ` : '') +
      `${period === 'AM' ? 'ಪೂರ್ವಾಹ್ನ' : 'ಅಪರಾಹ್ನ'} ${time.replace(/^0/, '')}`;
  }
  function dateText(day, month, year) {
    return `${words.get(month)} ${Number(day)}, ${year.length === 2 ? '20' + year : year}`;
  }
  function timePhrases(text) {
    text = text.replace(/\bupto Full Night\b/gi, 'ರಾತ್ರಿಯಿಡೀ');
    text = text.replace(new RegExp(clock + String.raw`\s+(?:to|–)\s+(?:(\d{1,2})-([A-Z][a-z]{2})-(\d{2,4}),\s+)?` + clock, 'g'),
      (_, a, ap, am, ad, day, month, year, b, bp, bm, bd) => {
        const endDate = day ? `${dateText(day, month, year)}, ` : '';
        return `${clockText(a, ap, am, ad)}ರಿಂದ ${endDate}${clockText(b, bp, bm, bd)}ರವರೆಗೆ`;
      });
    text = text.replace(new RegExp(String.raw`\b(?:upto|until)\s+` + clock, 'gi'),
      (_, time, period, month, day) => `${clockText(time, period.toUpperCase(), month, day)}ರವರೆಗೆ`);
    return text.replace(new RegExp(clock, 'g'),
      (_, time, period, month, day) => clockText(time, period, month, day));
  }
  const tokens = [...words.keys()].sort((a, b) => b.length - a.length)
    .map(key => key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const phrases = new RegExp('\\b(?:' + tokens.join('|') + ')(?![A-Za-z])', 'g');
  const storage = 'panchanga.language';
  let language = 'en';
  try { if (localStorage.getItem(storage) === 'kn') language = 'kn'; } catch {}
  const originals = new WeakMap();
  function translateObservance(text) {
    const sankramana = /^Observe (.+ Sankramana) today\. Refer to the Punya Kala and Maha Punya Kala timings below for spiritual activities\.$/.exec(text);
    return words.get(text) ?? (sankramana
      ? `ಇಂದು ${translate(sankramana[1])} ಆಚರಿಸಿ. ಧಾರ್ಮಿಕ ಆಚರಣೆಗಳಿಗಾಗಿ ಕೆಳಗೆ ನೀಡಿರುವ ಪುಣ್ಯಕಾಲ ಮತ್ತು ಮಹಾಪುಣ್ಯಕಾಲದ ಸಮಯಗಳನ್ನು ನೋಡಿ.`
      : text);
  }
  function translate(text, field) {
    if (language !== 'kn') return text;
    const skipFast = /^Do not observe Upavaasa today\. Today is Dashami Viddha\. Observe Upavaasa on (\d{1,2})-([A-Z][a-z]{2})-(\d{2,4})( on Dwadashi)?\.$/.exec(text);
    if (skipFast) {
      return `ಇಂದು ದಶಮೀವಿದ್ಧವಾದುದರಿಂದ ಉಪವಾಸ ಮಾಡಬೇಡಿ. ${dateText(...skipFast.slice(1, 4))}ರಂದು${skipFast[4] ? ' ದ್ವಾದಶಿಯ ಉಪವಾಸ ಮಾಡಿ.' : ' ಉಪವಾಸ ಮಾಡಿ.'}`;
    }
    const contextual = field === 'Amanta Maasa' ? months : field === 'Nakshatra' ? stars : null;
    return words.get(text) && !contextual ? words.get(text) :
      timePhrases(text)
        .replace(/\b(\d{1,2})-([A-Z][a-z]{2})-(\d{2,4})\b/g, (_, ...args) => dateText(...args.slice(0, 3)))
        .replace(/(\d{2,4}) and (?=[A-Z][a-z]+|[\u0c80-\u0cff])/g, '$1 ಮತ್ತು ')
        .replace(phrases, key => contextual?.get(key) ?? words.get(key));
  }
  function localize(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: text => text.parentElement.closest('script, style, #calendar-language, #city, #location, #results, #country option[value]:not([value=""])')
        ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT,
    });
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const original = originals.get(node) ?? node.data;
      originals.set(node, original);
      const parent = node.parentElement;
      const aradhane = language === 'kn' && parent.closest('.aradhane-events');
      if (aradhane) {
        const name = /^\s*\((.+)\)$/.exec(original);
        const dictionary = window.kannadaAradhane;
        node.data = dictionary?.[original] ?? (name && dictionary?.[name[1]] ?
          ` (${dictionary[name[1]]})` : translate(original));
      } else if (parent.matches('article:not(.ekadashi-event) p:not(.event-details)')) {
        node.data = language === 'kn' ? translateObservance(original) : original;
      } else {
        node.data = translate(original, parent.dataset.calendarField);
      }
    }
  }
  window.calendarLanguage = {
    get locale() { return language === 'kn' ? 'kn-IN' : 'en-US'; },
    translate,
    translateObservance(text) {
      return language === 'kn' ? translateObservance(text) : text;
    },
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
