/* ===== KRISHNA — બધી setting અહીં બદલો / change everything here ===== */
window.CONFIG = {
  name: 'Krishna Chinese Bhajipav & Punjabi',
  phone: '+919408999961',          // from client's logo + their Google listing
  phoneText: '94089 99961',
  whatsapp: '919408999961',        // same number is the WhatsApp link on bestfoodservice.in
  address: '1, Harsiddhi Complex, Vastral, Ahmedabad',   // shown text (3 languages) is in js/i18n.js
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=KRISHNA+CHAINESE+BHAJIPAV+AND+PANJABI+Vastral+Ahmedabad',
  shopLat: 23.0010258, shopLng: 72.655222,
  openHour: 11, closeHour: 23,     // CONFIRM: Google says 11-11, Zomato says 10-11
  zomatoUrl: 'https://www.zomato.com/ahmedabad/krishna-chinese-bhajipav-punjabi-vastral/order',
  instagram: 'https://www.instagram.com/krishna_chinese_vastral/',

  free: {                          // told by client (28 Dec 2026)
    soupPerOrder: 1,               // Manchow soup bowls free with every order
    minOrder: 0,                   // CONFIRM: smallest order (Rs) that gets the free soup; 0 = every order
    chaasOn: ['Full']              // one glass of chaas for each plate of this size. confirmed by client: Full only, never Half or Single
  },

  delivery: {
    freeKm: 3,                     // told by client: free up to 3 km
    perExtraKm: 10,                // PLACEHOLDER: Rs 10 for each km (or part of a km) after freeKm
    maxKm: 10,                     // PLACEHOLDER: beyond this the site asks the customer to call
    roadFactor: 1.3                // "use my location" gives straight-line km; multiplied by this for road km
  }
};
