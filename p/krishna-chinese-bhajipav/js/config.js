/* ===== KRISHNA — બધી setting અહીં બદલો / change everything here ===== */
window.CONFIG = {
  sheet: {                         // every order and enquiry is recorded through this Google Form in the owner's Google Sheet
    url: 'https://docs.google.com/forms/d/e/1FAIpQLSdT2Jjs1i2wFyJ81sqSJ6A_qwbvkRyhYiNt9CIqeBnjkmQKIg/formResponse',
    f: {type:1353842868,id:1841489354,name:1646803490,mobile:602364909,address:1656562359,email:1914415629,how:1565715787,when:1847995910,items:866446209,total:1237019025,note:1793350345,source:394248016,page:1947049020,lang:2119761516}
  },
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
    chaasSkip: ['chatni','roti','dal','bp-pav','sp-special','sp-hotsour','sp-manchow','sp-manchurian','sp-jain',
      'of-khalibhaji','of-pulav','of-paneer','pv-special','thali','addon']   // not a plate, or (thali) chaas is already in it: no free chaas
  },

  menuCount: '100+',               // told by client side (30 Dec 2026); js/menu lists 123 by name
  videoId: '1niP5ZPdz-njkAy74z0-Vp3JpuhFEdCRx',   // same video on Google Drive, used only by the 'open it here' link
  videoSrc: 'https://krishnachinesebhajipavpunjabi.com/video/journey-1.mp4',   // the player's own file: new video = new file name (journey-2.mp4), then upload it

  cateringCount: '500+'            // told by client side (30 Dec 2026); js/catermenu.js lists 384 by name
};
