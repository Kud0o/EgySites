/* ===== TOURIST PLACES DATA (BILINGUAL) ===== */
const places = [
  {
    id: 1,
    image: 'images/places/pyramids.png',
    en: {
      title: 'The Great Pyramids of Giza',
      shortDesc: 'The last surviving wonder of the ancient world, standing proudly for over 4,500 years on the Giza Plateau.',
      fullDesc: 'The Great Pyramids of Giza are perhaps the most iconic monuments in all of human history. Built during the Fourth Dynasty of the Old Kingdom, these colossal structures served as tombs for the pharaohs Khufu, Khafre, and Menkaure. The Great Pyramid of Khufu, originally standing at 146.6 meters, was the tallest man-made structure in the world for over 3,800 years. Constructed with an estimated 2.3 million limestone blocks, each weighing an average of 2.5 tons, the precision of their engineering continues to astound architects and engineers to this day. The pyramids are aligned with remarkable accuracy to the cardinal points and the stars of Orion\'s Belt.',
      location: 'Giza, Cairo',
      bestTime: 'October to April — cooler weather, clear skies',
      entryInfo: 'Open daily from 8:00 AM to 5:00 PM. Separate tickets for the pyramid interiors.',
      highlights: ['Marvel at the Great Pyramid of Khufu — the largest of the three', 'Explore the interior chambers and Grand Gallery', 'Watch the spectacular Sound & Light show at evening', 'Ride a camel along the panoramic desert ridge', 'Visit the Solar Boat Museum nearby']
    },
    ar: {
      title: 'أهرامات الجيزة العظيمة',
      shortDesc: 'آخر عجائب الدنيا السبع الباقية، تقف شامخة منذ أكثر من 4500 عام على هضبة الجيزة.',
      fullDesc: 'تُعد أهرامات الجيزة من أكثر المعالم الأثرية شهرة في تاريخ البشرية. بُنيت خلال الأسرة الرابعة من عصر الدولة القديمة، وكانت بمثابة مقابر للفراعنة خوفو وخفرع ومنقرع. كان الهرم الأكبر (هرم خوفو) يبلغ ارتفاعه الأصلي 146.6 مترًا، وظل أطول بناء صنعه الإنسان لأكثر من 3800 عام. بُني من حوالي 2.3 مليون كتلة حجرية من الحجر الجيري، يزن كل منها في المتوسط 2.5 طن. دقة هندستها لا تزال تُبهر المعماريين والمهندسين حتى يومنا هذا.',
      location: 'الجيزة، القاهرة',
      bestTime: 'أكتوبر إلى أبريل — طقس معتدل وسماء صافية',
      entryInfo: 'مفتوح يوميًا من 8:00 صباحًا حتى 5:00 مساءً. تذاكر منفصلة لدخول الأهرامات من الداخل.',
      highlights: ['استمتع بمشاهدة هرم خوفو الأكبر', 'استكشف الغرف الداخلية والرواق الكبير', 'شاهد عرض الصوت والضوء المبهر مساءً', 'اركب الجمال على طول التلال الصحراوية', 'قم بزيارة متحف مركب الشمس القريب']
    },
    badge: { en: 'Wonder of the World', ar: 'إحدى عجائب الدنيا' },
    hotels: [
      {
        name: { en: 'Marriott Mena House, Cairo', ar: 'ماريوت مينا هاوس' },
        stars: 5,
        rating: 4.6,
        ratingCount: 14128,
        address: { en: '6 Pyramids Road, Al Haram, Giza 12556', ar: '6 طريق الأهرامات، الهرم، الجيزة 12556' },
        phone: '+20 2 33773222',
        features: {
          en: ['Direct pyramid view', 'Swimming pool', 'Multiple fine dining restaurants', 'Iconic 19th-century heritage property', 'Royal gardens'],
          ar: ['إطلالة مباشرة على الأهرامات', 'حمام سباحة', 'مطاعم فاخرة متعددة', 'موقع أيقوني تاريخي منذ القرن 19', 'حدائق ملكية']
        }
      },
      {
        name: { en: 'Best View Pyramids Hotel', ar: 'بيست فيو بيراميدز هوتيل' },
        stars: 3,
        rating: 4.3,
        ratingCount: 2332,
        address: { en: '13 Gamal Abdel Nasser St, Nazlet El Semman, Giza', ar: '13 شارع جمال عبد الناصر، نزلة السمان، الهرم، الجيزة' },
        phone: '+20 2 37719971',
        features: {
          en: ['Rooftop restaurant with stunning pyramid views', 'Jacuzzi rooms', '5-minute walk to the Pyramids', 'Pyramid sunrise & sunset views', 'Outstanding staff'],
          ar: ['مطعم سطح بإطلالة مذهلة على الأهرامات', 'غرف بجاكوزي', '5 دقائق مشياً من موقع الأهرامات', 'إشراق وغروب الشمس على الأهرامات', 'طاقم متميز']
        }
      },
      {
        name: { en: 'Yamour Pyramids View', ar: 'يامور بيراميدز فيو' },
        stars: 3,
        rating: 4.8,
        ratingCount: 31,
        address: { en: '18 Abu El Hol El Siyahi St, Nazlet El Semman, Giza', ar: '18 شارع أبو الهول السياحي، نزلة السمان، الهرم، الجيزة' },
        phone: '+20 10 05010954',
        features: {
          en: ['Clearest unobstructed pyramid view', 'Rooftop breakfast directly facing pyramids', 'Exceptional reception staff', 'Peaceful & comfortable', 'Close to markets & restaurants'],
          ar: ['أوضح إطلالة على الأهرامات بدون عوائق', 'إفطار على السطح أمام الأهرامات مباشرة', 'طاقم استقبال متميز جداً', 'هادئ ومريح', 'قريب من الأسواق والمطاعم']
        }
      }
    ]
  },
  {
    id: 2,
    image: 'images/places/sphinx.png',
    en: {
      title: 'The Great Sphinx',
      shortDesc: 'The legendary limestone guardian with the body of a lion and the head of a pharaoh.',
      fullDesc: 'The Great Sphinx of Giza is a monumental limestone statue of a mythical creature with the body of a lion and the head of a human, believed to represent Pharaoh Khafre. Carved from a single ridge of bedrock, it measures 73 meters long and 20 meters high, making it one of the largest and oldest monumental sculptures in the world. The Sphinx has captivated travelers, scholars, and adventurers for millennia. Its mysterious smile and weathered features have inspired countless legends about hidden chambers and ancient prophecies. The Dream Stele of Thutmose IV, placed between the Sphinx\'s paws, tells the tale of a prince who was promised the throne if he cleared the sand from the Sphinx.',
      location: 'Giza Plateau, Cairo',
      bestTime: 'November to March — mild temperatures, perfect for outdoor visits',
      entryInfo: 'Included with Giza complex ticket. Best viewed during golden hour.',
      highlights: ['Stand before the enigmatic face of the Sphinx', 'Learn about the Dream Stele of Thutmose IV', 'Photograph the Sphinx with the pyramids behind', 'Discover theories about its original painted appearance', 'Explore the Sphinx Temple ruins nearby']
    },
    ar: {
      title: 'أبو الهول',
      shortDesc: 'الحارس الأسطوري من الحجر الجيري بجسم أسد ورأس فرعون.',
      fullDesc: 'أبو الهول هو تمثال ضخم من الحجر الجيري لمخلوق أسطوري بجسم أسد ورأس إنسان، يُعتقد أنه يمثل الفرعون خفرع. نُحت من صخرة واحدة من الأساس الصخري، ويبلغ طوله 73 مترًا وارتفاعه 20 مترًا، مما يجعله من أكبر وأقدم المنحوتات الأثرية في العالم. أسرت ابتسامته الغامضة وملامحه المتآكلة المسافرين والعلماء والمغامرين لآلاف السنين. لوحة الحلم لتحتمس الرابع الموجودة بين قدمي أبي الهول تروي قصة أمير وُعد بالعرش إذا أزال الرمال عن التمثال.',
      location: 'هضبة الجيزة، القاهرة',
      bestTime: 'نوفمبر إلى مارس — درجات حرارة معتدلة مثالية للزيارة',
      entryInfo: 'مشمول مع تذكرة مجمع الجيزة. يُفضل زيارته وقت الغروب.',
      highlights: ['قف أمام الوجه الغامض لأبي الهول', 'تعرف على لوحة حلم تحتمس الرابع', 'التقط صورًا لأبي الهول مع الأهرامات خلفه', 'اكتشف نظريات عن مظهره الأصلي الملون', 'استكشف أطلال معبد أبي الهول القريب']
    },
    badge: { en: 'Iconic Landmark', ar: 'معلم أيقوني' },
    hotels: [
      {
        name: { en: 'Marriott Mena House, Cairo', ar: 'ماريوت مينا هاوس' },
        stars: 5,
        rating: 4.6,
        ratingCount: 14128,
        address: { en: '6 Pyramids Road, Al Haram, Giza 12556', ar: '6 طريق الأهرامات، الهرم، الجيزة 12556' },
        phone: '+20 2 33773222',
        features: {
          en: ['Closest luxury hotel to the Sphinx & Pyramids', 'Swimming pool', 'Fine dining restaurants', 'Prestigious historic heritage', 'Near Sound & Light show'],
          ar: ['أقرب الفنادق الفاخرة لأبو الهول والأهرامات', 'حمام سباحة', 'مطاعم راقية', 'إرث تاريخي فاخر', 'قريب من عرض الصوت والضوء']
        }
      },
      {
        name: { en: 'Pyramids Valley Boutique Hotel', ar: 'بيراميدز فالي بوتيك هوتيل' },
        stars: 3,
        rating: 4.1,
        ratingCount: 296,
        address: { en: '25 Abu El Hool El Siyahi St, Nazlet El Semman, Giza', ar: '25 شارع أبو الهول السياحي، نزلة السمان، الهرم، الجيزة' },
        phone: '+20 2 37730057',
        features: {
          en: ['Rooftop restaurant overlooking Sphinx & Pyramids', 'Varied Egyptian & international menu', 'Safe & quiet location', 'Clean comfortable rooms', 'Reliable taxi service'],
          ar: ['مطعم سطح بإطلالة على الأهرامات وأبو الهول', 'طعام مصري وعالمي متنوع', 'موقع آمن وهادئ', 'غرف نظيفة ومريحة', 'خدمة تاكسي موثوقة']
        }
      },
      {
        name: { en: 'Four Seasons Hotel Cairo at The First Residence', ar: 'فور سيزونز القاهرة — فيرست ريزيدنس' },
        stars: 5,
        rating: 4.7,
        ratingCount: 10130,
        address: { en: '35 Giza St, Al Giza 12311', ar: '35 شارع الجيزة، الجيزة 12311' },
        phone: '+20 2 35671600',
        features: {
          en: ['World-class 5-star luxury', 'Nile view', 'Full spa', 'Close to Pyramids & Grand Egyptian Museum', 'World-class service'],
          ar: ['5 نجوم فاخرة عالمية', 'إطلالة نيلية', 'سبا متكامل', 'قريب من الأهرامات والمتحف الكبير', 'خدمة استثنائية على مستوى عالمي']
        }
      }
    ]
  },
  {
    id: 3,
    image: 'images/places/luxor.png',
    en: {
      title: 'Luxor Temple',
      shortDesc: 'A majestic temple complex illuminated on the east bank of the Nile, dedicated to the rejuvenation of kingship.',
      fullDesc: 'Luxor Temple is a stunning ancient Egyptian temple complex located on the east bank of the Nile River in what was known as Thebes. Unlike most other temples in Egypt, Luxor Temple is not dedicated to a particular divinity or a deified king. Instead, it was dedicated to the rejuvenation of kingship and may have been where many pharaohs were crowned. It was largely built by Amenhotep III and Ramesses II around 1400 BCE. The temple features a grand colonnade, massive statues, and intricate reliefs that depict the Opet Festival. The Avenue of Sphinxes, a 2.7-kilometer road flanked by sphinx statues, once connected Luxor Temple to Karnak Temple.',
      location: 'Luxor, Upper Egypt',
      bestTime: 'October to April — comfortable evening visits with illumination',
      entryInfo: 'Open from 6:00 AM to 9:00 PM. Especially magical when lit at night.',
      highlights: ['Walk through the grand colonnade of Amenhotep III', 'Admire the colossal statues of Ramesses II', 'Experience the temple dramatically lit at night', 'Stroll along the restored Avenue of Sphinxes', 'See the ancient mosque built within the temple walls']
    },
    ar: {
      title: 'معبد الأقصر',
      shortDesc: 'مجمع معابد مهيب مُضاء على الضفة الشرقية للنيل، مكرّس لتجديد الملكية.',
      fullDesc: 'معبد الأقصر هو مجمع معابد مصري قديم مذهل يقع على الضفة الشرقية لنهر النيل فيما كان يُعرف بطيبة. على عكس معظم المعابد الأخرى في مصر، لم يُكرّس معبد الأقصر لمعبود معين أو ملك مؤله. بل كان مكرسًا لتجديد الملكية وربما كان المكان الذي تُوِّج فيه العديد من الفراعنة. بناه بشكل أساسي أمنحتب الثالث ورمسيس الثاني حوالي 1400 قبل الميلاد. يتميز المعبد بأعمدة ضخمة وتماثيل هائلة ونقوش معقدة تصور عيد الأوبت.',
      location: 'الأقصر، صعيد مصر',
      bestTime: 'أكتوبر إلى أبريل — زيارات مسائية مريحة مع الإضاءة',
      entryInfo: 'مفتوح من 6:00 صباحًا حتى 9:00 مساءً. ساحر بشكل خاص عند إضاءته ليلاً.',
      highlights: ['امشِ عبر الأعمدة الضخمة لأمنحتب الثالث', 'أعجب بتماثيل رمسيس الثاني الضخمة', 'استمتع بالمعبد المُضاء بشكل مذهل ليلاً', 'تنزه على طريق الكباش المُرمّم', 'شاهد المسجد القديم المبني داخل جدران المعبد']
    },
    badge: { en: 'UNESCO Heritage', ar: 'تراث اليونسكو' },
    hotels: [
      {
        name: { en: 'Sofitel Winter Palace Luxor', ar: 'سوفيتيل وينتر بالاس الأقصر' },
        stars: 5,
        rating: 4.8,
        ratingCount: 6202,
        address: { en: '17 Corniche El Nile, Luxor City 11432', ar: '17 كورنيش النيل، الأقصر 11432' },
        phone: '+20 95 2380422',
        features: {
          en: ['Historic palace since 1886', 'Luxurious royal gardens', 'Closest luxury hotel to Luxor Temple (walkable)', 'Nile view', 'World-class refined service'],
          ar: ['قصر تاريخي منذ 1886م', 'حدائق ملكية فاخرة', 'أقرب الفنادق الفاخرة لمعبد الأقصر مشياً', 'إطلالة نيلية', 'خدمة راقية عالمية المستوى']
        }
      },
      {
        name: { en: 'Steigenberger Nile Palace Luxor', ar: 'ستايغنبرغر نايل بالاس الأقصر' },
        stars: 5,
        rating: 4.6,
        ratingCount: 4125,
        address: { en: 'Khaled Ben El-Waleed Street, Luxor 85111', ar: 'شارع خالد بن الوليد، الأقصر 85111' },
        phone: '+20 95 2366999',
        features: {
          en: ['5 varied restaurants', 'Nile-view pool', 'Central Corniche location', 'Open 24 hours', 'Short walk to Luxor Temple'],
          ar: ['5 مطاعم متنوعة', 'حمام سباحة بإطلالة نيلية', 'موقع مركزي على الكورنيش', 'مفتوح 24 ساعة', 'قريب مشياً من معبد الأقصر']
        }
      },
      {
        name: { en: 'Nefertiti Hotel Luxor', ar: 'نفرتيتي هوتيل الأقصر' },
        stars: 3,
        rating: 4.3,
        ratingCount: 1377,
        address: { en: 'Temple Street, Luxor City 85951', ar: 'شارع المعبد، الأقصر 85951' },
        phone: '+20 10 00329991',
        features: {
          en: ['Located literally beside Luxor Temple', 'Rooftop restaurant with Nile & temple views', 'Affordable competitive prices', 'Hot air balloon tour services', 'Warm & friendly staff'],
          ar: ['يقع حرفياً بجوار معبد الأقصر', 'مطعم سطح بإطلالة على النيل والمعبد', 'أسعار مناسبة ومنافسة', 'خدمات رحلات البالون', 'طاقم دافئ وودود']
        }
      }
    ]
  },
  {
    id: 4,
    image: 'images/places/valley_kings.png',
    en: {
      title: 'Valley of the Kings',
      shortDesc: 'The sacred burial ground where pharaohs were laid to rest in elaborately decorated rock-cut tombs.',
      fullDesc: 'The Valley of the Kings is a valley in Egypt where, for a period of nearly 500 years from the 16th to 11th century BCE, rock-cut tombs were excavated for the pharaohs and powerful nobles of the New Kingdom. The valley is home to 63 known tombs and chambers, ranging in size from simple pits to elaborate complexes with over 120 chambers. The royal tombs are decorated with scenes from Egyptian mythology and give clues to the beliefs and funerary practices of the period. The most famous discovery was made in 1922 when Howard Carter found the nearly intact tomb of Tutankhamun, filled with golden artifacts that are now displayed in the Egyptian Museum.',
      location: 'West Bank, Luxor',
      bestTime: 'November to February — cooler morning temperatures for exploration',
      entryInfo: 'Open daily from 6:00 AM to 5:00 PM. Standard ticket covers 3 tombs.',
      highlights: ['Enter the tomb of Tutankhamun (KV62)', 'Explore the beautifully painted tomb of Ramesses VI', 'Marvel at the astronomical ceiling of Seti I\'s tomb', 'Learn about Howard Carter\'s legendary discovery', 'Take the tram ride through the desert valley']
    },
    ar: {
      title: 'وادي الملوك',
      shortDesc: 'أرض الدفن المقدسة حيث دُفن الفراعنة في مقابر منحوتة في الصخر ومزخرفة بشكل متقن.',
      fullDesc: 'وادي الملوك هو وادٍ في مصر حيث تم حفر مقابر منحوتة في الصخر للفراعنة والنبلاء الأقوياء في عصر الدولة الحديثة على مدى ما يقرب من 500 عام من القرن السادس عشر إلى الحادي عشر قبل الميلاد. يضم الوادي 63 مقبرة وغرفة معروفة. زُيّنت المقابر الملكية بمشاهد من الميثولوجيا المصرية. أشهر اكتشاف كان في عام 1922 عندما وجد هوارد كارتر مقبرة توت عنخ آمون شبه السليمة المليئة بالقطع الذهبية.',
      location: 'الضفة الغربية، الأقصر',
      bestTime: 'نوفمبر إلى فبراير — درجات حرارة صباحية أبرد للاستكشاف',
      entryInfo: 'مفتوح يوميًا من 6:00 صباحًا حتى 5:00 مساءً. التذكرة تشمل 3 مقابر.',
      highlights: ['ادخل مقبرة توت عنخ آمون (KV62)', 'استكشف مقبرة رمسيس السادس المزخرفة', 'تأمل السقف الفلكي لمقبرة سيتي الأول', 'تعرف على اكتشاف هوارد كارتر الأسطوري', 'استقل الترام عبر الوادي الصحراوي']
    },
    badge: { en: 'Royal Necropolis', ar: 'الجبّانة الملكية' },
    hotels: [
      {
        name: { en: 'Al Moudira Hotel', ar: 'المديرة هوتيل' },
        stars: 5,
        rating: 4.6,
        ratingCount: 392,
        address: { en: 'Al Qarna, West Bank, Luxor', ar: 'القرنة، الضفة الغربية، الأقصر' },
        phone: '+20 12 23251307',
        features: {
          en: ['West Bank — closest to archaeological sites', 'Organic farm-to-table dining', 'Lush luxury gardens', 'Full spa', 'Heated pool', 'Unique architecture'],
          ar: ['الضفة الغربية — أقرب للمواقع الأثرية', 'مزرعة عضوية farm-to-table', 'حدائق فاخرة فسيحة', 'سبا متكامل', 'مسبح مكيف ودافئ', 'طراز معماري فريد']
        }
      },
      {
        name: { en: 'Hilton Luxor Resort & Spa', ar: 'هيلتون الأقصر ريزورت وسبا' },
        stars: 5,
        rating: 4.6,
        ratingCount: 3278,
        address: { en: 'Karnak Area, Luxor 85954', ar: 'منطقة الكرنك، الأقصر 85954' },
        phone: '+20 95 2399999',
        features: {
          en: ['Direct Valley of the Kings view from balcony', 'Daily hot air balloons at sunrise', 'Multiple swimming pools', 'Full spa', 'Nile-front location'],
          ar: ['إطلالة مباشرة على وادي الملوك من الشرفة', 'مشاهدة البالون يطير كل صباح', 'حمامات سباحة متعددة', 'سبا متكامل', 'على ضفاف النيل']
        }
      },
      {
        name: { en: 'Jolie Ville Resort & Spa Kings Island Luxor', ar: 'جولي فيل ريزورت وسبا — كينغز آيلاند' },
        stars: 5,
        rating: 4.5,
        ratingCount: 3290,
        address: { en: 'Kings Island, Luxor', ar: 'جزيرة الكرنك، الأقصر' },
        phone: '+20 95 2274855',
        features: {
          en: ['Resort on a Nile island', 'Expansive peaceful gardens', 'Full spa', 'Excellent buffet', 'Daily shuttle to city & archaeological sites'],
          ar: ['منتجع على جزيرة وسط النيل', 'حدائق واسعة وهادئة', 'سبا كامل', 'بوفيه ممتاز', 'شاتل يومي للمدينة والمواقع الأثرية']
        }
      }
    ]
  },
  {
    id: 5,
    image: 'images/places/abu_simbel.png',
    en: {
      title: 'Abu Simbel Temples',
      shortDesc: 'The colossal rock-cut temples of Ramesses II, relocated in a monumental UNESCO rescue operation.',
      fullDesc: 'Abu Simbel is a historic site comprising two massive rock-cut temples in the village of Abu Simbel, Nubia, southern Egypt. The twin temples were originally carved out of the mountainside during the reign of Pharaoh Ramesses II in the 13th century BCE, as a lasting monument to himself and his queen Nefertari. The Great Temple features four colossal 20-meter statues of Ramesses II at the entrance. The temple is designed so that twice a year, on February 22 and October 22, sunlight illuminates the inner sanctuary and the statues of the divinities within. In the 1960s, the entire complex was relocated 65 meters higher to avoid flooding from the Aswan High Dam, in one of the greatest feats of archaeological engineering ever performed.',
      location: 'Aswan, Southern Egypt',
      bestTime: 'October 22 or February 22 — witness the Sun Festival alignment',
      entryInfo: 'Open daily from 5:00 AM to 6:00 PM. Sound & Light show available.',
      highlights: ['Stand before the four colossal statues of Ramesses II', 'Witness the Sun Festival illumination (Feb 22 & Oct 22)', 'Explore the smaller temple of Queen Nefertari', 'Learn about the incredible 1960s relocation project', 'Attend the Sound & Light show at sunset']
    },
    ar: {
      title: 'معابد أبو سمبل',
      shortDesc: 'المعابد الصخرية الضخمة لرمسيس الثاني، التي نُقلت في عملية إنقاذ يونسكو ضخمة.',
      fullDesc: 'أبو سمبل هو موقع تاريخي يضم معبدين ضخمين منحوتين في الصخر في قرية أبو سمبل بالنوبة جنوب مصر. نُحت المعبدان من جبل خلال عهد الفرعون رمسيس الثاني في القرن الثالث عشر قبل الميلاد. يحتوي المعبد الكبير على أربعة تماثيل ضخمة بارتفاع 20 مترًا لرمسيس الثاني. صُمم المعبد بحيث تضيء أشعة الشمس قدس الأقداس مرتين في السنة. في الستينيات، تم نقل المجمع بأكمله 65 مترًا للأعلى لتجنب الغمر من السد العالي في أسوان.',
      location: 'أسوان، جنوب مصر',
      bestTime: '22 أكتوبر أو 22 فبراير — لمشاهدة ظاهرة تعامد الشمس',
      entryInfo: 'مفتوح يوميًا من 5:00 صباحًا حتى 6:00 مساءً. عرض صوت وضوء متاح.',
      highlights: ['قف أمام التماثيل الأربعة الضخمة لرمسيس الثاني', 'شاهد ظاهرة تعامد الشمس (22 فبراير و22 أكتوبر)', 'استكشف المعبد الأصغر للملكة نفرتاري', 'تعرف على مشروع النقل المذهل في الستينيات', 'احضر عرض الصوت والضوء عند الغروب']
    },
    badge: { en: 'UNESCO Heritage', ar: 'تراث اليونسكو' },
    hotels: [
      {
        name: { en: 'Seti Abu Simbel Lake Resort', ar: 'سيتي أبو سمبل ليك ريزورت' },
        stars: 4,
        rating: 4.3,
        ratingCount: 1091,
        address: { en: 'Abu Simbel, Aswan Governorate 1211122', ar: 'أبو سمبل، محافظة أسوان 1211122' },
        phone: '+20 97 3400727',
        features: {
          en: ['Direct view of Lake Nasser', 'Swimming pool', 'Varied buffet', 'Very close to the temple', 'Colorful Nubian atmosphere'],
          ar: ['إطلالة مباشرة على بحيرة ناصر', 'حمام سباحة', 'بوفيه متنوع', 'قريب جداً من المعبد', 'أجواء نوبية ملونة']
        }
      },
      {
        name: { en: 'Azal Lagoons Resort Abu Simbel', ar: 'أزال لاغونز ريزورت' },
        stars: 5,
        rating: 4.5,
        ratingCount: 165,
        address: { en: 'Abu Simbel, Qesm El Wahat El Kharga, Aswan 82515', ar: 'أبو سمبل، قسم الواحات الخارجة، أسوان 82515' },
        phone: '+20 11 11343242',
        features: {
          en: ['Villas with private pools', 'Panoramic lake views', 'Sunrise boat trips', 'Spacious well-equipped rooms', 'Kitchenette in units'],
          ar: ['فيلات بحمامات سباحة خاصة', 'إطلالة بانورامية على البحيرة', 'رحلات قارب عند الفجر', 'غرف واسعة ومجهزة', 'مطبخ صغير في الوحدات']
        }
      },
      {
        name: { en: 'Kabara Nubian House & Restaurant', ar: 'كابارا النوبية' },
        stars: 3,
        rating: 4.7,
        ratingCount: 458,
        address: { en: 'Manshiet El Nuba District, Abu Simbel, Aswan', ar: 'حي منشية النوبة، أبو سمبل، أسوان' },
        phone: '+20 11 10656497',
        features: {
          en: ['Authentic Nubian style', 'Quiet spacious rooms', 'Traditional Nubian cuisine restaurant', 'Warm local hospitality', 'Near village center'],
          ar: ['طابع نوبي أصيل', 'غرف هادئة وواسعة', 'مطعم بأكلات نوبية تقليدية', 'ترحيب دافئ من السكان المحليين', 'بالقرب من مركز القرية']
        }
      }
    ]
  },
  {
    id: 6,
    image: 'images/places/karnak.png',
    en: {
      title: 'Karnak Temple Complex',
      shortDesc: 'The largest ancient religious complex on Earth, a breathtaking forest of towering columns and obelisks.',
      fullDesc: 'Karnak is the largest ancient religious site in the world, covering over 200 acres. It was built and expanded over a period of 1,500 years by approximately 30 pharaohs, beginning in the Middle Kingdom and continuing through the Ptolemaic period. The complex is a vast open-air museum and the largest ancient religious site in the world. The Great Hypostyle Hall is particularly awe-inspiring, containing 134 massive columns arranged in 16 rows, with the largest columns reaching 24 meters in height. The hall covers an area of 5,000 square meters — large enough to fit Notre-Dame Cathedral inside. Karnak was the most important place of worship in ancient Egypt, dedicated primarily to Amun-Ra, the king of the divinities.',
      location: 'Luxor, Upper Egypt',
      bestTime: 'October to March — ideal temperatures for extended exploration',
      entryInfo: 'Open from 6:00 AM to 5:30 PM. Allow 2-3 hours for a thorough visit.',
      highlights: ['Wander through the Great Hypostyle Hall\'s 134 columns', 'See the Sacred Lake where priests purified themselves', 'Admire the towering Obelisk of Hatshepsut', 'Explore the Avenue of Ram-Headed Sphinxes', 'Attend the Sound & Light show narrating 3,000 years of history']
    },
    ar: {
      title: 'مجمع معابد الكرنك',
      shortDesc: 'أكبر مجمع ديني قديم على وجه الأرض، غابة مذهلة من الأعمدة والمسلّات الشاهقة.',
      fullDesc: 'الكرنك هو أكبر موقع ديني قديم في العالم، يغطي أكثر من 200 فدان. بُني وتوسّع على مدار 1500 عام بواسطة حوالي 30 فرعونًا. القاعة ذات الأعمدة الكبرى مذهلة بشكل خاص، تحتوي على 134 عمودًا ضخمًا مرتبة في 16 صفًا، أطولها يصل إلى 24 مترًا. تغطي القاعة مساحة 5000 متر مربع — كبيرة بما يكفي لاحتواء كاتدرائية نوتردام بداخلها. كان الكرنك أهم مكان للعبادة في مصر القديمة، مكرسًا بشكل أساسي لآمون رع ملك الآلهة.',
      location: 'الأقصر، صعيد مصر',
      bestTime: 'أكتوبر إلى مارس — درجات حرارة مثالية للاستكشاف',
      entryInfo: 'مفتوح من 6:00 صباحًا حتى 5:30 مساءً. خصص 2-3 ساعات للزيارة.',
      highlights: ['تجول في قاعة الأعمدة الكبرى ذات 134 عمودًا', 'شاهد البحيرة المقدسة حيث كان الكهنة يتطهرون', 'أعجب بمسلة حتشبسوت الشاهقة', 'استكشف طريق الكباش برؤوس الكباش', 'احضر عرض الصوت والضوء الذي يروي 3000 عام من التاريخ']
    },
    badge: { en: 'Largest Temple', ar: 'أكبر معبد' },
    hotels: [
      {
        name: { en: 'Hilton Luxor Resort & Spa', ar: 'هيلتون الأقصر ريزورت وسبا' },
        stars: 5,
        rating: 4.6,
        ratingCount: 3278,
        address: { en: 'Karnak Area, Luxor 85954', ar: 'منطقة الكرنك، الأقصر 85954' },
        phone: '+20 95 2399999',
        features: {
          en: ['Located directly in the Karnak area', 'Closest 5-star hotel to Karnak Temple', 'Multiple swimming pools', 'Full spa', 'Stunning Nile view', 'Daily balloon sightings at dawn'],
          ar: ['يقع في منطقة الكرنك مباشرة', 'أقرب فندق 5 نجوم لمعبد الكرنك', 'حمامات سباحة متعددة', 'سبا متكامل', 'إطلالة نيلية مذهلة', 'مشاهدة البالون يومياً عند الفجر']
        }
      },
      {
        name: { en: 'Jewel Luxor Hotel Nile View', ar: 'جول الأقصر هوتيل — إطلالة على النيل' },
        stars: 3,
        rating: 4.1,
        ratingCount: 731,
        address: { en: 'Corniche El Nile, Karnak, Luxor', ar: 'كورنيش النيل، الكرنك، الأقصر' },
        phone: '+20 95 2372320',
        features: {
          en: ['Only 500m from Karnak Temple', 'Nile view', 'Spacious rooms', 'Helpful & interactive staff', 'Also close to Luxor Temple', 'Affordable prices'],
          ar: ['500 متر فقط من معبد الكرنك', 'إطلالة نيلية', 'غرف واسعة', 'طاقم متعاون ومتفاعل', 'قريب من معبد الأقصر أيضاً', 'أسعار مناسبة']
        }
      },
      {
        name: { en: 'Iberotel Luxor By JAZ', ar: 'إيبيروتيل الأقصر باي جاز' },
        stars: 4,
        rating: 4.3,
        ratingCount: 3242,
        address: { en: 'Khaled Ibn Al Walid Street, Luxor', ar: 'شارع خالد بن الوليد، الأقصر' },
        phone: '+20 95 2380925',
        features: {
          en: ['Excellent central Corniche location', 'Garden & swimming pool', 'Nile & West Bank view', 'Walkable to Luxor & Karnak Temples', 'Open 24 hours'],
          ar: ['موقع مركزي ممتاز على الكورنيش', 'حديقة وحمام سباحة', 'إطلالة على النيل والضفة الغربية', 'مسافة مشي لمعبد الأقصر والكرنك', 'مفتوح 24 ساعة']
        }
      }
    ]
  },
  {
    id: 7,
    image: 'images/places/museum.png',
    en: {
      title: 'The Egyptian Museum',
      shortDesc: 'Home to the world\'s most extensive collection of ancient Egyptian antiquities and the treasures of Tutankhamun.',
      fullDesc: 'The Egyptian Museum in Cairo houses an unparalleled collection of over 120,000 ancient Egyptian artifacts, making it one of the most important museums in the world. Founded in 1902, the museum\'s neoclassical building in Tahrir Square has become a landmark of Cairo. The museum\'s most famous exhibits include the golden death mask of Tutankhamun, the royal mummies hall, and the treasures from the tomb of the boy king. The collection spans over 5,000 years of Egyptian history, from the Pre-Dynastic period to the Greco-Roman era. Each gallery reveals another chapter of civilization — from delicate jewelry and papyrus scrolls to monumental stone sarcophagi.',
      location: 'Tahrir Square, Cairo',
      bestTime: 'Year-round — indoor museum with climate control',
      entryInfo: 'Open from 9:00 AM to 7:00 PM. Audio guides available in multiple languages.',
      highlights: ['Behold the golden mask of Tutankhamun', 'Visit the Royal Mummies Hall', 'See the treasures of Tanis and Yuya\'s tomb', 'Explore the Amarna collection with Akhenaten\'s art', 'Browse ancient papyrus scrolls and jewelry']
    },
    ar: {
      title: 'المتحف المصري',
      shortDesc: 'موطن أكبر مجموعة من الآثار المصرية القديمة في العالم وكنوز توت عنخ آمون.',
      fullDesc: 'يضم المتحف المصري في القاهرة مجموعة لا مثيل لها تتجاوز 120,000 قطعة أثرية مصرية قديمة. تأسس عام 1902، وأصبح مبناه ذو الطراز الكلاسيكي الجديد في ميدان التحرير معلمًا بارزًا في القاهرة. أشهر معروضات المتحف تشمل قناع الموت الذهبي لتوت عنخ آمون، وقاعة المومياوات الملكية، وكنوز مقبرة الملك الصبي. تمتد المجموعة عبر أكثر من 5000 عام من التاريخ المصري.',
      location: 'ميدان التحرير، القاهرة',
      bestTime: 'طوال العام — متحف مغلق بتكييف هواء',
      entryInfo: 'مفتوح من 9:00 صباحًا حتى 7:00 مساءً. أجهزة إرشاد صوتي متوفرة بعدة لغات.',
      highlights: ['تأمل قناع توت عنخ آمون الذهبي', 'زُر قاعة المومياوات الملكية', 'شاهد كنوز تانيس ومقبرة يويا', 'استكشف مجموعة العمارنة وفن إخناتون', 'تصفح لفائف البردي القديمة والمجوهرات']
    },
    badge: { en: 'Must Visit', ar: 'لا تفوّت زيارته' },
    hotels: [
      {
        name: { en: 'Steigenberger Hotel El Tahrir Cairo', ar: 'ستايغنبرغر التحرير' },
        stars: 5,
        rating: 4.8,
        ratingCount: 22868,
        address: { en: '2 Kasr Al Nile, Qasr El Nil, Cairo', ar: '2 شارع قصر النيل، قصر النيل، القاهرة' },
        phone: '+20 2 25750777',
        features: {
          en: ['Highest rated hotel in Cairo', '5 minutes from Egyptian Museum', 'Exceptional breakfast buffet', 'Spa & fitness center', 'Swimming pool', 'Central location near Tahrir'],
          ar: ['الأعلى تقييماً في القاهرة', '5 دقائق من المتحف المصري', 'بوفيه إفطار استثنائي', 'سبا ومركز لياقة', 'حمام سباحة', 'موقع مركزي بالقرب من التحرير']
        }
      },
      {
        name: { en: 'The Nile Ritz-Carlton, Cairo', ar: 'نايل ريتز-كارلتون القاهرة' },
        stars: 5,
        rating: 4.6,
        ratingCount: 19049,
        address: { en: '1113 Nile Corniche, Cairo 11221', ar: '1113 كورنيش النيل، القاهرة 11221' },
        phone: '+20 2 25778899',
        features: {
          en: ['Directly adjacent to Egyptian Museum', 'Panoramic Nile & Tahrir Square views', 'Storied history since the 1950s', 'Outdoor pool', 'Multiple upscale restaurants'],
          ar: ['مجاور للمتحف المصري مباشرة', 'إطلالة بانورامية على النيل وميدان التحرير', 'تاريخ راسخ منذ الخمسينيات', 'حمام سباحة خارجي', 'مطاعم راقية متعددة']
        }
      },
      {
        name: { en: 'Ramses Hilton', ar: 'رمسيس هيلتون' },
        stars: 5,
        rating: 4.2,
        ratingCount: 29748,
        address: { en: '1115 Nile Corniche, Bulaq, Cairo 12344', ar: '1115 كورنيش النيل، بولاق، القاهرة 12344' },
        phone: '+20 2 25777444',
        features: {
          en: ['Directly faces the Nile & Egyptian Museum', '24hr bank & ATM in lobby', 'High security & full surveillance', 'Multiple restaurants', 'Most-reviewed hotel in Egypt'],
          ar: ['يواجه النيل والمتحف المصري مباشرة', 'بنك وصراف آلي 24 ساعة', 'أمان عالٍ ومراقبة متكاملة', 'مطاعم متعددة', 'الأكثر تقييماً من الزوار في مصر']
        }
      }
    ]
  },
  {
    id: 8,
    image: 'images/places/philae.png',
    en: {
      title: 'Philae Temple',
      shortDesc: 'The jewel of the Nile — an island temple dedicated to the ancient divinities, surrounded by tranquil waters.',
      fullDesc: 'Philae Temple is an ancient temple complex originally located on Philae Island in the reservoir of the Aswan Low Dam, dedicated to the ancient Egyptian divinities. The temple was one of the last places where the ancient Egyptian religion was practiced, with the last known hieroglyphic inscription dating to 394 CE. When the Aswan High Dam was built, the temple was threatened by rising waters. In a remarkable UNESCO rescue operation, the entire temple was dismantled and reassembled on nearby Agilkia Island between 1977 and 1980. The approach by boat across the waters adds to the magical atmosphere. The temple complex includes several halls, the Kiosk of Trajan, and numerous smaller shrines decorated with exquisite reliefs.',
      location: 'Agilkia Island, Aswan',
      bestTime: 'November to March — pleasant boat rides and comfortable temperatures',
      entryInfo: 'Accessible by boat from Aswan. Open 7:00 AM to 5:00 PM. Sound & Light show evenings.',
      highlights: ['Arrive by boat to this magical island temple', 'Explore the elegant temple halls and colonnades', 'Photograph the iconic Kiosk of Trajan', 'See the last hieroglyphic inscription ever carved (394 CE)', 'Experience the atmospheric Sound & Light show']
    },
    ar: {
      title: 'معبد فيلة',
      shortDesc: 'جوهرة النيل — معبد جزيرة مكرّس للمعبودات المصرية القديمة، محاط بمياه هادئة.',
      fullDesc: 'معبد فيلة هو مجمع معابد قديم كان يقع أصلاً على جزيرة فيلة في خزان السد العالي بأسوان، مكرّس للمعبودات  المصرية القديمة. كان المعبد من آخر الأماكن التي مُورست فيها الديانة المصرية القديمة. عندما بُني السد العالي تعرض المعبد لخطر الغرق. في عملية إنقاذ رائعة من اليونسكو، تم تفكيك المعبد بالكامل وإعادة تجميعه على جزيرة أجيلكيا القريبة بين عامي 1977 و1980. الوصول بالقارب عبر المياه يضيف أجواءً ساحرة.',
      location: 'جزيرة أجيلكيا، أسوان',
      bestTime: 'نوفمبر إلى مارس — رحلات قوارب ممتعة ودرجات حرارة مريحة',
      entryInfo: 'يمكن الوصول بالقارب من أسوان. مفتوح من 7:00 صباحًا حتى 5:00 مساءً.',
      highlights: ['اوصل بالقارب إلى هذا المعبد الجزيري الساحر', 'استكشف أروقة المعبد الأنيقة', 'التقط صورًا للكشك الأيقوني لتراجان', 'شاهد آخر نقش هيروغليفي منحوت (394 م)', 'استمتع بعرض الصوت والضوء المسائي']
    },
    badge: { en: 'Island Temple', ar: 'معبد الجزيرة' },
    hotels: [
      {
        name: { en: 'Sofitel Legend Old Cataract Aswan', ar: 'سوفيتيل ليجند أولد كاتاراكت أسوان' },
        stars: 5,
        rating: 4.9,
        ratingCount: 9898,
        address: { en: 'Abtal El Tahrir Street, Aswan 81511', ar: 'شارع أبطال التحرير، أسوان 81511' },
        phone: '+20 10 22229071',
        features: {
          en: ['Highest rated in Aswan', 'Agatha Christie & Churchill stayed here', 'Dreamlike Nile & Elephantine Island view', 'Close to Philae Temple', 'Legendary hotel with rich history'],
          ar: ['الأعلى تقييماً في أسوان', 'أقام فيه أجاثا كريستي وتشرشل', 'إطلالة خيالية على النيل وجزيرة الفيل', 'قريب من معبد فيلة', 'فندق أسطوري بتاريخ عريق']
        }
      },
      {
        name: { en: 'Mövenpick Aswan', ar: 'موفنبيك أسوان' },
        stars: 5,
        rating: 4.7,
        ratingCount: 10937,
        address: { en: 'Elephantine Island, Aswan 1240881', ar: 'جزيرة إيليفانتين، أسوان 1240881' },
        phone: '+20 97 2454455',
        features: {
          en: ['On Elephantine Island in the Nile', 'Free ferry to shore', 'Very close to Philae Temple', 'Excellent breakfast', 'Outstanding service & exceptional welcome'],
          ar: ['على جزيرة إيليفانتين وسط النيل', 'عبّارة مجانية للضفة', 'قريب جداً من معبد فيلة', 'إفطار ممتاز', 'خدمة متميزة وترحيب استثنائي']
        }
      },
      {
        name: { en: 'BenBen By Dhara Hotels', ar: 'بن بن باي ذارا هوتلز' },
        stars: 4,
        rating: 4.4,
        ratingCount: 356,
        address: { en: 'Aswan, Aswan Governorate 1240263', ar: 'أسوان، محافظة أسوان 1240263' },
        phone: '+20 10 98134393',
        features: {
          en: ['Nubian-Mediterranean inspired design', 'Balcony jacuzzi with Nile views', 'Shuttle boat passing Philae Temple', 'Full spa', 'Exceptional food & friendly team'],
          ar: ['تصميم نوبي مستوحى من المتوسط', 'شرفات بجاكوزي وإطلالة نيلية', 'قارب شاتل يمر بجانب معبد فيلة', 'سبا متكامل', 'طعام استثنائي وطاقم ودود']
        }
      }
    ]
  }
];

/* ===== UI TEXT TRANSLATIONS ===== */
const ui = {
  en: {
    heroEyebrow: '✦ Land of the Civilization ✦',
    heroTitle: 'Discover the Wonders of Egypt',
    heroSubtitle: 'Journey through 5,000 years of civilization. From the majestic pyramids to the serene temples along the Nile, experience the timeless magic of ancient Egypt.',
    heroCta: 'Explore Destinations',
    sectionTitle: 'Famous Landmarks',
    sectionSubtitle: 'Explore the most magnificent monuments of ancient Egyptian civilization',
    cardExplore: 'Explore →',
    backBtn: '← Back to Explore',
    bestTime: 'Best Time to Visit',
    entryInfo: 'Visitor Information',
    highlights: 'Highlights & Experiences',
    nearbyHotels: 'Nearby Hotels',
    nearbyHotelsSubtitle: 'Handpicked accommodations near this site',
    hotelAddress: 'Address',
    hotelPhone: 'Phone',
    hotelFeatures: 'Features',
    hotelReviews: 'reviews',
    footerText: '© 2026 Discover Egypt. Crafted with ♥ for the Land of the Civilization.',
    loading: 'Loading'
  },
  ar: {
    heroEyebrow: '✦ أرض الحضارة ✦',
    heroTitle: 'اكتشف عجائب مصر',
    heroSubtitle: 'رحلة عبر 5000 عام من الحضارة. من الأهرامات المهيبة إلى المعابد الهادئة على طول النيل، عِش سحر مصر القديمة الخالد.',
    heroCta: 'استكشف الوجهات',
    sectionTitle: 'المعالم الشهيرة',
    sectionSubtitle: 'استكشف أروع آثار الحضارة المصرية القديمة',
    cardExplore: 'استكشف ←',
    backBtn: '→ العودة للاستكشاف',
    bestTime: 'أفضل وقت للزيارة',
    entryInfo: 'معلومات الزائر',
    highlights: 'أبرز التجارب والمعالم',
    nearbyHotels: 'فنادق قريبة',
    nearbyHotelsSubtitle: 'إقامات مختارة بعناية بالقرب من هذا الموقع',
    hotelAddress: 'العنوان',
    hotelPhone: 'الهاتف',
    hotelFeatures: 'المميزات',
    hotelReviews: 'تقييم',
    footerText: '© 2026 اكتشف مصر. صُنع بـ ♥ لأرض الحضارة.',
    loading: 'جار التحميل'
  }
};

/* ===== STATE ===== */
let currentLang = localStorage.getItem('egypt-lang') || 'en';
let currentView = 'home';

/* ===== INITIALIZATION ===== */
document.addEventListener('DOMContentLoaded', () => {
  setLanguage(currentLang);
  handleRoute();
  window.addEventListener('hashchange', handleRoute);

  // Loader
  setTimeout(() => {
    document.querySelector('.loader-screen').classList.add('hidden');
  }, 1800);
});

/* ===== LANGUAGE ===== */
function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('egypt-lang', lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

  // Update toggle buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  // Re-render current view
  if (currentView === 'home') {
    renderHome();
  } else {
    const id = parseInt(location.hash.split('/')[1]);
    if (id) renderDetail(id);
  }
}

function toggleLanguage(lang) {
  setLanguage(lang);
}

/* ===== ROUTING ===== */
function handleRoute() {
  const hash = location.hash || '#home';

  if (hash.startsWith('#place/')) {
    const id = parseInt(hash.split('/')[1]);
    if (id && places.find(p => p.id === id)) {
      showDetail(id);
    } else {
      location.hash = '#home';
    }
  } else {
    showHome();
  }
}

function showHome() {
  currentView = 'home';
  document.getElementById('homePage').classList.remove('hidden');
  document.getElementById('detailPage').classList.remove('active');
  document.getElementById('detailPage').classList.remove('page-transition-enter');
  renderHome();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showDetail(id) {
  currentView = 'detail';
  document.getElementById('homePage').classList.add('hidden');
  renderDetail(id);
  document.getElementById('detailPage').classList.add('active');
  document.getElementById('detailPage').classList.add('page-transition-enter');
  window.scrollTo({ top: 0 });
}

/* ===== RENDER HOME ===== */
function renderHome() {
  const t = ui[currentLang];

  // Update hero
  document.getElementById('heroEyebrow').textContent = t.heroEyebrow;
  document.getElementById('heroTitle').textContent = t.heroTitle;
  document.getElementById('heroSubtitle').textContent = t.heroSubtitle;
  document.getElementById('heroCta').innerHTML = t.heroCta + ' <span style="font-size:1.1em">☥</span>';

  // Update section header
  document.getElementById('sectionTitle').textContent = t.sectionTitle;
  document.getElementById('sectionSubtitle').textContent = t.sectionSubtitle;

  // Update footer
  document.getElementById('footerText').innerHTML = t.footerText;

  // Update loader
  document.querySelector('.loader-text').textContent = t.loading;

  // Render cards
  const grid = document.getElementById('cardsGrid');
  grid.innerHTML = places.map(place => {
    const p = place[currentLang];
    return `
      <article class="card" onclick="navigateToPlace(${place.id})" role="button" tabindex="0" aria-label="${p.title}">
        <div class="card-img-wrapper">
          <img class="card-img" src="${place.image}" alt="${p.title}" loading="lazy">
          <div class="card-img-overlay"></div>
          <span class="card-badge">${place.badge[currentLang]}</span>
        </div>
        <div class="card-body">
          <h3 class="card-title">${p.title}</h3>
          <p class="card-desc">${p.shortDesc}</p>
          <div class="card-footer">
            <span class="card-location">📍 ${p.location}</span>
            <span class="card-link">${t.cardExplore}</span>
          </div>
        </div>
      </article>
    `;
  }).join('');

  // Animate cards on scroll
  observeCards();
}

/* ===== RENDER DETAIL ===== */
function renderDetail(id) {
  const place = places.find(p => p.id === id);
  if (!place) return;

  const p = place[currentLang];
  const t = ui[currentLang];

  const detail = document.getElementById('detailPage');
  detail.innerHTML = `
    <div class="detail-hero">
      <img class="detail-hero-img" src="${place.image}" alt="${p.title}">
      <div class="detail-hero-overlay"></div>
      <div class="detail-hero-content">
        <a href="#home" class="detail-back-btn" onclick="navigateHome(event)">
          <span class="arrow-icon">${currentLang === 'ar' ? '→' : '←'}</span> ${currentLang === 'ar' ? t.backBtn.replace('→ ', '') : t.backBtn.replace('← ', '')}
        </a>
        <h1 class="detail-title">${p.title}</h1>
        <span class="detail-location">📍 ${p.location}</span>
      </div>
    </div>

    <div class="detail-content">
      <p class="detail-description">${p.fullDesc}</p>

      <div class="detail-info-grid">
        <div class="info-card">
          <div class="info-card-icon">🕐</div>
          <div class="info-card-label">${t.bestTime}</div>
          <div class="info-card-value">${p.bestTime}</div>
        </div>
        <div class="info-card">
          <div class="info-card-icon">🎫</div>
          <div class="info-card-label">${t.entryInfo}</div>
          <div class="info-card-value">${p.entryInfo}</div>
        </div>
      </div>

      <div class="section-divider"><span class="divider-icon">𓁹</span></div>

      <div class="detail-highlights">
        <h3>${t.highlights}</h3>
        <ul class="highlights-list">
          ${p.highlights.map(h => `<li>${h}</li>`).join('')}
        </ul>
      </div>

      ${place.hotels && place.hotels.length ? `
      <div class="section-divider"><span class="divider-icon">𓇋</span></div>

      <div class="detail-hotels">
        <div class="hotels-header">
          <h3 class="hotels-title">🏨 ${t.nearbyHotels}</h3>
          <p class="hotels-subtitle">${t.nearbyHotelsSubtitle}</p>
        </div>
        <div class="hotels-grid">
          ${place.hotels.map(hotel => `
          <div class="hotel-card">
            <div class="hotel-card-top">
              <div class="hotel-stars">${'★'.repeat(hotel.stars)}${'☆'.repeat(5 - hotel.stars)}</div>
              <div class="hotel-rating">
                <span class="hotel-rating-score">${hotel.rating}</span>
                <span class="hotel-rating-count">(${hotel.ratingCount.toLocaleString()} ${t.hotelReviews})</span>
              </div>
            </div>
            <h4 class="hotel-name">${hotel.name[currentLang]}</h4>
            <div class="hotel-meta">
              <div class="hotel-meta-item">
                <span class="hotel-meta-label">📍 ${t.hotelAddress}:</span>
                <span class="hotel-meta-value">${hotel.address[currentLang]}</span>
              </div>
              <div class="hotel-meta-item">
                <span class="hotel-meta-label">📞 ${t.hotelPhone}:</span>
                <span class="hotel-meta-value">${hotel.phone}</span>
              </div>
            </div>
            <div class="hotel-features-label">✦ ${t.hotelFeatures}</div>
            <ul class="hotel-features">
              ${hotel.features[currentLang].map(f => `<li>${f}</li>`).join('')}
            </ul>
          </div>
          `).join('')}
        </div>
      </div>
      ` : ''}
    </div>

    <footer class="footer">
      <div class="footer-hieroglyphs">𓀀 𓁐 𓂋 𓃭 𓅃 𓆣 𓇌 𓈖</div>
      <p class="footer-text" id="footerTextDetail">${t.footerText}</p>
    </footer>
  `;
}

/* ===== NAVIGATION ===== */
function navigateToPlace(id) {
  location.hash = `#place/${id}`;
}

function navigateHome(e) {
  if (e) e.preventDefault();
  location.hash = '#home';
}

/* ===== SCROLL ANIMATIONS ===== */
function observeCards() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, index * 100);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.card').forEach(card => observer.observe(card));
}

/* ===== SCROLL CTA ===== */
function scrollToCards() {
  document.querySelector('.cards-section').scrollIntoView({ behavior: 'smooth' });
}

/* ===== KEYBOARD ACCESSIBILITY ===== */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && e.target.classList.contains('card')) {
    e.target.click();
  }
});
