/* ===== KRISHNA — બધી setting અહીં બદલો / change everything here ===== */
window.CONFIG = {
  name: 'Krishna Chinese Bhajipav & Punjabi',
  phone: '+919408999961',          // from client's logo + their Google listing
  phoneText: '94089 99961',
  whatsapp: '919408999961',        // same number is the WhatsApp link on bestfoodservice.in
  address: '1, Harsiddhi Complex, Vastral, Ahmedabad',   // shown text (3 languages) is in js/i18n.js
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=KRISHNA+CHAINESE+BHAJIPAV+AND+PANJABI+Vastral+Ahmedabad',
  openHour: 11, closeHour: 23,     // CONFIRM: Google says 11-11, Zomato says 10-11
  zomatoUrl: 'https://www.zomato.com/ahmedabad/krishna-chinese-bhajipav-punjabi-vastral/order',
  instagram: 'https://www.instagram.com/krishna_chinese_vastral/',
  facebook: 'https://www.facebook.com/krishna.chinese.vastral',
  swiggyUrl: 'https://www.swiggy.com/city/ahmedabad/krishna-chinese-bhajipav-and-punjabi-bapunagar-rest1504399',
  ownlySite: 'https://ownly.food/',        // Home delivery card button: Ownly's own website, until the shop's link is known
  ownlyUrl: 'https://play.google.com/store/apps/details?id=com.ownly.customer',        // Ownly has no web page per restaurant: this opens the app
  ownlyIos: 'https://apps.apple.com/in/app/ownly-food-delivery-app/id6747476494',

  free: {                          // told by client (28 Dec 2026)
    soupPerOrder: 1,               // Chinese soup free with every order
    minOrder: 0,                   // CONFIRM: smallest order (Rs) that gets the free soup; 0 = every order
    chaasSizes: ['Oil','Butter','Single','Half','Full',''],   // one chaas with every plate (30 Dec 2026). For Full plates only: ['Full']
    chaasSkip: ['chatni','roti','dal','bp-pav','sp-special','sp-hotsour','sp-manchow','sp-manchurian','sp-jain']   // not a plate: no free chaas
  },

  menuCount: '100+',               // told by client side (30 Dec 2026); js/menu lists 83 by name
  videoId: '1niP5ZPdz-njkAy74z0-Vp3JpuhFEdCRx',   // company profile video on Google Drive (link sharing on)

  cateringCount: '500+'            // told by client side (30 Dec 2026); js/catermenu.js lists 384 by name
};
