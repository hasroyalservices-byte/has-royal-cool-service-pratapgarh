/* H A S Royal Cool Service - AI Assistant (plain JavaScript, no libraries)
   Customer ko services samjhata hai, convince karta hai, aur booking details + POORI CHAT HISTORY
   Web3Forms ke through seedha aapke email par bhejta hai (wahi key jo booking form me hai).
   Phone / email / WhatsApp / area / key yahin CONFIG me badal sakte hain. */
(function () {
  'use strict';

  var CONFIG = {
    name: 'Riya',
    phone: '+918828634628',
    wa: '918828634628',
    endpoint: 'https://api.web3forms.com/submit',
    accessKey: '709e5240-e662-49eb-92c7-6ecc72e2ac0b',
    avatar: 'ai/ai-assistant-avatar.jpg',
    avatarFull: 'ai/ai-assistant.avif',
    conversion: { send_to: 'AW-18336661507/VGGbCNzsueUcEIOAzadE' }
  };

  var lang = 'hi', chosen = false;
  try { var sl = sessionStorage.getItem('has_ai_lang'); if (sl === 'en' || sl === 'hi') { lang = sl; chosen = true; } } catch (e) {}
  function t(hi, en) { return lang === 'hi' ? hi : en; }

  /* ---------------- knowledge base (site content ke hisaab se) ---------------- */
  var AREAS = ['Civil Lines', 'Katra', 'Naini', 'Teliyarganj', 'Dhoomanganj', 'Chowk', 'Jhusi', 'Allenganj'];

  var APPL = {
    ac: {
      icon: '❄️', page: 'ac-repair.html', hi: 'AC सर्विस', en: 'AC Service',
      words: ['ac', 'a.c', 'एसी', 'split', 'inverter', 'इन्वर्टर', 'air conditioner', 'aircon'],
      intro: {
        hi: 'AC में हम <b>Split, Window और Inverter</b> सभी तरह के AC की रिपेयर, गैस चार्जिंग, जेट वॉटर क्लीनिंग, PCB और इंस्टॉलेशन करते हैं।',
        en: 'For ACs we handle <b>Split, Window and Inverter</b> units: repair, gas charging, jet-water cleaning, PCB faults and installation.'
      },
      probs: [
        { hi: 'कूलिंग नहीं हो रही', en: 'Not cooling', k: ['cool', 'thanda', 'ठंडा', 'कूलिंग', 'garam', 'गर्म', 'compressor', 'trip'], v: 'AC - Not Cooling / Compressor Tripping Issue',
          info: { hi: 'AC कूलिंग न करने की वजह ज़्यादातर <b>गैस लीकेज, गंदा कॉइल या कम्प्रेसर/कैपेसिटर</b> होती है। हमारा टेक्नीशियन पहले पूरी जाँच करता है, फिर <b>काम शुरू करने से पहले अनुमान (estimate) बताता है</b>।', en: 'AC not cooling is usually a <b>gas leak, dirty coil or compressor/capacitor</b> fault. Our technician diagnoses first and <b>gives you an estimate before any work starts</b>.' } },
        { hi: 'पानी टपक रहा है', en: 'Water leaking', k: ['leak', 'tapak', 'टपक', 'पानी', 'drop', 'water'], v: 'AC - Indoor Water Leakage / Dropping Problem',
          info: { hi: 'इनडोर यूनिट से पानी टपकना ज़्यादातर <b>ड्रेन पाइप जाम या गंदे कॉइल</b> से होता है। हम ड्रेन साफ़ करके पूरा सिस्टम चेक करते हैं ताकि दोबारा न टपके।', en: 'Indoor water dripping is usually a <b>blocked drain pipe or dirty coil</b>. We clear the drain and check the whole system so it does not repeat.' } },
        { hi: 'गैस चार्जिंग / लीकेज', en: 'Gas charging / leak', k: ['gas', 'गैस', 'charging', 'चार्जिंग', 'refill'], v: 'AC - Copper Coil Gas Charging & Leakage Fixing',
          info: { hi: 'गैस चार्जिंग में पहले <b>लीक टेस्ट</b> होता है, कॉइल जॉइंट की मरम्मत और फिर <b>सही मात्रा में रेफ्रिजरेंट</b> भरा जाता है, सिर्फ़ गैस भरकर छोड़ा नहीं जाता।', en: 'Gas charging starts with a <b>leak test</b>, coil-joint repair and then the <b>correct amount of refrigerant</b>. We never just top up and leave.' } },
        { hi: 'सर्विस / जेट क्लीनिंग', en: 'Service / jet cleaning', k: ['service', 'सर्विस', 'clean', 'सफाई', 'jet', 'wash'], v: 'AC - Split AC High-Pressure Jet Water Cleaning',
          info: { hi: 'Split AC की <b>हाई-प्रेशर जेट वॉटर क्लीनिंग</b> से कूलिंग तेज़ होती है और बिजली की खपत कम होती है।', en: '<b>High-pressure jet water cleaning</b> of a split AC restores cooling and cuts electricity use.' } },
        { hi: 'इंस्टॉलेशन / अनइंस्टॉल', en: 'Installation / uninstall', k: ['install', 'इंस्टॉल', 'fitting', 'shift', 'लगवाना'], v: 'AC Installation / Uninstallation Service',
          info: { hi: 'नया AC लगवाना हो या शिफ्ट करना हो, हम <b>कॉपर पाइपिंग और सही फिटिंग</b> के साथ इंस्टॉलेशन करते हैं।', en: 'New AC or shifting an old one, we install with <b>proper copper piping and fitting</b>.' } },
        { hi: 'PCB / रिमोट / इलेक्ट्रिकल', en: 'PCB / remote / electrical', k: ['pcb', 'remote', 'रिमोट', 'display', 'electrical'], v: 'AC - PCB Repair & Electrical / Remote Fault',
          info: { hi: 'PCB और इलेक्ट्रिकल फॉल्ट की जाँच और मरम्मत हम <b>जेन्युइन पार्ट्स</b> के साथ करते हैं।', en: 'We repair PCB and electrical faults using <b>genuine parts</b>.' } }
      ]
    },
    fridge: {
      icon: '🧊', page: 'fridge-repair.html', hi: 'फ्रिज रिपेयर', en: 'Fridge Repair',
      words: ['fridge', 'फ्रिज', 'फ्रीज', 'refrigerator', 'रेफ्रिजरेटर', 'frij'],
      intro: { hi: 'फ्रिज में हम <b>सिंगल डोर, डबल डोर और साइड-बाय-साइड</b> सभी की कूलिंग, गैस, कम्प्रेसर और पानी लीकेज की रिपेयर करते हैं।', en: 'For fridges we repair <b>single door, double door and side-by-side</b> models: cooling, gas, compressor and water leakage.' },
      probs: [
        { hi: 'कूलिंग / फ्रीज़िंग नहीं', en: 'Not cooling / freezing', k: ['cool', 'thanda', 'ठंडा', 'कूलिंग', 'freez', 'जम'], v: 'Fridge - Cooling / Freezing Not Working',
          info: { hi: 'फ्रिज ठंडा न करने के पीछे <b>गैस, कम्प्रेसर, थर्मोस्टैट या सेंसर</b> हो सकता है। हम असली वजह ढूँढकर ही रिपेयर करते हैं और पहले अनुमान बताते हैं।', en: 'A fridge that is not cooling may have a <b>gas, compressor, thermostat or sensor</b> issue. We find the real cause and quote before repairing.' } },
        { hi: 'गैस चार्जिंग / लीकेज', en: 'Gas charging / leak', k: ['gas', 'गैस', 'charging', 'चार्जिंग'], v: 'Fridge - Gas Charging & Leakage Repair',
          info: { hi: 'लीकेज ढूँढकर ठीक करने के बाद ही गैस भरी जाती है ताकि कूलिंग लंबे समय तक चले।', en: 'We find and fix the leak first, then refill gas, so cooling lasts.' } },
        { hi: 'नीचे से पानी लीक', en: 'Water leaking at bottom', k: ['leak', 'पानी', 'water', 'tapak', 'टपक'], v: 'Fridge - Water Leakage from Bottom',
          info: { hi: 'नीचे पानी आना अक्सर <b>डिफ्रॉस्ट ड्रेन जाम</b> होने से होता है; हम इसे साफ़ करके ठीक करते हैं।', en: 'Water at the bottom is often a <b>blocked defrost drain</b>; we clear and fix it.' } },
        { hi: 'कम्प्रेसर प्रॉब्लम', en: 'Compressor problem', k: ['compressor', 'कम्प्रेसर', 'कंप्रेसर'], v: 'Fridge - Compressor Replacement & Repair',
          info: { hi: 'कम्प्रेसर की जाँच, रिपेयर या ज़रूरत पड़ने पर <b>जेन्युइन कम्प्रेसर</b> बदलना, सब सर्विस वारंटी के साथ।', en: 'Compressor testing, repair or replacement with a <b>genuine compressor</b>, backed by service warranty.' } },
        { hi: 'थर्मोस्टैट / डिफ्रॉस्ट / सेंसर', en: 'Thermostat / defrost / sensor', k: ['thermostat', 'थर्मोस्टैट', 'defrost', 'sensor', 'सेंसर', 'बर्फ'], v: 'Fridge - Defrost Timer / Thermostat / Sensor Issue',
          info: { hi: 'बर्फ जमना या कूलिंग ऊपर-नीचे होना <b>डिफ्रॉस्ट टाइमर/थर्मोस्टैट/सेंसर</b> की वजह से होता है; हम इन्हें टेस्ट करके बदलते हैं।', en: 'Ice build-up or uneven cooling points to the <b>defrost timer / thermostat / sensor</b>; we test and replace it.' } }
      ]
    },
    washing: {
      icon: '🧺', page: 'washing-machine-repair.html', hi: 'वॉशिंग मशीन', en: 'Washing Machine',
      words: ['washing', 'वॉशिंग', 'वाशिंग', 'washer', 'मशीन', 'machine', 'कपड़े धोने'],
      intro: { hi: 'वॉशिंग मशीन में <b>फुली ऑटोमैटिक (टॉप/फ्रंट लोड) और सेमी-ऑटोमैटिक</b> दोनों की रिपेयर होती है: ड्रम, मोटर, PCB, ड्रेनेज और स्पिन फॉल्ट।', en: 'We repair <b>fully automatic (top/front load) and semi-automatic</b> washing machines: drum, motor, PCB, drainage and spin faults.' },
      probs: [
        { hi: 'आवाज़ / वाइब्रेशन', en: 'Noise / vibration', k: ['noise', 'awaz', 'आवाज', 'vibration', 'drum', 'ड्रम'], v: 'Washing Machine - Drum / Tub / Spinner Repair (Noise & Vibration)',
          info: { hi: 'तेज़ आवाज़ या हिलना ज़्यादातर <b>ड्रम/टब/स्पिनर बेयरिंग</b> की वजह से होता है। हम चेक करके सही पार्ट बदलते हैं।', en: 'Loud noise or shaking is mostly a <b>drum / tub / spinner bearing</b> issue. We check and replace the right part.' } },
        { hi: 'पानी भरना / निकलना', en: 'Water inlet / drain', k: ['water', 'पानी', 'drain', 'leak', 'inlet'], v: 'Washing Machine - Water Inlet / Drainage Leakage Fix',
          info: { hi: 'पानी न भरना, न निकलना या लीकेज: हम <b>इनलेट वाल्व और ड्रेन सिस्टम</b> ठीक करते हैं।', en: 'Water not filling, not draining or leaking: we fix the <b>inlet valve and drain system</b>.' } },
        { hi: 'स्पिन / पल्सेटर फॉल्ट', en: 'Spin / pulsator fault', k: ['spin', 'स्पिन', 'pulsator', 'पल्सेटर'], v: 'Washing Machine - Spin / Pulsator Fault',
          info: { hi: 'स्पिन या पल्सेटर न चलने पर मोटर, बेल्ट और कपलिंग की पूरी जाँच होती है।', en: 'If spin or pulsator does not work we check the motor, belt and coupling.' } },
        { hi: 'पावर / डिस्प्ले / PCB', en: 'Power / display / PCB', k: ['pcb', 'power', 'display', 'on nahi', 'चालू'], v: 'Washing Machine - PCB Repair / Display & Power Issue',
          info: { hi: 'चालू न होना या डिस्प्ले की दिक्कत: हम <b>PCB रिपेयर</b> करते हैं, पूरा पैनल बदलने से पहले ठीक करने की कोशिश करते हैं।', en: 'Not switching on or display faults: we do <b>PCB repair</b>, trying to fix it before replacing the whole board.' } },
        { hi: 'जनरल सर्विस', en: 'General service', k: ['service', 'सर्विस', 'maintenance'], v: 'Washing Machine - General Service & Maintenance',
          info: { hi: 'जनरल सर्विस से मशीन की उम्र बढ़ती है और धुलाई बेहतर होती है।', en: 'General servicing extends the life of the machine and improves washing.' } }
      ]
    },
    geyser: {
      icon: '🔥', page: 'geyser-repair.html', hi: 'गीजर रिपेयर', en: 'Geyser Repair',
      words: ['geyser', 'गीजर', 'गिजर', 'water heater', 'heater'],
      intro: { hi: 'गीजर में हम <b>हीटिंग एलिमेंट, थर्मोस्टैट, लीकेज और टैंक</b> की रिपेयर करते हैं।', en: 'For geysers we repair the <b>heating element, thermostat, leakage and tank</b>.' },
      probs: [
        { hi: 'पानी गर्म नहीं हो रहा', en: 'Not heating', k: ['heat', 'garam', 'गर्म', 'गरम', 'element'], v: 'Geyser - Heating Element / Thermostat Replacement',
          info: { hi: 'पानी गर्म न होने पर <b>हीटिंग एलिमेंट और थर्मोस्टैट</b> की जाँच करके जेन्युइन पार्ट लगाया जाता है।', en: 'If water is not heating we test the <b>element and thermostat</b> and fit a genuine part.' } },
        { hi: 'पानी लीक / टैंक', en: 'Leakage / tank', k: ['leak', 'tank', 'टैंक', 'पानी'], v: 'Geyser - Water Leakage / Tank Repair',
          info: { hi: 'लीकेज की सही जगह पहचानकर टैंक/सील की रिपेयर की जाती है।', en: 'We locate the exact leak point and repair the tank / seal.' } }
      ]
    },
    freezer: {
      icon: '❄️', page: 'deep-freezer.html', hi: 'डीप / चेस्ट फ्रीज़र', en: 'Deep / Chest Freezer',
      words: ['freezer', 'फ्रीजर', 'फ्रीज़र', 'deep', 'chest', 'ice cream', 'icecream'],
      intro: { hi: 'दुकानों और घरों के <b>डीप फ्रीज़र और चेस्ट फ्रीज़र</b> की गैस, कम्प्रेसर, कूलिंग कॉइल और डिजिटल कंट्रोलर की रिपेयर होती है।', en: 'We repair <b>deep and chest freezers</b> for shops and homes: gas, compressor, cooling coil and digital controller.' },
      probs: [
        { hi: 'कूलिंग नहीं / गैस', en: 'Not cooling / gas', k: ['cool', 'ठंडा', 'gas', 'गैस'], v: 'Deep Freezer - Gas Charging & Leakage Fix',
          info: { hi: 'दुकान का फ्रीज़र रुकना नुकसान कराता है, इसलिए हम <b>जल्दी विज़िट</b> करके लीक और गैस ठीक करते हैं।', en: 'A stopped shop freezer costs you money, so we visit <b>quickly</b> and fix the leak and gas.' } },
        { hi: 'कम्प्रेसर', en: 'Compressor', k: ['compressor', 'कम्प्रेसर'], v: 'Deep Freezer - Compressor Replacement',
          info: { hi: 'कम्प्रेसर की जाँच और ज़रूरत पर <b>जेन्युइन रिप्लेसमेंट</b> किया जाता है।', en: 'Compressor testing and <b>genuine replacement</b> when needed.' } },
        { hi: 'कंट्रोलर / थर्मोस्टैट', en: 'Controller / thermostat', k: ['controller', 'thermostat', 'थर्मोस्टैट', 'digital'], v: 'Deep Freezer - Digital Controller / Thermostat Repair',
          info: { hi: 'डिजिटल कंट्रोलर और थर्मोस्टैट की टेस्टिंग व रिपेयर।', en: 'Digital controller and thermostat testing and repair.' } }
      ]
    },
    microwave: {
      icon: '🍿', page: 'microwave-repair.html', hi: 'माइक्रोवेव', en: 'Microwave',
      words: ['microwave', 'माइक्रोवेव', 'magnetron', 'मैग्नेट्रोन', 'oven', 'ओवन'],
      intro: { hi: 'माइक्रोवेव में <b>गर्म न होना, स्पार्किंग, टचपैड और टर्नटेबल</b> की दिक्कतें ठीक होती हैं, और <b>मैग्नेट्रोन की जाँच/रिप्लेसमेंट</b> भी।', en: 'We fix microwaves that are <b>not heating, sparking, with touchpad or turntable faults</b>, plus <b>magnetron testing and replacement</b>.' },
      probs: [
        { hi: 'गर्म नहीं कर रहा', en: 'Not heating', k: ['heat', 'garam', 'गर्म', 'magnetron'], v: 'Microwave - Not Heating / Magnetron Issue',
          info: { hi: 'चालू होकर भी खाना गर्म न हो तो आमतौर पर <b>मैग्नेट्रोन</b> की जाँच की जाती है।', en: 'If it runs but does not heat, the <b>magnetron</b> is usually tested first.' } },
        { hi: 'स्पार्किंग / जलना', en: 'Sparking / burning', k: ['spark', 'जल', 'burn', 'चिंगारी'], v: 'Microwave - Sparking / Cavity Burning Repair',
          info: { hi: 'स्पार्किंग सुरक्षा का मामला है, इसे इस्तेमाल न करें। हम कैविटी और वेवगाइड की रिपेयर करते हैं।', en: 'Sparking is a safety issue; please stop using it. We repair the cavity and waveguide.' } },
        { hi: 'टचपैड / डिस्प्ले', en: 'Touchpad / display', k: ['touch', 'display', 'pcb', 'button'], v: 'Microwave - Touchpad / Display / PCB Fault',
          info: { hi: 'टचपैड, डिस्प्ले और PCB फॉल्ट की रिपेयर।', en: 'Touchpad, display and PCB fault repair.' } },
        { hi: 'प्लेट नहीं घूम रही', en: 'Tray not rotating', k: ['tray', 'plate', 'turntable', 'घूम'], v: 'Microwave - Turntable Motor / Tray Not Rotating',
          info: { hi: 'टर्नटेबल मोटर और कपलिंग की जाँच व बदलाव।', en: 'Turntable motor and coupling check and replacement.' } }
      ]
    },
    ro: {
      icon: '🚰', page: 'ro-water-purifier.html', hi: 'RO वॉटर प्यूरीफायर', en: 'RO Water Purifier',
      words: ['ro', 'आरओ', 'purifier', 'प्यूरीफायर', 'water purifier', 'aquaguard', 'filter', 'फिल्टर'],
      intro: { hi: 'RO में <b>फिल्टर/मेम्ब्रेन बदलना, पंप और लीकेज</b> की सर्विस होती है ताकि पानी साफ़ और स्वादिष्ट रहे।', en: 'For RO we do <b>filter / membrane change, pump and leakage</b> service so your water stays clean and tasty.' },
      probs: [
        { hi: 'फिल्टर / मेम्ब्रेन सर्विस', en: 'Filter / membrane service', k: ['filter', 'membrane', 'फिल्टर', 'service', 'सर्विस', 'taste'], v: 'RO Water Purifier - Filter / Membrane Change & Service',
          info: { hi: 'सही समय पर फिल्टर-मेम्ब्रेन बदलने से पानी की क्वालिटी बनी रहती है।', en: 'Changing filters and membrane on time keeps water quality high.' } },
        { hi: 'पंप / लीकेज / पानी नहीं', en: 'Pump / leak / no water', k: ['pump', 'leak', 'पंप', 'no water'], v: 'RO Water Purifier - Pump / Leakage / No Water Repair',
          info: { hi: 'पानी न आना या लीकेज: पंप, पाइप और वाल्व की जाँच व रिपेयर।', en: 'No water or leakage: pump, pipe and valve checked and repaired.' } }
      ]
    },
    chimney: {
      icon: '💨', page: 'kitchen-chimney.html', hi: 'किचन चिमनी', en: 'Kitchen Chimney',
      words: ['chimney', 'चिमनी'],
      intro: { hi: 'किचन चिमनी की <b>मोटर/सक्शन रिपेयर और डीप क्लीनिंग</b> होती है।', en: 'We do <b>motor / suction repair and deep cleaning</b> of kitchen chimneys.' },
      probs: [
        { hi: 'सक्शन / मोटर', en: 'Suction / motor', k: ['suction', 'motor', 'मोटर'], v: 'Kitchen Chimney - Motor / Suction Repair',
          info: { hi: 'कमज़ोर सक्शन या मोटर की आवाज़ की जाँच और रिपेयर।', en: 'Weak suction or motor noise tested and repaired.' } },
        { hi: 'डीप क्लीनिंग / ऑटो-क्लीन', en: 'Deep cleaning / auto-clean', k: ['clean', 'सफाई', 'auto'], v: 'Kitchen Chimney - Deep Cleaning & Auto-Clean Fault',
          info: { hi: 'तेल-चिकनाई की डीप क्लीनिंग और ऑटो-क्लीन फॉल्ट की रिपेयर।', en: 'Deep cleaning of oil and grease and auto-clean fault repair.' } }
      ]
    },
    tv: {
      icon: '📺', page: 'led-tv-repair.html', hi: 'LED TV रिपेयर', en: 'LED TV Repair',
      words: ['tv', 'टीवी', 'led', 'television'],
      intro: { hi: 'LED TV में <b>पैनल, बैकलाइट, पावर बोर्ड और HDMI</b> की दिक्कतें ठीक होती हैं।', en: 'We fix LED TVs with <b>panel, backlight, power board and HDMI</b> problems.' },
      probs: [
        { hi: 'डिस्प्ले नहीं / पावर', en: 'No display / power', k: ['display', 'power', 'hdmi', 'on nahi'], v: 'LED TV - Power Board / No Display / HDMI Fault',
          info: { hi: 'पावर बोर्ड, डिस्प्ले और HDMI फॉल्ट की जाँच व रिपेयर।', en: 'Power board, display and HDMI fault checking and repair.' } },
        { hi: 'पैनल / बैकलाइट', en: 'Panel / backlight', k: ['panel', 'backlight', 'lines', 'लाइन'], v: 'LED TV - Panel / Backlight Repair',
          info: { hi: 'बैकलाइट और पैनल की समस्या की जाँच करके रिपेयर।', en: 'Backlight and panel problems diagnosed and repaired.' } }
      ]
    },
    bulk: {
      icon: '🏢', page: 'bulk-ac-installation.html', hi: 'बल्क / कमर्शियल AC', en: 'Bulk / Commercial AC',
      words: ['bulk', 'commercial', 'कमर्शियल', 'बल्क', 'office', 'ऑफिस', 'showroom', 'hotel'],
      intro: { hi: 'ऑफिस, दुकान और बड़े प्रोजेक्ट के लिए <b>बल्क और कमर्शियल AC इंस्टॉलेशन</b> भी होता है।', en: 'We also do <b>bulk and commercial AC installation</b> for offices, shops and larger projects.' },
      probs: [
        { hi: 'बल्क इंस्टॉलेशन की जानकारी', en: 'Bulk installation enquiry', k: ['install'], v: 'AC Installation / Uninstallation Service',
          info: { hi: 'आपकी ज़रूरत सुनकर हमारी टीम साइट विज़िट के साथ सही अनुमान देगी।', en: 'Our team will understand your requirement and give a proper estimate after a site visit.' } }
      ]
    },
    other: {
      icon: '🛠️', page: 'services.html', hi: 'दूसरी सर्विस', en: 'Other service',
      words: [],
      intro: { hi: 'हम <b>16+ सर्विस</b> देते हैं। आप जो उपकरण ठीक कराना चाहते हैं उसका नाम बताइए।', en: 'We offer <b>16+ services</b>. Tell me which appliance you need fixed.' },
      probs: [
        { hi: 'दूसरा उपकरण', en: 'Other appliance', k: [], v: 'Other Home Appliance Repair', info: { hi: 'ठीक है, हमारी टीम आपकी बात सुनकर सही गाइड करेगी।', en: 'Sure, our team will listen and guide you correctly.' } }
      ]
    }
  };
  var MAIN = ['ac', 'fridge', 'washing', 'geyser', 'freezer', 'microwave', 'ro', 'chimney', 'tv', 'bulk'];

  /* ---------------- qualifying questions (AC / Fridge / Washing / Microwave) ---------------- */
  var QUAL = {
    ac: { q: { hi: 'आपका AC किस टाइप का है? 👇', en: 'What type of AC is it? 👇' },
      opts: [{ hi: 'Split AC', en: 'Split AC', v: 'Split AC' }, { hi: 'Window AC', en: 'Window AC', v: 'Window AC' }, { hi: 'Inverter AC', en: 'Inverter AC', v: 'Inverter AC' }] },
    fridge: { q: { hi: 'आपका फ्रिज किस टाइप का है? 👇', en: 'What type of fridge is it? 👇' },
      opts: [{ hi: 'सिंगल डोर', en: 'Single door', v: 'Single door' }, { hi: 'डबल डोर', en: 'Double door', v: 'Double door' }, { hi: 'साइड-बाय-साइड', en: 'Side-by-side', v: 'Side-by-side' }] },
    washing: { q: { hi: 'आपकी वॉशिंग मशीन कौन-सी है? 👇', en: 'Which washing machine do you have? 👇' },
      opts: [{ hi: 'टॉप लोड ऑटोमैटिक', en: 'Top load automatic', v: 'Top load automatic' }, { hi: 'फ्रंट लोड ऑटोमैटिक', en: 'Front load automatic', v: 'Front load automatic' }, { hi: 'सेमी-ऑटोमैटिक', en: 'Semi-automatic', v: 'Semi-automatic' }] },
    microwave: { q: { hi: 'आपका माइक्रोवेव किस टाइप का है? 👇', en: 'What type of microwave is it? 👇' },
      opts: [{ hi: 'सोलो', en: 'Solo', v: 'Solo' }, { hi: 'ग्रिल', en: 'Grill', v: 'Grill' }, { hi: 'कन्वेक्शन', en: 'Convection', v: 'Convection' }] }
  };
  var SINCE = [
    { hi: 'आज ही शुरू हुई', en: 'Started today', v: 'Started today' },
    { hi: '2-3 दिन से', en: 'Since 2-3 days', v: 'Since 2-3 days' },
    { hi: '1 हफ़्ते से ज़्यादा', en: 'More than a week', v: 'More than a week' },
    { hi: 'काफ़ी समय से', en: 'For a long time', v: 'For a long time' }
  ];
  var WHY = {
    ac: { hi: 'AC की गैस या कॉइल की दिक्कत में देर करने से <b>कम्प्रेसर पर लोड</b> बढ़ता है और बड़ा खर्च हो सकता है, इसलिए जल्दी जाँच कराना समझदारी है।', en: 'Delaying an AC gas or coil problem puts <b>extra load on the compressor</b> and can lead to a bigger bill, so an early check is the smart move.' },
    fridge: { hi: 'फ्रिज की कूलिंग कम होने पर <b>खाना और दूध खराब</b> हो सकता है, इसलिए जल्दी जाँच कराना ठीक रहता है।', en: 'When a fridge cools less, <b>food and milk can spoil</b>, so getting it checked early is wise.' },
    washing: { hi: 'आवाज़ या वाइब्रेशन को अनदेखा करने पर <b>बेयरिंग और ड्रम</b> को ज़्यादा नुकसान हो सकता है, इसलिए शुरू में ही जाँच कराना बेहतर है।', en: 'Ignoring noise or vibration can damage the <b>bearing and drum</b> further, so checking early is better.' },
    microwave: { hi: 'माइक्रोवेव की स्पार्किंग या गर्म न होने की दिक्कत में <b>सुरक्षा</b> भी मायने रखती है, इसलिए इसे सही जाँच के बाद ही इस्तेमाल करें।', en: 'With a sparking or non-heating microwave, <b>safety</b> matters too, so use it again only after a proper check.' }
  };

  /* ---------------- state ---------------- */
  var S = { step: 'idle', appl: null, prob: null, type: '', since: '', name: '', phone: '', area: '', intent: 'book',
            info: 0, sent: false, open: false, busy: false, nudges: 0, cust: 0, lastLen: 0, partial: false, pend: null };
  var LOG = [];
  var root, panel, body, chipsBox, input, form, launcher, tip, ctaRow, nudgeT, flushT, tipN = 0, tipT;

  /* ---------------- helpers ---------------- */
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function plain(h) { var d = document.createElement('div'); d.innerHTML = String(h).replace(/<br\s*\/?>/gi, ' | '); return (d.textContent || '').replace(/\s+/g, ' ').trim(); }
  function scrollDown() { body.scrollTop = body.scrollHeight; }
  function fireCall() { try { if (typeof window.gtag === 'function') window.gtag('event', 'conversion', CONFIG.conversion); } catch (e) {} }
  function tokens(s) { return s.toLowerCase().split(/[^\p{L}\p{M}\p{N}]+/u).filter(Boolean); }
  function hasAny(text, toks, list) {
    for (var i = 0; i < list.length; i++) {
      var w = list[i];
      if (w.indexOf(' ') > -1 || w.indexOf('.') > -1) { if (text.indexOf(w) > -1) return true; }
      else if (toks.indexOf(w) > -1) return true;
      else if (w.length > 4 && text.indexOf(w) > -1) return true;
    }
    return false;
  }
  function cleanPhone(s) {
    var d = String(s).replace(/\D/g, '');
    if (d.length === 12 && d.indexOf('91') === 0) d = d.slice(2);
    if (d.length === 11 && d.charAt(0) === '0') d = d.slice(1);
    return /^[6-9]\d{9}$/.test(d) ? d : '';
  }
  function stamp() {
    try { return new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit', hour12: true }); }
    catch (e) { return new Date().toISOString(); }
  }
  function logPush(who, text) { LOG.push('[' + stamp() + '] ' + who + ': ' + text); }
  function waLink() {
    var a = S.appl ? APPL[S.appl] : null;
    var m = 'Hello H A S Royal Cool Service, I need service in Prayagraj.';
    if (S.prob && a) m += ' Service: ' + S.prob.v + '.';
    else if (a) m += ' Service: ' + a.en + '.';
    if (S.name) m += ' Name: ' + S.name + '.';
    if (S.area) m += ' Area: ' + S.area + '.';
    return 'https://wa.me/' + CONFIG.wa + '?text=' + encodeURIComponent(m);
  }
  function bookLink() {
    var u = 'booking.html', q = [];
    if (S.prob) q.push('service=' + encodeURIComponent(S.prob.v));
    if (S.area) q.push('area=' + encodeURIComponent(S.area));
    return q.length ? u + '?' + q.join('&') : u;
  }

  /* ---------------- EMAIL: booking + lead + full chat history (Web3Forms) ---------------- */
  var PKEY = 'has_ai_pending';
  function readQ() { try { return JSON.parse(localStorage.getItem(PKEY) || '[]') || []; } catch (e) { return []; } }
  function writeQ(a) { try { localStorage.setItem(PKEY, JSON.stringify(a.slice(-6))); } catch (e) {} }
  function queue(item) { var a = readQ().filter(function (x) { return x.id !== item.id; }); a.push(item); writeQ(a); }
  function unqueue(id) { writeQ(readQ().filter(function (x) { return x.id !== id; })); }

  /* Bilkul booking form (js/main.js) jaisa: multipart FormData, Web3Forms, HTTP 200 = success */
  function post(data, keep) {
    var fd = new FormData();
    Object.keys(data).forEach(function (k) { fd.append(k, data[k]); });
    return fetch(CONFIG.endpoint, { method: 'POST', body: fd, keepalive: !!keep }).then(function (r) {
      return r.text().then(function (txt) {
        var j = null; try { j = JSON.parse(txt); } catch (e) {}
        var ok = r.status === 200 && (!j || j.success !== false);
        if (!ok) { try { console.error('[AI assistant] Web3Forms rejected the email:', r.status, txt.slice(0, 300)); } catch (e2) {} }
        return ok;
      });
    });
  }
  function makePayload(kind) {
    var a = S.appl ? APPL[S.appl] : null;
    var service = S.prob ? S.prob.v : (a ? a.en : 'Other Home Appliance Repair');
    var who = S.name || 'Customer';
    if (kind === 'booking' || kind === 'lead') {
      /* SAME fields as the website booking form: access_key, subject, from_name, service, name, phone, area */
      return {
        access_key: CONFIG.accessKey,
        subject: (kind === 'booking' ? (S.intent === 'callback' ? 'Callback Request' : 'New Service Booking') : 'New Lead (booking not finished)') + ' - H A S Royal Cool Service (AI Chat)',
        from_name: 'H A S Royal Cool Service Website',
        service: service + (S.type ? ' [' + S.type + ']' : ''),
        name: S.name || '-', phone: S.phone || '-', area: S.area || 'Not given yet'
      };
    }
    var head = [
      S.sent ? 'CHAT HISTORY (booking already received)' : 'CHAT HISTORY (customer did not finish booking)',
      'Name: ' + (S.name || '-'),
      'Mobile: ' + (S.phone || '-'),
      'Area: ' + (S.area || '-'),
      'Appliance: ' + (a ? a.en : '-'),
      'Problem: ' + (S.prob ? S.prob.v : '-'),
      'Model type: ' + (S.type || '-'),
      'Problem since: ' + (S.since || '-'),
      'Request: ' + (S.intent === 'callback' ? 'Wants a call from you' : 'Booking visit'),
      'Chat language: ' + (lang === 'hi' ? 'Hindi' : 'English'),
      'Page: ' + location.pathname,
      'Time (IST): ' + stamp()
    ].join('\n');
    var msg = head + '\n\n----- FULL CHAT HISTORY (AI and customer) -----\n' + LOG.join('\n');
    if (msg.length > 9000) msg = head + '\n\n----- CHAT HISTORY (older part trimmed) -----\n...' + msg.slice(-(9000 - head.length - 80));
    return {
      access_key: CONFIG.accessKey,
      subject: 'Chat History - ' + who + (S.phone ? ' - ' + S.phone : '') + ' - H A S Royal Cool Service (AI Chat)',
      from_name: 'H A S Royal Cool Service Website',
      service: service, name: S.name || '-', phone: S.phone || '-', area: S.area || '-',
      message: msg
    };
  }
  function attempt(item, keep, cb, n) {
    n = n || 0;
    function fin(ok) {
      if (ok) { unqueue(item.id); if (cb) cb(true); }
      else if (n < 1 && !keep) { setTimeout(function () { attempt(item, keep, cb, 1); }, 2500); }
      else { queue(item); if (cb) cb(false); }
    }
    post(item.d, keep).then(fin).catch(function () { fin(false); });
  }
  function dispatch(kind, keep, cb) {
    var item = { id: Date.now() + '-' + Math.random().toString(36).slice(2, 7), d: makePayload(kind) };
    S.lastLen = LOG.length;
    if (kind === 'booking') S.pend = item;
    if (keep) queue(item);          /* page band hone par bhi agli visit me chala jayega */
    attempt(item, keep, cb);
  }
  function flushChat(keep) {
    clearTimeout(flushT);
    if (S.cust < 2 || LOG.length <= S.lastLen) return;
    dispatch('transcript', keep);
  }
  function scheduleFlush(ms) { clearTimeout(flushT); flushT = setTimeout(function () { flushChat(false); }, ms); }
  function flushPending() {
    readQ().forEach(function (it) { post(it.d, false).then(function (ok) { if (ok) unqueue(it.id); }).catch(function () {}); });
  }

  /* ---------------- language ---------------- */
  function uiText() {
    panel.querySelector('.has-ai-lang').textContent = lang === 'hi' ? 'EN' : 'हिं';
    panel.querySelector('.has-ai-ht small').textContent = chosen ? t('H A S Royal Cool Service · ऑनलाइन', 'H A S Royal Cool Service · Online') : 'H A S Royal Cool Service · Online · ऑनलाइन';
    input.placeholder = chosen ? t('अपनी बात लिखिए…', 'Type your message…') : 'Type / लिखिए…';
  }
  function setLang(l, silent) {
    lang = l; chosen = true;
    try { sessionStorage.setItem('has_ai_lang', l); } catch (e) {}
    uiText();
    if (!silent) greet();
  }

  /* ---------------- UI building ---------------- */
  var TIPS = [
    ['नमस्ते! 👋', 'क्या ज़रूरत है? फ्रिज, वॉशिंग मशीन, माइक्रोवेव या AC?'],
    ['Hello! 👋', 'Need help with Fridge, Washing Machine, Microwave or AC?'],
    ['हेलो! 🙏', 'फ्रिज / वॉशिंग मशीन ख़राब है? मुझसे पूछिए'],
    ['Hi there! 🙏', 'Fridge or washing machine not working? Ask me']
  ];
  function showTip() {
    if (S.open) return;
    try { if (sessionStorage.getItem('has_ai_tip')) return; } catch (e) {}
    if (tipN >= 8) return;
    var m = TIPS[tipN % TIPS.length]; tipN++;
    tip.querySelector('.tm').innerHTML = '<b>' + m[0] + '</b> ' + m[1];
    tip.classList.add('show');
    tipT = setTimeout(function () { tip.classList.remove('show'); tipT = setTimeout(showTip, 9000); }, 7000);
  }

  function build() {
    root = el('div', 'has-ai');
    launcher = el('button', 'has-ai-launcher');
    launcher.type = 'button';
    launcher.setAttribute('aria-label', 'Open AI assistant chat');
    launcher.innerHTML = '<span class="has-ai-ring"></span><span class="has-ai-face"><img src="' + CONFIG.avatar + '" alt="AI Assistant ' + CONFIG.name + '" width="64" height="64" decoding="async"></span><span class="has-ai-dot"></span><span class="has-ai-badge">AI</span>';
    tip = el('div', 'has-ai-tip');
    tip.innerHTML = '<span class="tm"></span><span class="x" aria-hidden="true">×</span>';

    panel = el('section', 'has-ai-panel');
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'AI Assistant');
    panel.hidden = true;
    panel.innerHTML =
      '<header class="has-ai-head">' +
        '<span class="has-ai-hface"><img src="' + CONFIG.avatar + '" alt="" width="46" height="46"><i></i></span>' +
        '<span class="has-ai-ht"><b>' + CONFIG.name + ' · AI Assistant</b><small></small></span>' +
        '<button type="button" class="has-ai-lang" aria-label="Language">EN</button>' +
        '<button type="button" class="has-ai-close" aria-label="Close chat">×</button>' +
      '</header>' +
      '<div class="has-ai-body" aria-live="polite"></div>' +
      '<div class="has-ai-chips"></div>' +
      '<form class="has-ai-form" autocomplete="off"><input type="text" name="q" enterkeyhint="send" maxlength="300"><button type="submit" aria-label="Send">➤</button></form>' +
      '<div class="has-ai-cta"></div>';

    root.appendChild(tip); root.appendChild(launcher); root.appendChild(panel);
    document.body.appendChild(root);

    body = panel.querySelector('.has-ai-body');
    chipsBox = panel.querySelector('.has-ai-chips');
    form = panel.querySelector('.has-ai-form');
    input = form.querySelector('input');
    ctaRow = panel.querySelector('.has-ai-cta');
    uiText();
    renderCta();

    launcher.addEventListener('click', toggle);
    tip.addEventListener('click', function () { openPanel(); });
    panel.querySelector('.has-ai-close').addEventListener('click', closePanel);
    panel.querySelector('.has-ai-lang').addEventListener('click', function () {
      /* chat history nahi mitti: sirf bhasha badalti hai, baat wahin se aage */
      setLang(lang === 'hi' ? 'en' : 'hi', true);
      renderCta();
      say([t('ठीक है, अब हिंदी में बात करते हैं 🙂 बताइए, क्या नीड है?', 'Sure, let us continue in English 🙂 What do you need?')], S.step === 'idle' ? mainChips() : null);
      if (S.step !== 'idle') say([t('जहाँ थे वहीं से आगे बढ़ते हैं 👇', 'Let us continue where we were 👇'), stepAsk()]);
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = input.value.trim(); if (!v || S.busy) return;
      input.value = ''; userSay(v); handle(v);
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && S.open) closePanel(); });
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') flushChat(true); });
    window.addEventListener('pagehide', function () { flushChat(true); });

    tip.querySelector('.x').addEventListener('click', function (e) { e.stopPropagation(); clearTimeout(tipT); tip.classList.remove('show'); try { sessionStorage.setItem('has_ai_tip', '1'); } catch (er) {} });
    tipT = setTimeout(showTip, 3500);
    setTimeout(flushPending, 3000);
  }

  function renderCta() {
    ctaRow.innerHTML = '';
    var c = el('a', 'c', '📞 Call Now'); c.href = 'tel:' + CONFIG.phone; c.addEventListener('click', fireCall);
    var b = el('a', 'b', '📅 Book Now'); b.href = bookLink();
    var w = el('a', 'w', 'WhatsApp'); w.href = waLink(); w.target = '_blank'; w.rel = 'noopener noreferrer';
    ctaRow.appendChild(c); ctaRow.appendChild(b); ctaRow.appendChild(w);
  }

  function openPanel() {
    S.open = true; panel.hidden = false; root.classList.add('open');
    clearTimeout(tipT); tip.classList.remove('show'); try { sessionStorage.setItem('has_ai_tip', '1'); } catch (e) {}
    if (window.matchMedia('(max-width:860px)').matches) document.documentElement.classList.add('has-ai-lock');
    if (!LOG.length) (chosen ? greet : greetLang)();
    resetNudge();
    setTimeout(function () { scrollDown(); }, 50);
  }
  function closePanel() {
    S.open = false; panel.hidden = true; root.classList.remove('open'); document.documentElement.classList.remove('has-ai-lock');
    clearTimeout(nudgeT); flushChat(false); launcher.focus();
  }
  function toggle() { S.open ? closePanel() : openPanel(); }

  /* ---------------- messaging ---------------- */
  function resetNudge() {
    clearTimeout(nudgeT);
    nudgeT = setTimeout(nudge, 35000);
    scheduleFlush(90000);
  }
  function stepAsk() {
    return { name: t('आपका <b>नाम</b> क्या है?', 'What is your <b>name</b>?'),
             phone: t('आपका <b>10 अंकों का मोबाइल नंबर</b>?', 'Your <b>10-digit mobile number</b>?'),
             area: t('आपका <b>एरिया</b>?', 'Your <b>area</b>?') }[S.step] || '';
  }
  function nudge() {
    if (!S.open || S.busy || S.nudges >= 3) return;
    S.nudges++;
    if (S.step === 'name' || S.step === 'phone' || S.step === 'area') {
      say([t('बस एक छोटी-सी जानकारी बाकी है 🙂 ' + stepAsk() + ' चाहें तो सीधे <b>📞 Call Now</b> भी दबा सकते हैं।', 'Just one small detail left 🙂 ' + stepAsk() + ' Or simply tap <b>📞 Call Now</b>.')]);
    } else if (S.step === 'idle' && !S.sent) {
      say([t('हेलो 👋 / Hi 👋 क्या नीड है? <b>फ्रिज, वॉशिंग मशीन, माइक्रोवेव</b> या <b>AC</b>? बताइए, मैं यहीं हूँ। / Tell me what you need, I am right here.', 'Hi 👋 / हेलो 👋 What do you need? <b>Fridge, washing machine, microwave</b> or <b>AC</b>? Tell me, I am right here. / बताइए, मैं यहीं हूँ।')], mainChips());
    }
    nudgeT = setTimeout(nudge, 40000);
  }
  function userSay(text) {
    var m = el('div', 'has-ai-msg u'); m.textContent = text; body.appendChild(m);
    logPush('Customer', text); S.cust++; chipsBox.innerHTML = ''; scrollDown(); resetNudge();
  }
  function botSay(html, delay, cb) {
    S.busy = true;
    var ty = el('div', 'has-ai-msg b has-ai-typing', '<i></i><i></i><i></i>'); body.appendChild(ty); scrollDown();
    setTimeout(function () {
      ty.className = 'has-ai-msg b'; ty.innerHTML = html;
      logPush('AI (' + CONFIG.name + ')', plain(html)); S.busy = false; scrollDown(); resetNudge();
      if (cb) cb();
    }, delay == null ? 650 : delay);
  }
  function say(list, chips) {
    var i = 0;
    (function next() {
      if (i >= list.length) { if (chips) setChips(chips); return; }
      var h = list[i++]; botSay(h, 450 + Math.min(900, h.length * 6), next);
    })();
  }
  function setChips(arr) {
    chipsBox.innerHTML = '';
    arr.forEach(function (c) {
      var b = el('button', 'has-ai-chip' + (c.cls ? ' ' + c.cls : ''), c.label); b.type = 'button';
      b.addEventListener('click', function () { if (S.busy) return; userSay(plain(c.label)); c.go(); });
      chipsBox.appendChild(b);
    });
    scrollDown();
  }

  /* ---------------- conversation flow ---------------- */
  function mainChips() {
    return [
      { label: '🧊 ' + t('फ्रिज', 'Fridge'), go: function () { pickAppl('fridge'); } },
      { label: '🧺 ' + t('वॉशिंग मशीन', 'Washing machine'), go: function () { pickAppl('washing'); } },
      { label: '🍿 ' + t('माइक्रोवेव', 'Microwave'), go: function () { pickAppl('microwave'); } },
      { label: '❄️ ' + t('AC सर्विस', 'AC service'), go: function () { pickAppl('ac'); } },
      { label: '🛠️ ' + t('दूसरी सर्विस', 'Other services'), go: showMore },
      { label: '💰 ' + t('रेट / चार्ज', 'Charges'), go: function () { answer('price'); } },
      { label: '📝 ' + t('अभी बुकिंग करनी है', 'Book now'), cls: 'hot', go: function () { startLead('book'); } }
    ];
  }
  function greetLang() {
    say([
      'नमस्ते! 🙏 / Hello! 🙏<br>मैं <b>' + CONFIG.name + '</b> हूँ, H A S Royal Cool Service की <b>AI असिस्टेंट</b>। / I am <b>' + CONFIG.name + '</b>, the <b>AI assistant</b> of H A S Royal Cool Service.',
      'आप किस भाषा में बात करना चाहेंगे? / Which language would you like to chat in? 👇'
    ], [
      { label: '🇮🇳 हिंदी में बात करें', go: function () { setLang('hi'); } },
      { label: '🇬🇧 Chat in English', go: function () { setLang('en'); } }
    ]);
  }
  function greet() {
    say([
      t('प्रयागराज में <b>फ्रिज, वॉशिंग मशीन, माइक्रोवेव, AC, गीजर, डीप फ्रीज़र</b> और बहुत कुछ की रिपेयर, <b>उसी दिन घर पर</b>। 🎁 पहली बुकिंग पर <b>₹100 OFF</b>।<br>बताइए, किस उपकरण में दिक्कत है?', 'We repair <b>fridges, washing machines, microwaves, ACs, geysers, deep freezers</b> and more across Prayagraj, <b>same day at your doorstep</b>. 🎁 <b>Rs 100 OFF</b> on your first booking.<br>Which appliance is giving trouble?')
    ], mainChips());
  }
  function showMore() {
    say([t('ये सभी सर्विस उपलब्ध हैं, जिसमें चाहिए उसे चुनिए 👇', 'All of these are available, pick the one you need 👇')], [
      { label: APPL.geyser.icon + ' ' + t(APPL.geyser.hi, APPL.geyser.en), go: function () { pickAppl('geyser'); } },
      { label: APPL.freezer.icon + ' ' + t(APPL.freezer.hi, APPL.freezer.en), go: function () { pickAppl('freezer'); } },
      { label: APPL.ro.icon + ' ' + t(APPL.ro.hi, APPL.ro.en), go: function () { pickAppl('ro'); } },
      { label: APPL.chimney.icon + ' ' + t(APPL.chimney.hi, APPL.chimney.en), go: function () { pickAppl('chimney'); } },
      { label: APPL.tv.icon + ' ' + t(APPL.tv.hi, APPL.tv.en), go: function () { pickAppl('tv'); } },
      { label: APPL.bulk.icon + ' ' + t(APPL.bulk.hi, APPL.bulk.en), go: function () { pickAppl('bulk'); } },
      { label: '🛠️ ' + t('कुछ और', 'Something else'), go: function () { pickAppl('other'); } }
    ]);
  }

  function pickAppl(key) {
    S.appl = key; S.prob = null; S.type = ''; S.since = ''; renderCta();
    var a = APPL[key];
    var chips = a.probs.map(function (p) { return { label: t(p.hi, p.en), go: function () { pickProb(p); } }; });
    if (key !== 'other' && key !== 'bulk') chips.push({ label: '❓ ' + t('पता नहीं / कुछ और', 'Not sure / other'), go: function () { pickProb({ hi: 'पता नहीं', en: 'Not sure', v: 'Other Home Appliance Repair', info: { hi: 'कोई बात नहीं! हमारा टेक्नीशियन घर आकर <b>सही वजह ढूँढ़ेगा</b> और काम शुरू करने से पहले अनुमान बताएगा।', en: 'No problem! Our technician will visit, <b>find the real cause</b> and give an estimate before starting.' } }); } });
    say([a.intro[lang], t('इसमें क्या दिक्कत आ रही है? 👇 (आप अपने शब्दों में लिख भी सकते हैं)', 'What exactly is the problem? 👇 (you can also type it in your own words)')], chips);
  }

  function hotChip() { return { label: '✅ ' + t('अभी बुकिंग करो', 'Book now'), cls: 'hot', go: function () { startLead('book'); } }; }

  function pickProb(p) {
    S.prob = p; S.info++; renderCta();
    var q = QUAL[S.appl];
    if (q && !S.type) {
      var chips = q.opts.map(function (o) { return { label: t(o.hi, o.en), go: function () { S.type = o.v; askSince(); } }; });
      chips.push(hotChip());
      say([p.info[lang], q.q[lang]], chips);
    } else {
      say([p.info[lang]], null);
      setTimeout(pitch, 1100 + p.info[lang].length * 6);
    }
  }
  function askSince() {
    var chips = SINCE.map(function (o) { return { label: t(o.hi, o.en), go: function () { S.since = o.v; pitch(); } }; });
    chips.push(hotChip());
    say([t('समझ गई 👍 और ये दिक्कत <b>कब से</b> है?', 'Got it 👍 And <b>since when</b> has this problem been there?')], chips);
  }
  function pitch() {
    var a = APPL[S.appl], w = WHY[S.appl];
    var what = (S.type ? S.type + ' ' : '') + a.en;
    var summary = t('ठीक है, आपका <b>' + esc(what) + '</b>: <b>' + esc(S.prob.hi) + '</b>' + (S.since ? ' (' + esc(S.since) + ')' : '') + '। यह हम रोज़ ठीक करते हैं।', 'Alright, your <b>' + esc(what) + '</b>: <b>' + esc(S.prob.en) + '</b>' + (S.since ? ' (' + esc(S.since) + ')' : '') + '. We fix this every day.');
    var list = [summary + (w ? '<br>' + w[lang] : '')];
    list.push(t('✅ <b>काम शुरू करने से पहले अनुमान</b>, आपकी हाँ के बाद ही काम, कोई हिडन चार्ज नहीं<br>✅ <b>जेन्युइन पार्ट्स</b> और सर्विस वारंटी, 10+ साल का अनुभव<br>✅ <b>उसी दिन विज़िट</b>, बुकिंग के 5 मिनट में कॉलबैक<br>🎁 पहली बुकिंग पर <b>₹100 OFF</b>', '✅ <b>Estimate before work starts</b>, work only after your approval, no hidden charges<br>✅ <b>Genuine parts</b> and service warranty, 10+ years of experience<br>✅ <b>Same-day visit</b>, callback within 5 minutes of booking<br>🎁 <b>Rs 100 OFF</b> on your first booking'));
    list.push(t('क्या मैं अभी आपकी बुकिंग दर्ज कर दूँ? बस 3 जानकारी चाहिए: <b>नाम, मोबाइल नंबर और एरिया</b>। या आप चाहें तो हमारा टेक्नीशियन पहले आपसे फ़ोन पर बात कर लेगा।', 'Shall I register your booking now? I only need 3 details: <b>name, mobile number and area</b>. Or, if you prefer, our technician can first talk to you on the phone.'));
    say(list, [
      hotChip(),
      { label: '📞 ' + t('टेक्नीशियन मुझे कॉल करे', 'Technician should call me'), go: function () { startLead('callback'); } },
      { label: '❓ ' + t('पहले कुछ पूछना है', 'I have a question'), go: askMore }
    ]);
  }
  function askMore() {
    say([t('ज़रूर, पूछिए! आप ये भी पूछ सकते हैं 👇', 'Sure, ask away! You can also try 👇')], [
      { label: '💰 ' + t('चार्ज कितना लगेगा?', 'What will it cost?'), go: function () { answer('price'); } },
      { label: '⏱️ ' + t('कब तक आएंगे?', 'How soon can you come?'), go: function () { answer('time'); } },
      { label: '🛡️ ' + t('वारंटी मिलेगी?', 'Is there warranty?'), go: function () { answer('warranty'); } },
      { label: '📍 ' + t('मेरे एरिया में आते हैं?', 'Do you cover my area?'), go: function () { answer('area'); } }
    ]);
  }
  function callNow() {
    say([t('बिल्कुल! नीचे <b>📞 Call Now</b> दबाइए, कॉल सीधे हमारी टीम को लगेगी। असली इंसान उठाता है, कोई कॉल सेंटर नहीं। 😊', 'Of course! Tap <b>📞 Call Now</b> below, it rings our team directly. A real person answers, no call centre. 😊')], [
      { label: '📝 ' + t('या मैं बुकिंग दर्ज कर दूँ', 'Or let me register the booking'), cls: 'hot', go: function () { startLead('book'); } }
    ]);
  }

  /* ---- lead capture ---- */
  function startLead(intent) {
    S.intent = intent || 'book';
    if (S.sent) { say([t('आपकी बुकिंग पहले ही दर्ज हो चुकी है ✅ टीम जल्द कॉल करेगी। कोई और बात बतानी हो तो यहीं लिख दीजिए, मैं टीम तक पहुँचा दूँगी।', 'Your booking is already registered ✅ the team will call soon. If you want to add anything, type it here and I will pass it on.')]); return; }
    if (!S.appl) { say([t('ज़रूर! पहले बताइए किस उपकरण की सर्विस चाहिए? 👇', 'Sure! First tell me which appliance needs service 👇')], mainChips()); return; }
    if (!S.prob) S.prob = APPL[S.appl].probs[0];
    S.step = 'name';
    say([S.intent === 'callback' ? t('बिल्कुल 🙌 हमारा टेक्नीशियन आपको कॉल करेगा। आपका <b>नाम</b> क्या है?', 'Of course 🙌 our technician will call you. What is your <b>name</b>?') : t('बहुत बढ़िया! 🙌 आपका <b>नाम</b> क्या है?', 'Great! 🙌 What is your <b>name</b>?')]);
    setTimeout(function () { input.focus(); }, 1500);
  }
  function leadStep(v) {
    if (S.step === 'name') {
      var n = v.replace(/[^\p{L}\p{M}\s.]/gu, '').trim();
      if (n.length < 2) { say([t('कृपया अपना नाम लिखिए 🙂', 'Please type your name 🙂')]); return; }
      S.name = n.slice(0, 40); S.step = 'phone';
      say([t('धन्यवाद <b>' + esc(S.name) + '</b> जी! 😊 अब अपना <b>10 अंकों का मोबाइल नंबर</b> लिखिए, ताकि टेक्नीशियन आपको कॉल कर सके।', 'Thank you <b>' + esc(S.name) + '</b>! 😊 Now please type your <b>10-digit mobile number</b> so the technician can call you.')]);
    } else if (S.step === 'phone') {
      var p = cleanPhone(v);
      if (!p) { say([t('नंबर सही नहीं लग रहा। कृपया <b>10 अंकों का मोबाइल नंबर</b> लिखिए (जैसे 9876543210)।', 'That number does not look right. Please type a <b>10-digit mobile number</b> (e.g. 9876543210).')]); return; }
      S.phone = p; S.step = 'area';
      /* number milte hi turant email: customer beech me chhod de tab bhi aapko number mil jaye */
      if (!S.partial) { S.partial = true; setTimeout(function () { if (!S.sent) dispatch('lead', false); }, 300); }
      say([t('बस आख़िरी जानकारी: आप <b>प्रयागराज के किस एरिया</b> में हैं?', 'Last detail: which <b>area of Prayagraj</b> are you in?')],
        AREAS.map(function (a) { return { label: '📍 ' + a, go: function () { S.step = 'area'; leadStep(a); } }; }));
    } else if (S.step === 'area') {
      var ar = v.replace(/\s+/g, ' ').trim();
      if (ar.length < 2) { say([t('कृपया अपना एरिया लिखिए 🙂', 'Please type your area 🙂')]); return; }
      S.area = ar.slice(0, 60); S.step = 'sending'; renderCta(); submitLead();
    }
  }
  function submitLead() {
    S.busy = true;
    var ty = el('div', 'has-ai-msg b has-ai-typing', '<i></i><i></i><i></i>'); body.appendChild(ty); scrollDown();
    /* is baar tak ki poori chat history is email me jayegi */
    dispatch('booking', false, function (ok) {
      ty.remove(); S.busy = false;
      if (ok) success(); else failure();
    });
  }
  function success() {
    S.sent = true; S.step = 'done';
    var call = S.intent === 'callback';
    say([
      t('🎉 <b>' + (call ? 'कॉलबैक रिक्वेस्ट' : 'बुकिंग') + ' दर्ज हो गई, ' + esc(S.name) + ' जी!</b><br>📱 ' + esc(S.phone) + ' · 📍 ' + esc(S.area) + '<br>🔧 ' + esc(S.prob.v), '🎉 <b>' + (call ? 'Callback request' : 'Booking') + ' registered, ' + esc(S.name) + '!</b><br>📱 ' + esc(S.phone) + ' · 📍 ' + esc(S.area) + '<br>🔧 ' + esc(S.prob.v)),
      t('हमारी टीम <b>5 मिनट में आपको कॉल करेगी</b> और विज़िट का समय तय करेगी। 🎁 आपकी पहली बुकिंग पर <b>₹100 OFF</b> लागू रहेगा।', 'Our team will <b>call you within 5 minutes</b> to confirm the visit time. 🎁 Your <b>Rs 100 OFF</b> first-booking offer applies.'),
      t('चाहें तो अपने <b>ब्रांड/मॉडल या दिक्कत की और जानकारी</b> यहीं लिख दीजिए, टेक्नीशियन को पहले से पता रहेगा। जल्दी हो तो नीचे <b>📞 Call Now</b> दबाइए।', 'If you like, type your <b>brand / model or more details about the fault</b> here so the technician knows in advance. In a hurry? Tap <b>📞 Call Now</b> below.')
    ], [
      { label: '💬 ' + t('WhatsApp पर भी भेजें', 'Also send on WhatsApp'), go: function () { window.open(waLink(), '_blank', 'noopener'); } },
      { label: '➕ ' + t('दूसरी सर्विस पूछें', 'Ask about another service'), go: function () { S.appl = null; S.prob = null; S.step = 'done'; showMore(); } }
    ]);
    dispatch('transcript', false);   /* booking ke turant baad poori chat history ki alag email */
  }
  function failure() {
    S.step = 'idle';
    say([t('😔 नेटवर्क की वजह से अभी बुकिंग भेज नहीं पाई। कृपया दोबारा कोशिश कीजिए या नीचे <b>📞 Call Now</b> / <b>WhatsApp</b> दबाइए।', '😔 I could not send the booking right now because of a network problem. Please try again, or tap <b>📞 Call Now</b> / <b>WhatsApp</b> below.')], [
      { label: '🔁 ' + t('दोबारा कोशिश करें', 'Try again'), cls: 'hot', go: function () {
        S.step = 'sending'; S.busy = true;
        var ty = el('div', 'has-ai-msg b has-ai-typing', '<i></i><i></i><i></i>'); body.appendChild(ty); scrollDown();
        attempt(S.pend, false, function (ok) { ty.remove(); S.busy = false; if (ok) success(); else failure(); });
      } },
      { label: '💬 WhatsApp', go: function () { window.open(waLink(), '_blank', 'noopener'); } }
    ]);
  }

  /* ---- Q&A ---- */
  var QA = {
    price: {
      hi: '💰 हर रिपेयर में <b>पहले जाँच और अनुमान (estimate)</b> बताया जाता है और आपकी हाँ के बाद ही काम शुरू होता है। <b>कोई हिडन चार्ज नहीं</b>। सही रेट उपकरण और खराबी देखकर ही तय होता है, इसलिए फोन पर अंदाज़ा लगाने से बेहतर है कि टेक्नीशियन देखकर बताए। 🎁 पहली बुकिंग पर <b>₹100 OFF</b>।',
      en: '💰 Every repair starts with a <b>diagnosis and an estimate</b>, and work begins only after you agree. <b>No hidden charges</b>. The exact rate depends on the appliance and fault, so it is best that the technician checks and tells you. 🎁 <b>Rs 100 OFF</b> on your first booking.'
    },
    costly: {
      hi: '😊 आपकी बात समझ सकती हूँ। हमारा तरीका सीधा है: <b>पहले जाँच, फिर अनुमान, और आपकी हाँ के बाद ही काम</b>। अगर अनुमान ठीक न लगे तो आप मना कर सकते हैं। साथ में <b>जेन्युइन पार्ट्स और वारंटी</b> मिलती है, ताकि वही दिक्कत बार-बार न आए। 🎁 पहली बुकिंग पर <b>₹100 OFF</b>।',
      en: '😊 I understand. Our approach is simple: <b>diagnosis first, then an estimate, and work only after you agree</b>. If the estimate does not suit you, you can say no. You also get <b>genuine parts and warranty</b>, so the same fault does not keep coming back. 🎁 <b>Rs 100 OFF</b> on your first booking.'
    },
    later: {
      hi: '👍 कोई जल्दबाज़ी नहीं, आराम से सोचिए। बस इतना ध्यान रखिए कि दिक्कत जितनी जल्दी देखी जाए, अक्सर खर्च उतना कम रहता है। चाहें तो हमारा टेक्नीशियन पहले <b>फ़ोन पर बात</b> करके आपके सवाल दूर कर सकता है।',
      en: '👍 No rush, take your time. Just keep in mind that the earlier a fault is checked, the lower the cost usually is. If you like, our technician can first <b>talk to you on the phone</b> and answer your questions.'
    },
    time: {
      hi: '⏱️ हम <b>24 घंटे खुले</b> हैं और ज़्यादातर उपकरणों की <b>उसी दिन विज़िट</b> करते हैं। बुकिंग के <b>5 मिनट में कॉलबैक</b> मिलता है।',
      en: '⏱️ We are <b>open 24 hours</b> and do <b>same-day visits</b> for most appliances. You get a <b>callback within 5 minutes</b> of booking.'
    },
    warranty: {
      hi: '🛡️ हम सिर्फ़ <b>जेन्युइन ब्रांडेड पार्ट्स</b> लगाते हैं और हर रिपेयर पर <b>सर्विस वारंटी</b> मिलती है। हमें <b>10+ साल</b> का अनुभव है।',
      en: '🛡️ We use only <b>genuine branded parts</b> and every repair carries a <b>service warranty</b>. We have <b>10+ years</b> of experience.'
    },
    area: {
      hi: '📍 हम पूरे प्रयागराज (इलाहाबाद) में सेवा देते हैं: <b>Civil Lines, Katra, Naini, Teliyarganj, Dhoomanganj, Chowk, Jhusi, Allenganj, Colonelganj, Georgetown, Muthiganj, Lukerganj</b> और आसपास के सभी इलाके।',
      en: '📍 We serve all of Prayagraj (Allahabad): <b>Civil Lines, Katra, Naini, Teliyarganj, Dhoomanganj, Chowk, Jhusi, Allenganj, Colonelganj, Georgetown, Muthiganj, Lukerganj</b> and nearby areas.'
    },
    who: {
      hi: '🏠 <b>H A S Royal Cool Service</b> प्रयागराज की <b>10+ साल पुरानी</b> लोकल सर्विस है। 16+ सर्विस, जेन्युइन पार्ट्स, साफ़ काम और ईमानदार सलाह। कॉल पर असली इंसान उठाता है।',
      en: '🏠 <b>H A S Royal Cool Service</b> is a <b>10+ year-old</b> local Prayagraj service. 16+ services, genuine parts, clean work and honest advice. A real person answers calls.'
    },
    contact: {
      hi: '📞 बात करने के लिए नीचे <b>Call Now</b> या <b>WhatsApp</b> दबाइए।',
      en: '📞 To talk, tap <b>Call Now</b> or <b>WhatsApp</b> below.'
    },
    brands: {
      hi: '🔧 हम <b>सभी प्रमुख ब्रांड</b> के उपकरण ठीक करते हैं, 10+ साल के अनुभव के साथ।',
      en: '🔧 We repair <b>all major brands</b>, backed by 10+ years of hands-on experience.'
    },
    thanks: {
      hi: 'आपका स्वागत है! 😊 कुछ और जानना हो तो पूछिए, या अभी बुकिंग कर दूँ?',
      en: 'You are welcome! 😊 Ask me anything else, or shall I book it now?'
    },
    hello: {
      hi: 'नमस्ते! 🙏 बताइए, <b>फ्रिज, वॉशिंग मशीन, माइक्रोवेव</b> या <b>AC</b>, किसमें दिक्कत है?',
      en: 'Hello! 🙏 Tell me, is it your <b>fridge, washing machine, microwave</b> or <b>AC</b>?'
    }
  };
  function answer(key) {
    S.info++;
    var chips = [];
    if (S.step === 'idle' && !S.sent) {
      if (!S.appl) chips.push({ label: '🛠️ ' + t('सर्विस चुनें', 'Choose service'), go: function () { say([t('बताइए, किस उपकरण की सर्विस चाहिए? 👇', 'Which appliance do you need serviced? 👇')], mainChips()); } });
      chips.push({ label: '✅ ' + t('बुकिंग करो', 'Book it'), cls: 'hot', go: function () { startLead('book'); } });
      chips.push({ label: '📞 ' + t('टेक्नीशियन मुझे कॉल करे', 'Technician should call me'), go: function () { startLead('callback'); } });
      chips.push({ label: '📲 ' + t('सीधे कॉल करूँ', 'Call directly'), go: callNow });
    }
    say([QA[key][lang]], chips);
  }

  /* ---- free text understanding ---- */
  function detectAppl(text, toks) {
    var best = null;
    for (var i = 0; i < MAIN.length; i++) { if (hasAny(text, toks, APPL[MAIN[i]].words)) { best = MAIN[i]; break; } }
    if (hasAny(text, toks, ['freezer', 'फ्रीजर', 'फ्रीज़र'])) best = 'freezer';
    if (hasAny(text, toks, ['microwave', 'माइक्रोवेव'])) best = 'microwave';
    if (hasAny(text, toks, ['washing', 'वॉशिंग', 'वाशिंग'])) best = 'washing';
    if (hasAny(text, toks, ['chimney', 'चिमनी'])) best = 'chimney';
    return best;
  }
  function detectProb(key, text, toks) {
    var ps = APPL[key].probs;
    for (var i = 0; i < ps.length; i++) { if (ps[i].k.length && hasAny(text, toks, ps[i].k)) return ps[i]; }
    return null;
  }
  function detectIntent(text, toks) {
    if (hasAny(text, toks, ['mehnga', 'mehenga', 'mahanga', 'expensive', 'costly', 'cheaper', 'sasta', 'सस्ता', 'महंगा', 'मंहगा', 'महँगा', 'discount', 'डिस्काउंट', 'कम करो', 'kam karo'])) return 'costly';
    if (hasAny(text, toks, ['later', 'baad', 'baadme', 'sochunga', 'sochenge', 'dekhta', 'बाद', 'सोच', 'सोचकर', 'सोचूंगा', 'सोचूँगा', 'देखता', 'think about'])) return 'later';
    if (hasAny(text, toks, ['price', 'rate', 'cost', 'charge', 'charges', 'kharcha', 'kitna', 'kitne', 'paisa', 'paise', 'रेट', 'चार्ज', 'कितना', 'कितने', 'खर्च', 'खर्चा', 'पैसे', 'दाम', 'कीमत', 'फीस'])) return 'price';
    if (hasAny(text, toks, ['time', 'when', 'today', 'aaj', 'kab', 'kitni der', 'urgent', 'jaldi', 'टाइम', 'कब', 'आज', 'कितनी देर', 'जल्दी', 'अभी', 'तुरंत', 'same day', 'timing'])) return 'time';
    if (hasAny(text, toks, ['warranty', 'guarantee', 'वारंटी', 'गारंटी'])) return 'warranty';
    if (hasAny(text, toks, ['area', 'location', 'address', 'where', 'kahan', 'jagah', 'एरिया', 'इलाका', 'इलाके', 'कहाँ', 'कहां', 'पता', 'जगह', 'naini', 'katra', 'jhusi', 'civil', 'allenganj', 'teliyarganj', 'prayagraj', 'allahabad', 'प्रयागराज', 'इलाहाबाद', 'नैनी', 'झूसी', 'कटरा'])) return 'area';
    if (hasAny(text, toks, ['brand', 'company', 'lg', 'samsung', 'voltas', 'daikin', 'whirlpool', 'godrej', 'haier', 'bluestar', 'hitachi', 'ब्रांड', 'कंपनी'])) return 'brands';
    if (hasAny(text, toks, ['contact', 'number', 'phone', 'call', 'email', 'mail', 'whatsapp', 'नंबर', 'फोन', 'कॉल', 'संपर्क', 'ईमेल', 'व्हाट्सएप'])) return 'contact';
    if (hasAny(text, toks, ['who', 'about', 'trust', 'real', 'fake', 'kaun', 'भरोसा', 'कौन', 'विश्वास', 'experience', 'अनुभव'])) return 'who';
    if (hasAny(text, toks, ['thanks', 'thank', 'thankyou', 'shukriya', 'dhanyavad', 'धन्यवाद', 'शुक्रिया', 'थैंक्स', 'ok', 'okay'])) return 'thanks';
    if (hasAny(text, toks, ['hi', 'hello', 'hey', 'namaste', 'नमस्ते', 'हेलो', 'हैलो', 'हाय', 'नमस्कार'])) return 'hello';
    return null;
  }
  function handle(raw) {
    var text = raw.toLowerCase(), toks = tokens(raw);
    /* bhasha abhi nahi chuni: customer ne jis script me likha usi me jawab */
    if (!chosen) setLang(/[\u0900-\u097F]/.test(raw) ? 'hi' : 'en', true);

    if (S.step === 'name' || S.step === 'phone' || S.step === 'area') {
      if (hasAny(text, toks, ['cancel', 'stop', 'रुको', 'नहीं चाहिए', 'छोड़ो', 'rehne do'])) {
        S.step = 'idle'; say([t('कोई बात नहीं 🙂 जब भी ज़रूरत हो मैं यहीं हूँ। आप सीधे <b>Call Now</b> भी कर सकते हैं।', 'No problem 🙂 I am here whenever you need me. You can also tap <b>Call Now</b>.')], mainChips()); return;
      }
      if (S.step === 'phone' && cleanPhone(raw)) { leadStep(raw); return; }
      if (S.step !== 'phone' || !/\d{4,}/.test(raw)) {
        var qi = detectIntent(text, toks);
        if (qi && ['price', 'costly', 'later', 'time', 'warranty', 'brands', 'who', 'contact'].indexOf(qi) > -1 && raw.split(/\s+/).length > 1) {
          S.info++;
          say([QA[qi][lang], t('अब बुकिंग पूरी करते हैं 👇', 'Now let us finish your booking 👇'), stepAsk()]);
          return;
        }
      }
      leadStep(raw); return;
    }
    if (S.step === 'sending') return;

    /* booking ke baad customer jo bhi likhe wo note hoga aur email me chala jayega */
    if (S.sent) {
      var itx = detectIntent(text, toks);
      if (itx && ['price', 'costly', 'time', 'warranty', 'brands', 'who', 'area', 'contact'].indexOf(itx) > -1) { answer(itx); return; }
      say([t('✅ नोट कर लिया, मैं ये जानकारी टेक्नीशियन तक पहुँचा रही हूँ। कुछ और बताना हो तो लिख दीजिए 🙂', '✅ Noted, I am passing this on to the technician. Type anything else you want to add 🙂')]);
      scheduleFlush(20000); return;
    }

    var ph = cleanPhone(raw.replace(/[^\d+]/g, ''));
    if (ph && /\d{10}/.test(raw.replace(/\D/g, '')) && !S.sent) {
      S.phone = ph;
      if (!S.appl) { say([t('नंबर मिल गया ✅ किस उपकरण की सर्विस चाहिए? 👇', 'Got your number ✅ Which appliance needs service? 👇')], mainChips()); return; }
      S.step = 'name'; if (!S.prob) S.prob = APPL[S.appl].probs[0];
      say([t('नंबर मिल गया ✅ आपका <b>नाम</b> क्या है?', 'Got your number ✅ What is your <b>name</b>?')]); return;
    }
    if (hasAny(text, toks, ['book', 'booking', 'बुक', 'बुकिंग', 'appointment', 'visit', 'बुलाओ', 'भेजो', 'आ जाओ', 'चाहिए']) && !detectAppl(text, toks)) { startLead('book'); return; }

    var a = detectAppl(text, toks);
    if (a) {
      if (a === 'bulk' || a === 'other') { pickAppl(a); return; }
      var pr = detectProb(a, text, toks);
      var qi2 = detectIntent(text, toks);
      var qa2 = (qi2 && ['price', 'costly', 'time', 'warranty', 'brands'].indexOf(qi2) > -1) ? qi2 : null;
      if (pr) {
        S.appl = a; S.type = ''; S.since = '';
        if (qa2) { S.info++; botSay(QA[qa2][lang], 700, function () { pickProb(pr); }); }
        else pickProb(pr);
        return;
      }
      if (qa2) { S.info++; botSay(QA[qa2][lang], 700, function () { pickAppl(a); }); return; }
      pickAppl(a); return;
    }
    if (S.appl) {
      var pr2 = detectProb(S.appl, text, toks);
      if (pr2) { pickProb(pr2); return; }
    }
    var it = detectIntent(text, toks);
    if (it) { answer(it); return; }

    S.info++;
    /* appliance chuna ja chuka hai aur customer apne shabdon me samasya likh raha hai: samajhkar booking ki taraf le jao */
    if (S.appl && S.appl !== 'other') {
      if (!S.prob) S.prob = { hi: 'आपकी बताई दिक्कत', en: 'Problem described by customer', v: APPL[S.appl].en + ' - ' + raw.slice(0, 80), info: { hi: '', en: '' } };
      say([t('समझ गई 🙂 आपकी बात मैंने नोट कर ली है और टेक्नीशियन तक पहुँचा दूँगी। इसकी सही वजह मौके पर जाँच करके ही पता चलती है, और <b>काम शुरू करने से पहले अनुमान</b> बताया जाता है।', 'Understood 🙂 I have noted what you said and will pass it on to the technician. The exact cause is found only by an on-site check, and you get an <b>estimate before work starts</b>.')]);
      setTimeout(function () { if (!S.sent && S.step === 'idle') pitch(); }, 1800);
      return;
    }
    say([t('समझ गई 🙂 मैं आपकी मदद के लिए सही टीम तक पहुँचा सकती हूँ। बताइए <b>फ्रिज, वॉशिंग मशीन, माइक्रोवेव</b> या <b>AC</b>, किसमें दिक्कत है? या अपना <b>मोबाइल नंबर</b> लिख दीजिए, हम 5 मिनट में कॉल करेंगे। 📞', 'Got it 🙂 I can connect you to the right team. Tell me, is it the <b>fridge, washing machine, microwave</b> or <b>AC</b>? Or type your <b>mobile number</b> and we will call within 5 minutes. 📞')], mainChips());
  }

  /* ---------------- boot ---------------- */
  function boot() { if (document.querySelector('.has-ai')) return; build(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
