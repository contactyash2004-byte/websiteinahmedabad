/* Menu copied from the client's menu-card photos (28 Dec 2026).
   item: [id, ગુજરાતી, English, prices, flags]   photo = img/menu/<id>.webp
   Items struck out by the client are not here: Tomato Soup, Sweet Corn Tomato Soup,
   Veg Lollipop, Veg Crispy, Hara Bhara Kabab, all Salads, and the Combo Offer page. */
window.MENU = [
 {id:'bhajipav', gu:'ભાજીપાઉં', en:'Bhajipav', v:['Oil','Butter'], pic:'bp-regular', k:'pav bhaji pau bhaji pavbhaji', items:[
  ['bp-special','ક્રિષ્ના સ્પે. ભાજીપાઉં','Krishna Sp. Bhajipav',[160,180],'s'],
  ['bp-regular','ભાજીપાઉં','Bhajipav',[100,120]],
  ['bp-swaminarayan','સ્વામિનારાયણ ભાજીપાઉં','Swaminarayan Bhajipav',[120,140]],
  ['bp-tadka','બોમ્બે તડકા ભાજીપાઉં','Bombay Tadka Bhajipav',[120,140]],
  ['bp-cheese','સ્પે. ચીઝ ભાજીપાઉં','Sp. Cheese Bhajipav',[150,170]],
  ['bp-boil','બોઈલ ભાજીપાઉં','Boil Bhajipav',[120,130]],
  ['bp-pav','એક્સ્ટ્રા પાઉં','Extra Pav',[15,20]]]},
 {id:'pulav', gu:'પુલાવ', en:'Pulav', v:['Oil','Butter'], pic:'pl-special', k:'pulao tava tawa', items:[
  ['pl-special','ક્રિષ્ના સ્પે. તવા પુલાવ','Krishna Sp. Tava Pulav',[160,200],'s'],
  ['pl-veg','વેજ. તવા પુલાવ','Veg. Tava Pulav',[140,120]],
  ['pl-tadka','બોમ્બે તડકા પુલાવ','Bombay Tadka Pulav',[120,140]],
  ['pl-peas','ગ્રીન પીસ પુલાવ','Green Peas Pulav',[120,140]],
  ['pl-paneer','પનીર પુલાવ','Paneer Pulav',[100,160]],
  ['pl-cheese','ચીઝ પુલાવ','Cheese Pulav',[180,180]]]},
 {id:'masalapav', gu:'મસાલા પાઉં', en:'Masala Pav', v:['Oil','Butter'], pic:'mp-cheese', k:'pau', items:[
  ['mp-special','ક્રિષ્ના સ્પે. મસાલા પાઉં','Krishna Sp. Masala Pav',[140,150],'s'],
  ['mp-regular','મસાલા પાઉં','Masala Pav',[80,90]],
  ['mp-bombay','બોમ્બે મસાલા પાઉં','Bombay Masala Pav',[90,100]],
  ['mp-lasaniya','સ્પે. લસણીયા પાઉં','Sp. Lasaniya Pav',[100,110]],
  ['mp-cheese','ચીઝ મસાલા પાઉં','Cheese Masala Pav',[130,140]]]},
 {id:'chatni', gu:'સ્પે. ચટણી', en:'Special Chatni', v:[''], pic:'ch-lasan', k:'chutney garlic', items:[
  ['ch-lasan','ક્રિષ્ના સ્પે. લસણ ચટણી','Krishna Sp. Lasan Chatni',[80],'s'],
  ['ch-tomato','ક્રિષ્ના સ્પે. ટોમેટો ચટણી','Krishna Sp. Tomato Chatni',[80],'s']]},
 {id:'special', gu:'ક્રિષ્ના સ્પે. ડિશ', en:'Krishna Sp. Dish', v:[''], pic:'sd-chinese', k:'chinese', items:[
  ['sd-chinese','ક્રિષ્ના સ્પે. ચાઈનીઝ ડિશ','Krishna Sp. Chinese Dish',[160],'s'],
  ['sd-jam','સ્પે. વેજ. ટ્રાફિક જામ','Sp. Veg. Traffic Jam',[160]],
  ['sd-signal','સ્પે. વેજ. ટ્રાફિક સિગ્નલ','Sp. Veg. Traffic Signal',[180]]]},
 {id:'noodles', gu:'નૂડલ્સ', en:'Noodles', v:['Single','Full'], pic:'nd-schezwan', k:'chinese chowmein', items:[
  ['nd-special','ક્રિષ્ના સ્પે. નૂડલ્સ','Krishna Sp. Noodles',[100,160],'s'],
  ['nd-hakka','હક્કા નૂડલ્સ','Hakka Noodles',[60,100]],
  ['nd-schezwan','સેઝવાન નૂડલ્સ','Schezwan Noodles',[70,120]],
  ['nd-bombay','બોમ્બે નૂડલ્સ','Bombay Noodles',[70,120]],
  ['nd-jain','જૈન સ્પે. નૂડલ્સ','Jain Sp. Noodles',[70,120],'j'],
  ['nd-paneer','પનીર ફ્રાઈડ નૂડલ્સ','Paneer Fried Noodles',[80,140]],
  ['nd-manchurian','મન્ચુરિયન નૂડલ્સ','Manchurian Noodles',[70,120]],
  ['nd-smanchurian','સેઝવાન મન્ચુરિયન નૂડલ્સ','Schezwan Manchurian Noodles',[80,140]],
  ['nd-bmanchurian','બોમ્બે મન્ચુરિયન નૂડલ્સ','Bombay Manchurian Noodles',[80,140]],
  ['nd-gravy','મન્ચુરિયન ગ્રેવી વિથ નૂડલ્સ','Manchurian Gravy with Noodles',[null,150]]]},
 {id:'manchurian', gu:'મન્ચુરિયન', en:'Manchurian', v:['Single','Full'], pic:'mn-dry', k:'chinese', items:[
  ['mn-special','ક્રિષ્ના સ્પે. મન્ચુરિયન','Krishna Sp. Manchurian',[100,160],'s'],
  ['mn-dry','મન્ચુરિયન ડ્રાય','Manchurian Dry',[70,120]],
  ['mn-gravy','મન્ચુરિયન ગ્રેવી','Manchurian Gravy',[70,120]],
  ['mn-sdry','સેઝવાન મન્ચુરિયન ડ્રાય','Schezwan Manchurian Dry',[80,140]],
  ['mn-sgravy','સેઝવાન મન્ચુરિયન ગ્રેવી','Schezwan Manchurian Gravy',[80,140]],
  ['mn-pdry','પનીર મન્ચુરિયન ડ્રાય','Paneer Manchurian Dry',[90,150]],
  ['mn-pgravy','પનીર મન્ચુરિયન ગ્રેવી','Paneer Manchurian Gravy',[90,150]]]},
 {id:'chineserice', gu:'ચાઈનીઝ રાઈસ', en:'Chinese Rice', v:['Half','Full'], pic:'rc-fried', k:'fried rice', items:[
  ['rc-special','ક્રિષ્ના સ્પે. રાઈસ','Krishna Sp. Rice',[90,150],'s'],
  ['rc-fried','ફ્રાઈડ રાઈસ','Fried Rice',[70,100]],
  ['rc-schezwan','સેઝવાન રાઈસ','Schezwan Rice',[80,120]],
  ['rc-paneer','પનીર ફ્રાઈડ રાઈસ','Paneer Fried Rice',[80,140]],
  ['rc-manchurian','મન્ચુરિયન રાઈસ','Manchurian Rice',[70,120]],
  ['rc-smanchurian','સેઝવાન મન્ચુરિયન રાઈસ','Schezwan Manchurian Rice',[80,140]],
  ['rc-bmanchurian','બોમ્બે મન્ચુરિયન રાઈસ','Bombay Manchurian Rice',[80,140]],
  ['rc-combination','કોમ્બિનેશન રાઈસ','Combination Rice',[null,150]],
  ['rc-triple','ટ્રિપલ ફ્રાઈડ રાઈસ','Triple Fried Rice',[null,150]],
  ['rc-ptriple','પનીર ટ્રિપલ ફ્રાઈડ રાઈસ','Paneer Triple Fried Rice',[null,180]]]},
 {id:'bhel', gu:'ચાઈનીઝ ભેળ', en:'Chinese Bhel', v:['Single','Full'], pic:'bh-chinese', k:'ભેલ bhelpuri', items:[
  ['bh-special','ક્રિષ્ના સ્પે. ભેળ','Krishna Sp. Bhel',[90,150],'s'],
  ['bh-chinese','વેજ. ચાઈનીઝ ભેળ','Chinese Bhel',[70,120]],
  ['bh-bombay','વેજ. બોમ્બે ભેળ','Bombay Bhel',[80,140]],
  ['bh-stop','વેજ. સ્ટોપ ભેળ','Stop Bhel',[80,140]],
  ['bh-paneer','વેજ. પનીર ચાઈનીઝ ભેળ','Paneer Chinese Bhel',[80,140]]]},
 {id:'starter', gu:'સ્ટાર્ટર', en:'Starter', v:[''], pic:'st-paneer', k:'chinese', items:[
  ['st-roll','વેજ. સ્પ્રિંગ રોલ','Veg. Spring Roll',[150]],
  ['st-potato','ચીલી પોટેટો','Chilli Potato',[150]],
  ['st-paneer','પનીર ચીલી (ડ્રાય / ગ્રેવી)','Paneer Chilli (Dry / Gravy)',[180],'d']]},
 {id:'soup', gu:'સૂપ અને ચોપસી', en:'Soup & Chopsuey', v:[''], pic:'sp-manchow', k:'chinese chopsi', items:[
  ['sp-special','વેજ. ક્રિષ્ના સ્પે. સૂપ','Veg. Krishna Sp. Soup',[100],'s'],
  ['sp-hotsour','વેજ. હોટ એન્ડ સોર સૂપ','Veg. Hot & Sour Soup',[80]],
  ['sp-manchow','વેજ. મનચાઉ સૂપ','Veg. Manchow Soup',[80]],
  ['sp-manchurian','વેજ. મન્ચુરિયન સૂપ','Veg. Manchurian Soup',[80]],
  ['sp-jain','વેજ. જૈન સ્પે. સૂપ','Veg. Jain Sp. Soup',[90],'j'],
  ['sp-american','અમેરિકન ચોપસી (સ્વીટ)','American Chopsuey (Sweet)',[100]],
  ['sp-chinese','ચાઈનીઝ ચોપસી (સ્પાઈસી)','Chinese Chopsuey (Spicy)',[100]]]},
 {id:'biryani', gu:'બિરયાની અને રાઈસ', en:'Biryani & Rice', v:[''], pic:'by-veg', k:'basmati punjabi', items:[
  ['by-special','ક્રિષ્ના સ્પે. બિરયાની','Krishna Sp. Biryani',[230],'s'],
  ['by-hyderabadi','હૈદરાબાદી બિરયાની','Hyderabadi Biryani',[200]],
  ['by-veg','વેજ. બિરયાની','Veg. Biryani',[180]],
  ['by-jeera','જીરા રાઈસ','Jeera Rice',[100]],
  ['by-plain','પ્લેન રાઈસ','Plain Rice',[80]]]},
 {id:'dal', gu:'દાળ', en:'Dal', v:[''], pic:'dl-tadka', k:'દાલ daal punjabi', items:[
  ['dl-fry','દાળ ફ્રાય','Dal Fry',[100]],
  ['dl-palak','દાળ પાલક','Dal Palak',[100]],
  ['dl-tadka','દાળ તડકા','Dal Tadka',[120]],
  ['dl-double','દાળ ડબલ તડકા','Dal Double Tadka',[140]]]},
 {id:'roti', gu:'રોટી અને નાન', en:'Roti & Naan', v:[''], pic:'rt-garlic', k:'nan tandoor punjabi', items:[
  ['rt-plain','પ્લેન રોટી','Plain Roti',[15]],
  ['rt-butter','બટર રોટી','Butter Roti',[20]],
  ['rt-naan','પ્લેન નાન','Plain Naan',[30]],
  ['rt-bnaan','બટર નાન','Butter Naan',[40]],
  ['rt-garlic','ગાર્લિક બટર નાન','Garlic Butter Naan',[60]],
  ['rt-cheese','ચીઝ બટર નાન','Cheese Butter Naan',[80]],
  ['rt-masala','મસાલા ચીઝ નાન','Masala Cheese Naan',[100]],
  ['rt-kulcha','પ્લેન કુલચા','Plain Kulcha',[35]],
  ['rt-bkulcha','બટર કુલચા','Butter Kulcha',[50]]]}
];
