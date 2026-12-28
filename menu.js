// GLB mess menu: change dishes, timings and notes here, then upload this one file again.
// Keep the quotes and commas as they are. Separate dishes with commas.
window.MENU={

timings:{
  weekday:{breakfast:'7:40 am - 8:40 am', lunch:'12:30 pm - 2:00 pm', snacks:'5:00 pm - 6:00 pm', dinner:'8:00 pm - 9:00 pm'}, // Monday to Saturday
  sunday:{breakfast:'8:30 am - 10:00 am', lunch:'1:00 pm - 2:00 pm', snacks:'5:00 pm - 6:00 pm', dinner:'8:00 pm - 9:00 pm'}, // also used on holidays
},

monday:{
  breakfast: 'Mix paratha, Achar, Banana, Milk, Tea',
  lunch:     'Aloo methi, Mix dal, Rice, Boondi raita, Salad, Roti',
  snacks:    'Samosa, Tea, Hari chutney, Sauce',
  dinner:    'Roti, Rice, Palak corn, Arhar dal, Salad',
},

tuesday:{
  breakfast: 'Pav bhaji, Milk, Tea',
  lunch:     'Puri, Fry rice, Choley, Kheer, Salad',
  snacks:    'Pasta, Sauce, Tea',
  dinner:    'Dhuli urad, Mix veg, Roti, Rice, Salad, Boondi',
},

wednesday:{
  breakfast: 'Idli sambhar, Coconut chutney, Tea, Milk, Banana',
  lunch:     'Rice, Roti, Arhar dal, Aloo gajar matar sabji, Raita, Salad',
  snacks:    'Khasta pyaj kachori, Sauce, Tea',
  dinner:    'Lauki kofta / matar mushroom, Mix dal, Roti, Rice, Salad',
},

thursday:{
  breakfast: 'Methi paratha, Aloo chana sabji, Milk, Tea',
  lunch:     'Rice, Roti, Kadhi, Aloo pyaz, Salad',
  snacks:    'Bread pakoda / papdi chat (2nd week), Chutney, Sauce, Tea',
  dinner:    'Roti, Jeera rice, Dal, Choley, Gulab jamun, Salad',
},

friday:{
  breakfast: 'Paneer paratha, Milk, Banana, Chutney, Tea',
  lunch:     'Rice, Roti, Aloo gobhi dry, Kali urad, Boondi raita, Salad',
  snacks:    'Aloo patties, Sauce, Tea',
  dinner:    'Roti, Rice, Kali masoor dal, Kadhai paneer, Salad',
},

saturday:{
  breakfast: 'Puri sabji, Jalebi, Tea',
  lunch:     'Rice, Roti, Rajma, Zera hari mirch aloo, Raita, Salad',
  snacks:    'Chowmein, Sauce, Tea',
  dinner:    'Aloo paratha, Aloo matar, Dahi, Rice, Sooji halwa, Salad',
},

sunday:{
  breakfast: 'Dosa / chole kulche, Milk, Tea, Banana',
  lunch:     'Bhatura, Fry rice / jeera rice, Choley, Raita, Salad',
  snacks:    'Bread jam, Chai',
  dinner:    'Roti, Rice, Salad, Aloo soyabean, Dal makhani, Sevaiyan',
},

// Dishes that get the star
special:'paneer, kheer, gulab jamun, jalebi, halwa, sevaiyan',

// Small note on some days. Make days empty ('') to remove it.
note:{
  days:'wednesday, thursday',
  english:'Wed and Thu may be swapped, check with the mess.',
  hindi:'बुध और गुरु का मेन्यू बदला हो सकता है, मेस से पूछ लें।',
},

// Hindi names, in small letters on the left. A dish that is missing here shows in English.
hindi:{
  'mix paratha':'मिक्स पराठा',
  'achar':'अचार',
  'banana':'केला',
  'milk':'दूध',
  'tea':'चाय',
  'chai':'चाय',
  'aloo methi':'आलू मेथी',
  'mix dal':'मिक्स दाल',
  'rice':'चावल',
  'boondi raita':'बूंदी रायता',
  'salad':'सलाद',
  'roti':'रोटी',
  'samosa':'समोसा',
  'hari chutney':'हरी चटनी',
  'sauce':'सॉस',
  'palak corn':'पालक कॉर्न',
  'arhar dal':'अरहर दाल',
  'pav bhaji':'पाव भाजी',
  'puri':'पूरी',
  'fry rice':'फ्राइड राइस',
  'choley':'छोले',
  'kheer':'खीर',
  'pasta':'पास्ता',
  'dhuli urad':'धुली उड़द',
  'mix veg':'मिक्स वेज',
  'boondi':'बूंदी',
  'idli sambhar':'इडली सांभर',
  'coconut chutney':'नारियल चटनी',
  'aloo gajar matar sabji':'आलू गाजर मटर सब्ज़ी',
  'raita':'रायता',
  'khasta pyaj kachori':'खस्ता प्याज़ कचौड़ी',
  'lauki kofta / matar mushroom':'लौकी कोफ़्ता / मटर मशरूम',
  'methi paratha':'मेथी पराठा',
  'aloo chana sabji':'आलू चना सब्ज़ी',
  'kadhi':'कढ़ी',
  'aloo pyaz':'आलू प्याज़',
  'bread pakoda / papdi chat (2nd week)':'ब्रेड पकोड़ा / पापड़ी चाट (दूसरा हफ़्ता)',
  'chutney':'चटनी',
  'jeera rice':'जीरा राइस',
  'dal':'दाल',
  'gulab jamun':'गुलाब जामुन',
  'paneer paratha':'पनीर पराठा',
  'aloo gobhi dry':'सूखी आलू गोभी',
  'kali urad':'काली उड़द',
  'aloo patties':'आलू पैटीज़',
  'kali masoor dal':'काली मसूर दाल',
  'kadhai paneer':'कढ़ाई पनीर',
  'puri sabji':'पूरी सब्ज़ी',
  'jalebi':'जलेबी',
  'rajma':'राजमा',
  'zera hari mirch aloo':'जीरा हरी मिर्च आलू',
  'chowmein':'चाउमीन',
  'aloo paratha':'आलू पराठा',
  'aloo matar':'आलू मटर',
  'dahi':'दही',
  'sooji halwa':'सूजी हलवा',
  'dosa / chole kulche':'डोसा / छोले कुलचे',
  'bhatura':'भटूरा',
  'fry rice / jeera rice':'फ्राइड राइस / जीरा राइस',
  'bread jam':'ब्रेड जैम',
  'aloo soyabean':'आलू सोयाबीन',
  'dal makhani':'दाल मखनी',
  'sevaiyan':'सेवइयाँ',
},

};
