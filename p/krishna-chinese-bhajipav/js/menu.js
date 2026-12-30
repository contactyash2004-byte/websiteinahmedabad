/* Menu copied from the client's menu-card photos (28 Dec 2026); prices, names and sizes updated from the client's price sheet (30 Dec 2026).
   Punjabi sections and offers: sheet tab "Punjabi Menu" (30 Dec 2026). Its Jeera Rice and Dal Fry are the ones already in biryani and dal.
   item: [id, ગુજરાતી, English, prices, flags]   photo = img/menu/<id>.webp
   Items struck out by the client are not here: Tomato Soup, Sweet Corn Tomato Soup,
   Veg Lollipop, Veg Crispy, Hara Bhara Kabab, all Salads, and the Combo Offer page. */
window.MENU = [
 {id:'bhajipav', gu:'ભાજીપાઉં', en:'Bhajipav', v:['Oil','Butter'], pic:'bp-regular', k:'pav bhaji pau bhaji pavbhaji', items:[
  ['bp-special','ક્રિષ્ના સ્પે. ભાજીપાઉં','Krishna Sp. Bhajipav',[180,200],'s'],
  ['bp-regular','ભાજીપાઉં','Bhajipav',[100,120]],
  ['bp-swaminarayan','સ્વામિનારાયણ ભાજીપાઉં','Swaminarayan Bhajipav',[120,140]],
  ['bp-tadka','બોમ્બે તડકા ભાજીપાઉં','Bombay Tadka Bhajipav',[120,140]],
  ['bp-cheese','સ્પે. ચીઝ ભાજીપાઉં','Sp. Cheese Bhajipav',[160,180]],
  ['bp-boil','બોઈલ ભાજીપાઉં','Boil Bhajipav',[140,160]],
  ['bp-pav','એક્સ્ટ્રા પાઉં','Extra Pav',[20,30]]]},
 {id:'pulav', gu:'પુલાવ', en:'Pulav', v:['Oil','Butter'], pic:'pl-special', k:'pulao tava tawa', items:[
  ['pl-special','ક્રિષ્ના સ્પે. તવા પુલાવ','Krishna Sp. Tava Pulav',[180,200],'s'],
  ['pl-veg','વેજ. તવા પુલાવ','Veg. Tava Pulav',[120,140]],
  ['pl-tadka','બોમ્બે તડકા પુલાવ','Bombay Tadka Pulav',[140,160]],
  ['pl-peas','ગ્રીન પીસ પુલાવ','Green Peas Pulav',[120,140]],
  ['pl-paneer','પનીર પુલાવ','Paneer Pulav',[160,180]],
  ['pl-cheese','ચીઝ પુલાવ','Cheese Pulav',[180,200]]]},
 {id:'masalapav', gu:'મસાલા પાઉં', en:'Masala Pav', v:['Oil','Butter',''], pic:'mp-cheese', k:'pau', items:[
  ['mp-special','ક્રિષ્ના સ્પે. મસાલા પાઉં','Krishna Sp. Masala Pav',[null,null,200],'s'],
  ['mp-regular','મસાલા પાઉં','Masala Pav',[100,120]],
  ['mp-bombay','બોમ્બે મસાલા પાઉં','Bombay Masala Pav',[120,140]],
  ['mp-lasaniya','સ્પે. લસણીયા પાઉં','Sp. Lasaniya Pav',[120,140]],
  ['mp-cheese','ચીઝ મસાલા પાઉં','Cheese Masala Pav',[160,180]]]},
 {id:'chatni', gu:'સ્પે. ચટણી', en:'Special Chatni', v:[''], pic:'ch-lasan', k:'chutney garlic', items:[
  ['ch-lasan','ક્રિષ્ના સ્પે. લસણ ચટણી','Krishna Sp. Lasan Chatni',[120],'s'],
  ['ch-tomato','ક્રિષ્ના સ્પે. ટોમેટો ચટણી','Krishna Sp. Tomato Chatni',[120],'s']]},
 {id:'special', gu:'ક્રિષ્ના સ્પે. ડિશ', en:'Krishna Sp. Dish', v:[''], pic:'sd-chinese', k:'chinese', items:[
  ['sd-chinese','ક્રિષ્ના સ્પે. ચાઈનીઝ ડિશ','Krishna Sp. Chinese Dish',[200],'s'],
  ['sd-jam','સ્પે. વેજ. ટ્રાફિક જામ','Sp. Veg. Traffic Jam',[250]],
  ['sd-signal','સ્પે. વેજ. ટ્રાફિક સિગ્નલ','Sp. Veg. Traffic Signal',[280]]]},
 {id:'offer', gu:'કિલો અને કોમ્બો ઓફર', en:'Kilo & Combo Offers', v:['1 kg',''], pic:'of-combo', k:'combo kg kilo offer bhaji pav pulao chinese', items:[
  ['of-khalibhaji','ખાલી ભાજી + 2 જમ્બો પાઉં પેકેટ ફ્રી','Plain Bhaji + 2 Jumbo Pav packets free',[280,null]],
  ['of-pulav','પુલાવ','Pulav',[250,null]],
  ['of-combo','ચાઈનીઝ કોમ્બો','Chinese Combo',[null,250]]]},
 {id:'noodles', gu:'નૂડલ્સ', en:'Noodles', v:['Single','Full'], pic:'nd-schezwan', k:'chinese chowmein', items:[
  ['nd-special','ક્રિષ્ના સ્પે. નૂડલ્સ','Krishna Sp. Noodles',[100,200],'s'],
  ['nd-hakka','હક્કા નૂડલ્સ','Hakka Noodles',[80,140]],
  ['nd-schezwan','સેઝવાન નૂડલ્સ','Schezwan Noodles',[80,140]],
  ['nd-bombay','બોમ્બે નૂડલ્સ','Bombay Noodles',[80,140]],
  ['nd-paneer','પનીર ફ્રાઈડ નૂડલ્સ','Paneer Fried Noodles',[100,200]],
  ['nd-manchurian','મન્ચુરિયન નૂડલ્સ','Manchurian Noodles',[80,140]],
  ['nd-smanchurian','સેઝવાન મન્ચુરિયન નૂડલ્સ','Schezwan Manchurian Noodles',[90,150]],
  ['nd-bmanchurian','બોમ્બે મન્ચુરિયન નૂડલ્સ','Bombay Manchurian Noodles',[100,200]],
  ['nd-gravy','મન્ચુરિયન ગ્રેવી વિથ નૂડલ્સ','Manchurian Gravy with Noodles',[null,200]]]},
 {id:'manchurian', gu:'મન્ચુરિયન', en:'Manchurian', v:['Single','Full'], pic:'mn-dry', k:'chinese', items:[
  ['mn-special','ક્રિષ્ના સ્પે. મન્ચુરિયન','Krishna Sp. Manchurian',[100,200],'s'],
  ['mn-dry','મન્ચુરિયન ડ્રાય','Manchurian Dry',[80,140]],
  ['mn-gravy','મન્ચુરિયન ગ્રેવી','Manchurian Gravy',[80,140]],
  ['mn-sdry','સેઝવાન મન્ચુરિયન ડ્રાય','Schezwan Manchurian Dry',[90,150]],
  ['mn-sgravy','સેઝવાન મન્ચુરિયન ગ્રેવી','Schezwan Manchurian Gravy',[90,150]],
  ['mn-pdry','પનીર મન્ચુરિયન ડ્રાય','Paneer Manchurian Dry',[120,200]],
  ['mn-pgravy','પનીર મન્ચુરિયન ગ્રેવી','Paneer Manchurian Gravy',[120,200]]]},
 {id:'chineserice', gu:'ચાઈનીઝ રાઈસ', en:'Chinese Rice', v:['Half','Full'], pic:'rc-fried', k:'fried rice', items:[
  ['rc-special','ક્રિષ્ના સ્પે. રાઈસ','Krishna Sp. Rice',[100,200],'s'],
  ['rc-fried','ફ્રાઈડ રાઈસ','Fried Rice',[80,140]],
  ['rc-schezwan','સેઝવાન રાઈસ','Schezwan Rice',[80,140]],
  ['rc-paneer','પનીર ફ્રાઈડ રાઈસ','Paneer Fried Rice',[120,200]],
  ['rc-manchurian','મન્ચુરિયન રાઈસ','Manchurian Rice',[80,140]],
  ['rc-smanchurian','સેઝવાન મન્ચુરિયન રાઈસ','Schezwan Manchurian Rice',[90,150]],
  ['rc-bmanchurian','બોમ્બે મન્ચુરિયન રાઈસ','Bombay Manchurian Rice',[90,150]],
  ['rc-triple','ટ્રિપલ ફ્રાઈડ રાઈસ','Triple Fried Rice',[null,200]],
  ['rc-ptriple','પનીર ટ્રિપલ ફ્રાઈડ રાઈસ','Paneer Triple Fried Rice',[null,250]]]},
 {id:'bhel', gu:'ચાઈનીઝ ભેળ', en:'Chinese Bhel', v:['Single','Full'], pic:'bh-chinese', k:'ભેલ bhelpuri', items:[
  ['bh-special','ક્રિષ્ના સ્પે. ભેળ','Krishna Sp. Bhel',[100,200],'s'],
  ['bh-chinese','વેજ. ચાઈનીઝ ભેળ','Chinese Bhel',[80,140]],
  ['bh-bombay','વેજ. બોમ્બે ભેળ','Bombay Bhel',[90,150]],
  ['bh-stop','વેજ. સ્ટોપ ભેળ','Stop Bhel',[100,200]],
  ['bh-paneer','વેજ. પનીર ચાઈનીઝ ભેળ','Paneer Chinese Bhel',[120,200]]]},
 {id:'starter', gu:'સ્ટાર્ટર', en:'Starter', v:['','Half','Full'], pic:'st-pdry', k:'chinese', items:[
  ['st-roll','વેજ. સ્પ્રિંગ રોલ','Veg. Spring Roll',[200]],
  ['st-potato','ચીલી પોટેટો','Chilli Potato',[200]],
  ['st-pdry','પનીર ચીલી ડ્રાય','Paneer Chilli Dry',[null,200,250]],
  ['st-pgravy','પનીર ચીલી ગ્રેવી','Paneer Chilli Gravy',[null,200,250]]]},
 {id:'soup', gu:'સૂપ અને ચોપસી', en:'Soup & Chopsuey', v:[''], pic:'sp-manchow', k:'chinese chopsi', items:[
  ['sp-special','વેજ. ક્રિષ્ના સ્પે. સૂપ','Veg. Krishna Sp. Soup',[140],'s'],
  ['sp-hotsour','વેજ. હોટ એન્ડ સોર સૂપ','Veg. Hot & Sour Soup',[100]],
  ['sp-manchow','વેજ. મનચાઉ સૂપ','Veg. Manchow Soup',[120]],
  ['sp-manchurian','વેજ. મન્ચુરિયન સૂપ','Veg. Manchurian Soup',[120]],
  ['sp-american','અમેરિકન ચોપસી (સ્વીટ)','American Chopsuey (Sweet)',[150]],
  ['sp-chinese','ચાઈનીઝ ચોપસી (સ્પાઈસી)','Chinese Chopsuey (Spicy)',[150]]]},
 {id:'thali', gu:'પંજાબી થાળી', en:'Punjabi Thali', v:[''], pic:'th-fix', k:'thali punjabi dish', items:[
  ['th-fix','પંજાબી ફિક્સ થાળી','Punjabi Fix Thali',[200]],
  ['th-jumbo','પંજાબી ફિક્સ જમ્બો','Punjabi Fix Jumbo',[300]]]},
 {id:'paneer', gu:'પનીર સબજી', en:'Paneer Sabji', v:['2 × 250 g','Half','Full'], pic:'ps-tikka', k:'punjabi sabzi shaak panir', items:[
  ['of-paneer','ક્રિષ્ના સ્પેશિયલ પનીર સબજી','Krishna Special Paneer Sabji',[300,null,null],'s'],
  ['ps-tikka','પનીર ટીક્કા મસાલા','Paneer Tikka Masala',[null,120,200]],
  ['ps-kadai','પનીર કડાઈ','Paneer Kadai',[null,120,200]],
  ['ps-hangama','પનીર હંગામા','Paneer Hangama',[null,120,200]],
  ['ps-balti','પનીર બાલ્ટી','Paneer Balti',[null,120,200]],
  ['ps-handi','પનીર હાંડી','Paneer Handi',[null,120,200]],
  ['ps-dopyaza','પનીર દો પ્યાજ','Paneer Do Pyaza',[null,120,200]],
  ['ps-methi','પનીર મેથી મસાલા','Paneer Methi Masala',[null,120,200]],
  ['ps-chole','છોલે પનીર મસાલા','Chole Paneer Masala',[null,120,200]],
  ['ps-palak','પાલક પનીર','Palak Paneer',[null,120,200]],
  ['ps-matar','મટર પનીર','Matar Paneer',[null,120,200]]]},
 {id:'paneerbharpur', gu:'પનીર ભરપૂર', en:'Paneer Bharpur', v:['Half','Full'], pic:'pb-butter', k:'punjabi sabzi sabji shaak panir', items:[
  ['pb-bhurji','પનીર ભુરજી','Paneer Bhurji',[140,230]],
  ['pb-lababdar','પનીર લવાબદાર','Paneer Lababdar',[140,230]],
  ['pb-toofani','પનીર તુફાની','Paneer Toofani',[140,230]],
  ['pb-tava','પનીર તવા મસાલા','Paneer Tava Masala',[140,230]],
  ['pb-butter','પનીર બટર મસાલા','Paneer Butter Masala',[140,230]],
  ['pb-harabhara','પનીર હરાભરા','Paneer Hara Bhara',[140,230]]]},
 {id:'sppaneer', gu:'સ્પે. પનીર સબજી', en:'Sp. Paneer Sabji', v:['Half','Full'], pic:'sps-kajubutter', k:'punjabi sabzi shaak panir kaju', items:[
  ['sps-cheesebutter','ચીઝ બટર મસાલા','Cheese Butter Masala',[160,250]],
  ['sps-pcheesebutter','પનીર ચીઝ બટર મસાલા','Paneer Cheese Butter Masala',[160,250]],
  ['sps-angara','પનીર અંગારા','Paneer Angara',[160,250]],
  ['sps-shahi','શાહી પનીર','Shahi Paneer',[160,250]],
  ['sps-kajucurry','કાજુ કરી','Kaju Curry',[160,250]],
  ['sps-kajubutter','કાજુ બટર મસાલા','Kaju Butter Masala',[160,250]],
  ['sps-kajupaneer','કાજુ પનીર મસાલા','Kaju Paneer Masala',[160,250]]]},
 {id:'vegsabji', gu:'પંજાબી વેજ. સબજી', en:'Punjabi Veg. Sabji', v:['2 × 250 g','Half','Full'], pic:'pv-makhanwala', k:'sabzi shaak vegetable', items:[
  ['pv-special','ક્રિષ્ના સ્પેશિયલ વેજ. સબજી','Krishna Special Veg. Sabji',[250,null,null],'s'],
  ['pv-tava','વેજ. તવા મસાલા','Veg. Tava Masala',[null,110,180]],
  ['pv-kadai','વેજ. કડાઈ','Veg. Kadai',[null,110,180]],
  ['pv-hangama','વેજ. હંગામા','Veg. Hangama',[null,110,180]],
  ['pv-handi','વેજ. હાંડી','Veg. Handi',[null,110,180]],
  ['pv-kolhapuri','વેજ. કોલ્હાપુરી','Veg. Kolhapuri',[null,110,180]],
  ['pv-jaipuri','વેજ. જયપુરી','Veg. Jaipuri',[null,110,180]],
  ['pv-toofani','વેજ. તુફાની','Veg. Toofani',[null,110,180]],
  ['pv-makhanwala','વેજ. મખ્ખનવાલા','Veg. Makhanwala',[null,110,180]],
  ['pv-mix','પંજાબી મીક્ષ વેજીટેબલ','Punjabi Mix Vegetable',[null,110,180]]]},
 {id:'desi', gu:'દેશી અને પંજાબી ડિશ', en:'Desi & Punjabi Dishes', v:[''], pic:'sb-cholebhature', k:'chole chhole bhatura kathiyawadi', items:[
  ['sb-sevtameta','સેવ ટામેટા','Sev Tameta',[100]],
  ['sb-kajugathiya','કાજુ ગાંઠિયા','Kaju Gathiya',[140]],
  ['sb-cholebhature','છોલે ભટૂરે','Chole Bhature',[140]],
  ['sb-cholekulche','છોલે કુલચે','Chole Kulche',[120]],
  ['sb-cholechana','છોલેચના મસાલા','Chole Chana Masala',[140]],
  ['sb-lasaniyabataka','લસણિયા બટાકા','Lasaniya Bataka',[120]],
  ['sb-rotlo','વઘારેલો રોટલો','Vagharelo Rotlo',[150]],
  ['sb-dalkhichdi','સ્પે. દાલખીચડી','Sp. Dal Khichdi',[150]]]},
 {id:'biryani', gu:'બિરયાની અને રાઈસ', en:'Biryani & Rice', v:[''], pic:'by-veg', k:'basmati punjabi', items:[
  ['by-special','ક્રિષ્ના સ્પે. બિરયાની','Krishna Sp. Biryani',[300],'s'],
  ['by-hyderabadi','હૈદરાબાદી બિરયાની','Hyderabadi Biryani',[250]],
  ['by-veg','વેજ. બિરયાની','Veg. Biryani',[250]],
  ['by-jeera','જીરા રાઈસ','Jeera Rice',[100]],
  ['by-plain','પ્લેન રાઈસ','Plain Rice',[80]]]},
 {id:'dal', gu:'દાળ', en:'Dal', v:[''], pic:'dl-tadka', k:'દાલ daal punjabi', items:[
  ['dl-fry','દાળ ફ્રાય','Dal Fry',[100]],
  ['dl-palak','દાળ પાલક','Dal Palak',[120]],
  ['dl-tadka','દાળ તડકા','Dal Tadka',[120]],
  ['dl-double','દાળ ડબલ તડકા','Dal Double Tadka',[140]]]},
 {id:'roti', gu:'રોટી અને કુલચા', en:'Roti & Kulcha', v:[''], pic:'rt-butter', k:'chapati tava punjabi', items:[
  ['rt-plain','પ્લેન તવા રોટી','Plain Tawa Roti',[15]],
  ['rt-butter','બટર તવા રોટી','Butter Tawa Roti',[20]],
  ['rt-kulcha','પ્લેન કુલચા','Plain Kulcha',[35]],
  ['rt-bkulcha','બટર કુલચા','Butter Kulcha',[50]]]}
];
/* Add-ons in the order cart (told by client side, 30 Dec 2026). ADDON: for the whole order. EXTRA: under each dish. */
window.ADDON = {id:'addon', gu:'એડ-ઓન', en:'Add-on', v:[''], k:'', items:[
  ['ad-chaas','એક્સ્ટ્રા છાશ','Extra Chaas',[10],'','img/ui/chaas-sm.webp?v=2'],
  ['ad-manchurian','કોરા મન્ચુરિયન','Kora Manchurian',[50],'','img/menu/mn-dry.webp']]};
window.EXTRA = {id:'extra', gu:'એક્સ્ટ્રા', en:'Extra', v:[''], k:'', items:[
  ['ad-cheese','એક્સ્ટ્રા ચીઝ','Extra Cheese',[80],'','img/ui/add-cheese.webp'],
  ['ad-butter','એક્સ્ટ્રા બટર','Extra Butter',[50],'','img/ui/add-butter.webp'],
  ['ad-spicy','એક્સ્ટ્રા સ્પાઈસી','Extra Spicy',[50],'','img/ui/add-spicy.webp'],
  ['ad-swaminarayan','સ્વામિનારાયણ સ્પેશિયલ','Swaminarayan Special',[100],'','img/menu/bp-swaminarayan.webp'],
  ['ad-lasan','એક્સ્ટ્રા લસણ ચટણી','Extra Lasan Chutney',[50],'','img/menu/ch-lasan.webp']]};
