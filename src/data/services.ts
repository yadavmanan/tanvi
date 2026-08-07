export type Track = 'dental' | 'skin' | 'laser' | 'hair'

export interface FaqItem {
  q: string
  a: string
}

export interface ProcedureStep {
  title: string
  duration: string
  description: string
}

export interface Service {
  id: string
  name: string
  slug: string
  category: Track
  shortDesc: string
  whatIsIt: string
  whyItMatters: string[]
  whatToExpect: ProcedureStep[]
  faqs: FaqItem[]
  costMin: number
  costMax: number
  costNotes?: string
  keywords: string[]
  relatedServices: string[]
}

export const TRACKS: { id: Track; label: string; description: string; icon: string }[] = [
  { id: 'dental', label: 'Dental', description: 'Comprehensive oral health, from preventive care to cosmetic transformations.', icon: 'tooth' },
  { id: 'skin', label: 'Skin', description: 'Advanced treatments for a radiant, healthy complexion.', icon: 'sparkles' },
  { id: 'laser', label: 'Laser', description: 'Precise, modern laser technology for hair and skin.', icon: 'zap' },
  { id: 'hair', label: 'Hair', description: 'Restorative treatments for hair fall and thinning.', icon: 'wind' },
]

export const SERVICES: Service[] = [
  {
    id: 'dental-implants',
    name: 'Dental Implants',
    slug: 'dental-implants',
    category: 'dental',
    shortDesc: 'A durable, natural-looking replacement for missing teeth.',
    whatIsIt: 'A dental implant is a titanium post surgically placed into your jawbone to replace a missing tooth root. It provides a stable foundation for a crown, which looks and functions like a natural tooth. Implants are a long-lasting option that, with proper care, can serve you for many years.',
    whyItMatters: [
      'Restores chewing ability and speech clarity',
      'Helps prevent the bone loss that follows tooth loss',
      'Looks and feels like a natural tooth',
      'Does not require altering neighbouring healthy teeth',
    ],
    whatToExpect: [
      { title: 'Consultation & Imaging', duration: '15–30 mins', description: 'We assess your jawbone using X-rays or 3D scans and discuss your goals and timeline.' },
      { title: 'Preparation', duration: '1–2 weeks (if needed)', description: 'If bone grafting is required, it is done first, with full aftercare guidance.' },
      { title: 'Implant Placement', duration: '60–90 mins', description: 'Under local anaesthesia, the titanium post is placed precisely. Most patients feel pressure, not pain.' },
      { title: 'Healing (Osseointegration)', duration: '3–6 months', description: 'Your bone gradually fuses with the implant while you wear a temporary restoration.' },
      { title: 'Crown Placement', duration: '30 mins', description: 'The final custom crown is attached, completing your restored smile.' },
    ],
    faqs: [
      { q: 'Is implant surgery painful?', a: 'Local anaesthesia numbs the area completely. Most patients feel pressure or vibration, not pain. Sedation options are available for anxious patients.' },
      { q: 'How long does the whole process take?', a: 'Typically 3–6 months from placement to final crown, depending on healing time and whether bone grafting is needed.' },
      { q: 'Do you offer payment plans?', a: 'Yes, flexible payment options are available. Ask our front desk for current plans.' },
      { q: 'How do I care for my implant?', a: 'Brush and floss as you would natural teeth, and visit us for a check-up every 6 months.' },
    ],
    costMin: 35000,
    costMax: 77000,
    costNotes: 'Includes implant post, abutment, and crown. Bone grafting, if required, is additional (₹15,000–20,000).',
    keywords: ['dental implants gurgaon', 'dental implant cost gurgaon', 'tooth implant'],
    relatedServices: ['dental-crowns-and-bridges', 'smile-makeover', 'teeth-whitening'],
  },
  {
    id: 'root-canal-treatment',
    name: 'Root Canal Treatment (RCT)',
    slug: 'root-canal-treatment',
    category: 'dental',
    shortDesc: 'Relieve pain and save an infected tooth with modern, near-painless RCT.',
    whatIsIt: 'Root canal treatment removes infected or damaged pulp from inside a tooth, cleans and disinfects the canal, and seals it to prevent further infection. With rotary instruments and modern anaesthesia, the procedure is far more comfortable than its reputation suggests.',
    whyItMatters: [
      'Relieves the pain of an infected or abscessed tooth',
      'Saves the natural tooth instead of extracting it',
      'Prevents infection from spreading to surrounding bone',
      'Usually completed in one or two visits with our rotary system',
    ],
    whatToExpect: [
      { title: 'Diagnosis', duration: '15 mins', description: 'X-rays confirm the extent of infection and the tooth\'s canal structure.' },
      { title: 'Anaesthesia', duration: '5 mins', description: 'The area is fully numbed before any instrumentation begins.' },
      { title: 'Cleaning & Shaping', duration: '30–45 mins', description: 'Infected pulp is removed and canals are cleaned using rotary instruments.' },
      { title: 'Sealing', duration: '15 mins', description: 'Canals are filled and sealed to prevent reinfection.' },
      { title: 'Crown Placement', duration: 'Follow-up visit', description: 'A crown is typically placed to protect and strengthen the treated tooth.' },
    ],
    faqs: [
      { q: 'Does RCT hurt?', a: 'No. Modern anaesthesia keeps the procedure comfortable. Most patients report it feels similar to a routine filling.' },
      { q: 'How many visits does it take?', a: 'Most cases are completed in a single sitting with our automated rotary system; complex cases may need two visits.' },
      { q: 'Do I need a crown afterwards?', a: 'Usually yes — a crown protects the treated tooth from fracture during chewing.' },
    ],
    costMin: 4000,
    costMax: 12000,
    costNotes: 'Cost varies by tooth location and canal complexity. Crown is priced separately.',
    keywords: ['root canal treatment gurgaon', 'rct cost', 'painless root canal'],
    relatedServices: ['dental-crowns-and-bridges', 'dental-implants'],
  },
  {
    id: 'smile-makeover',
    name: 'Smile Makeover',
    slug: 'smile-makeover',
    category: 'dental',
    shortDesc: 'A personalised combination of treatments to transform your smile.',
    whatIsIt: 'A smile makeover combines two or more cosmetic and restorative treatments — such as whitening, veneers, and alignment — tailored to your goals, facial features, and budget. It starts with a detailed consultation to design a plan unique to you.',
    whyItMatters: [
      'Addresses multiple concerns (colour, shape, spacing, alignment) in one coordinated plan',
      'Designed around your facial features, not a generic template',
      'Can range from conservative (whitening + minor bonding) to comprehensive (veneers + orthodontics)',
      'Improves confidence in both social and professional settings',
    ],
    whatToExpect: [
      { title: 'Smile Design Consultation', duration: '30–45 mins', description: 'We discuss your goals and evaluate your teeth, gums, and bite.' },
      { title: 'Treatment Planning', duration: '1 visit', description: 'A custom sequence of treatments and a cost estimate are prepared.' },
      { title: 'Treatment Phase', duration: 'Varies (weeks–months)', description: 'Procedures are carried out in the planned sequence, often combining whitening, veneers, or alignment.' },
      { title: 'Final Review', duration: '30 mins', description: 'We fine-tune the result and provide aftercare guidance.' },
    ],
    faqs: [
      { q: 'How long does a smile makeover take?', a: 'From a few weeks for a simple whitening-and-bonding plan to several months if orthodontics or implants are involved.' },
      { q: 'Is it painful?', a: 'Most smile makeover components are minimally invasive. Any surgical elements use local anaesthesia.' },
    ],
    costMin: 15000,
    costMax: 150000,
    costNotes: 'Highly variable — depends entirely on which treatments are combined. An exact quote follows your consultation.',
    keywords: ['smile makeover gurgaon', 'cosmetic dentistry'],
    relatedServices: ['veneers', 'teeth-whitening', 'clear-aligners'],
  },
  {
    id: 'veneers',
    name: 'Veneers',
    slug: 'veneers',
    category: 'dental',
    shortDesc: 'Thin, custom shells that reshape and brighten your smile.',
    whatIsIt: 'Veneers are thin shells of porcelain or composite bonded to the front surface of teeth to correct discolouration, chips, gaps, or minor misalignment. They are custom-shaped and shaded to look like natural enamel.',
    whyItMatters: [
      'Corrects colour, shape, and minor spacing issues in one procedure',
      'Porcelain veneers resist staining better than natural enamel',
      'Conservative alternative to crowns for cosmetic correction',
      'Long-lasting with proper care (typically 10–15 years for porcelain)',
    ],
    whatToExpect: [
      { title: 'Consultation & Design', duration: '30 mins', description: 'We discuss shade, shape, and take impressions or digital scans.' },
      { title: 'Tooth Preparation', duration: '45–60 mins', description: 'A thin layer of enamel is removed to make room for the veneer.' },
      { title: 'Temporary Veneers', duration: 'Same visit', description: 'Temporary veneers protect the prepared teeth while permanent ones are crafted.' },
      { title: 'Final Bonding', duration: '45 mins', description: 'Custom veneers are bonded and polished for a natural finish.' },
    ],
    faqs: [
      { q: 'Are veneers permanent?', a: 'The procedure is not reversible since a small amount of enamel is removed, but the veneers themselves typically last 10–15 years.' },
      { q: 'Will they look natural?', a: 'Yes. Shade and shape are matched to your face and remaining teeth for a natural result.' },
    ],
    costMin: 8000,
    costMax: 25000,
    costNotes: 'Per tooth. Porcelain veneers cost more than composite but last significantly longer.',
    keywords: ['veneers gurgaon', 'porcelain veneers cost'],
    relatedServices: ['smile-makeover', 'teeth-whitening'],
  },
  {
    id: 'dental-crowns-and-bridges',
    name: 'Dental Crowns & Bridges',
    slug: 'dental-crowns-and-bridges',
    category: 'dental',
    shortDesc: 'Restore damaged teeth or replace missing ones with custom prosthetics.',
    whatIsIt: 'A crown is a cap that covers a damaged or weakened tooth to restore its shape, strength, and appearance. A bridge replaces one or more missing teeth by anchoring an artificial tooth to the crowns of neighbouring teeth.',
    whyItMatters: [
      'Protects a tooth after root canal treatment or major decay',
      'Restores full chewing function',
      'Bridges fill gaps without surgery, unlike implants',
      'Custom-shaded to blend naturally with your smile',
    ],
    whatToExpect: [
      { title: 'Preparation', duration: '45–60 mins', description: 'The tooth is shaped and an impression or digital scan is taken.' },
      { title: 'Temporary Restoration', duration: 'Same visit', description: 'A temporary crown/bridge protects the tooth while the permanent one is made.' },
      { title: 'Fitting', duration: '2–3 weeks later', description: 'The custom-made crown or bridge is checked for fit and bonded permanently.' },
    ],
    faqs: [
      { q: 'How long do crowns last?', a: 'With good oral hygiene, porcelain crowns typically last 10–15 years or longer.' },
      { q: 'Is a bridge better than an implant?', a: 'It depends on your case — bridges don\'t require surgery but do involve the adjacent teeth. We\'ll help you compare options.' },
    ],
    costMin: 8000,
    costMax: 20000,
    costNotes: 'Per unit (tooth). Material choice (metal, PFM, zirconia) affects cost.',
    keywords: ['dental crowns gurgaon', 'dental bridge cost'],
    relatedServices: ['root-canal-treatment', 'dental-implants'],
  },
  {
    id: 'braces-and-orthodontics',
    name: 'Braces & Orthodontics',
    slug: 'braces-and-orthodontics',
    category: 'dental',
    shortDesc: 'Straighten teeth and correct bite issues with modern orthodontic options.',
    whatIsIt: 'Orthodontic treatment gradually moves teeth into proper alignment using braces (metal, ceramic) or aligners, correcting crowding, gaps, and bite issues for both function and appearance.',
    whyItMatters: [
      'Improves bite function, making chewing and speech easier',
      'Straighter teeth are easier to clean, reducing decay and gum disease risk',
      'Ceramic and lingual options offer more discreet alternatives to metal braces',
      'Suitable for both children and adults',
    ],
    whatToExpect: [
      { title: 'Orthodontic Assessment', duration: '30–45 mins', description: 'X-rays, photos, and impressions/scans map out your bite and alignment.' },
      { title: 'Appliance Fitting', duration: '45–60 mins', description: 'Braces are bonded or your first aligner set is issued.' },
      { title: 'Regular Adjustments', duration: '15–20 mins every 4–6 weeks', description: 'Wires are adjusted or new aligner sets are issued to progress movement.' },
      { title: 'Retention', duration: 'Ongoing', description: 'A retainer maintains your new alignment after active treatment ends.' },
    ],
    faqs: [
      { q: 'How long does treatment take?', a: 'Typically 12–24 months, depending on the complexity of the case.' },
      { q: 'Can adults get braces?', a: 'Yes — there is no upper age limit for orthodontic treatment.' },
    ],
    costMin: 25000,
    costMax: 90000,
    costNotes: 'Metal braces are the most economical; ceramic and lingual options cost more.',
    keywords: ['braces gurgaon', 'orthodontist gurgaon'],
    relatedServices: ['clear-aligners', 'kids-dentistry'],
  },
  {
    id: 'clear-aligners',
    name: 'Clear Aligners',
    slug: 'clear-aligners',
    category: 'dental',
    shortDesc: 'Nearly invisible, removable trays that straighten teeth discreetly.',
    whatIsIt: 'Clear aligners are a series of custom, removable, transparent trays that gradually shift teeth into alignment — a discreet alternative to traditional braces, well suited to working professionals and image-conscious patients.',
    whyItMatters: [
      'Virtually invisible compared to metal braces',
      'Removable for eating, brushing, and flossing',
      'Smooth plastic causes less irritation than wires and brackets',
      'Digital treatment planning shows your expected result in advance',
    ],
    whatToExpect: [
      { title: 'Digital Scan', duration: '15–20 mins', description: 'An intraoral scanner captures a precise 3D model of your teeth.' },
      { title: 'Treatment Simulation', duration: '1 visit to review', description: 'You see a digital preview of your projected tooth movement.' },
      { title: 'Aligner Wear', duration: '20–22 hrs/day', description: 'You switch to a new tray every 1–2 weeks as directed.' },
      { title: 'Progress Checks', duration: 'Every 6–8 weeks', description: 'We monitor movement and issue subsequent aligner sets.' },
    ],
    faqs: [
      { q: 'How long do I wear each tray?', a: 'At least 20–22 hours a day, removing only to eat, brush, and floss.' },
      { q: 'Are aligners as effective as braces?', a: 'For most mild-to-moderate cases, yes. Complex bite issues may still require traditional braces.' },
    ],
    costMin: 60000,
    costMax: 200000,
    costNotes: 'Cost depends on case complexity and number of aligner sets required.',
    keywords: ['clear aligners gurgaon', 'invisalign cost gurgaon'],
    relatedServices: ['braces-and-orthodontics', 'smile-makeover'],
  },
  {
    id: 'teeth-whitening',
    name: 'Teeth Whitening',
    slug: 'teeth-whitening',
    category: 'dental',
    shortDesc: 'Professional, safe whitening for a brighter smile in one visit.',
    whatIsIt: 'Professional teeth whitening uses a controlled bleaching agent, often activated with light, to lift stains from tooth enamel — delivering more dramatic and even results than over-the-counter kits, under professional supervision for safety.',
    whyItMatters: [
      'Visible results in a single 45–60 minute session',
      'Professionally supervised for enamel and gum safety',
      'More even and predictable results than home kits',
      'Boosts confidence for events, interviews, or everyday life',
    ],
    whatToExpect: [
      { title: 'Shade Assessment', duration: '10 mins', description: 'We record your starting shade and check for suitability.' },
      { title: 'Gum Protection', duration: '10 mins', description: 'Gums are isolated to protect them from the whitening gel.' },
      { title: 'Whitening Application', duration: '30–45 mins', description: 'Gel is applied and, if using LED-activated whitening, activated in cycles.' },
      { title: 'Aftercare Guidance', duration: '5 mins', description: 'We share a short list of foods/drinks to avoid for 48 hours to maximise results.' },
    ],
    faqs: [
      { q: 'How long do results last?', a: 'Typically 6–12 months, depending on diet and habits like smoking or coffee/tea consumption.' },
      { q: 'Is whitening safe for enamel?', a: 'Yes, when performed under professional supervision with the correct concentration and exposure time.' },
    ],
    costMin: 5000,
    costMax: 15000,
    keywords: ['teeth whitening gurgaon', 'laser teeth whitening cost'],
    relatedServices: ['smile-makeover', 'veneers'],
  },
  {
    id: 'teeth-cleaning-and-scaling',
    name: 'Teeth Cleaning & Scaling',
    slug: 'teeth-cleaning-and-scaling',
    category: 'dental',
    shortDesc: 'Routine professional cleaning to remove plaque, tartar, and stains.',
    whatIsIt: 'Scaling and polishing removes plaque and tartar buildup — especially below the gumline where brushing can\'t reach — helping to prevent gum disease and keeping your smile fresh.',
    whyItMatters: [
      'Prevents gum disease and tooth decay',
      'Removes surface stains from tea, coffee, or tobacco',
      'Freshens breath',
      'Recommended every 6 months as part of preventive care',
    ],
    whatToExpect: [
      { title: 'Examination', duration: '10 mins', description: 'We check your gums and teeth before cleaning.' },
      { title: 'Scaling', duration: '20–30 mins', description: 'Ultrasonic instruments remove plaque and tartar above and below the gumline.' },
      { title: 'Polishing', duration: '10 mins', description: 'Teeth are polished to remove surface stains and smooth enamel.' },
    ],
    faqs: [
      { q: 'Does scaling damage enamel?', a: 'No. Scaling removes tartar buildup on the enamel surface; it does not remove or weaken enamel itself.' },
      { q: 'How often should I get this done?', a: 'Every 6 months is recommended for most patients.' },
    ],
    costMin: 1500,
    costMax: 4000,
    keywords: ['teeth cleaning gurgaon', 'dental scaling cost'],
    relatedServices: ['teeth-whitening'],
  },
  {
    id: 'wisdom-tooth-removal',
    name: 'Wisdom Tooth Removal',
    slug: 'wisdom-tooth-removal',
    category: 'dental',
    shortDesc: 'Safe, comfortable extraction of impacted or problematic wisdom teeth.',
    whatIsIt: 'Wisdom tooth removal is the extraction of third molars that are impacted, misaligned, or causing pain, infection, or crowding of neighbouring teeth. Most extractions are completed under local anaesthesia in a single visit.',
    whyItMatters: [
      'Relieves pain and swelling caused by impaction or infection',
      'Prevents damage to neighbouring teeth',
      'Reduces the risk of cysts or infection around an unerupted tooth',
      'Often a straightforward, single-visit procedure',
    ],
    whatToExpect: [
      { title: 'X-ray Assessment', duration: '15 mins', description: 'We evaluate the tooth position and root structure.' },
      { title: 'Anaesthesia', duration: '5 mins', description: 'The area is fully numbed; sedation is available for complex cases.' },
      { title: 'Extraction', duration: '20–45 mins', description: 'The tooth is carefully removed, with sutures placed if needed.' },
      { title: 'Recovery Guidance', duration: '5 mins', description: 'We provide detailed aftercare instructions to support quick healing.' },
    ],
    faqs: [
      { q: 'Is wisdom tooth removal painful?', a: 'The procedure itself is painless under anaesthesia. Mild soreness for a few days afterward is normal and manageable with medication.' },
      { q: 'How long is recovery?', a: 'Most patients return to normal activity within 2–3 days; full healing takes about 1–2 weeks.' },
    ],
    costMin: 3000,
    costMax: 10000,
    costNotes: 'Cost depends on whether the tooth is impacted and the complexity of extraction.',
    keywords: ['wisdom tooth extraction gurgaon', 'tooth extraction cost'],
    relatedServices: ['root-canal-treatment'],
  },
  {
    id: 'dentures',
    name: 'Dentures',
    slug: 'dentures',
    category: 'dental',
    shortDesc: 'Full or partial removable prosthetics to restore missing teeth.',
    whatIsIt: 'Dentures are removable prosthetics that replace missing teeth — full dentures for an entire arch, partial dentures when some natural teeth remain. Modern acrylic and precision-attachment options offer improved comfort and a natural look.',
    whyItMatters: [
      'Restores chewing ability and facial support',
      'A non-surgical option for replacing multiple missing teeth',
      'Custom-fitted to your mouth for comfort',
      'Partial dentures preserve remaining healthy teeth',
    ],
    whatToExpect: [
      { title: 'Assessment & Impressions', duration: '30–45 mins', description: 'We take impressions and measurements of your bite.' },
      { title: 'Try-in', duration: '20 mins', description: 'A trial denture is checked for fit, bite, and appearance before finalising.' },
      { title: 'Final Fitting', duration: '30 mins', description: 'The finished denture is fitted and adjusted for comfort.' },
      { title: 'Follow-up Adjustments', duration: 'As needed', description: 'Minor adjustments over the following weeks ensure a comfortable fit.' },
    ],
    faqs: [
      { q: 'How long do dentures take to get used to?', a: 'Most patients adapt within a few weeks as the mouth adjusts to the new fit.' },
      { q: 'Can I eat normally with dentures?', a: 'Yes, though it helps to start with softer foods and gradually reintroduce firmer ones.' },
    ],
    costMin: 8000,
    costMax: 40000,
    costNotes: 'Full acrylic dentures are more economical; precision-attachment dentures cost more.',
    keywords: ['dentures gurgaon', 'denture cost'],
    relatedServices: ['dental-implants', 'dental-crowns-and-bridges'],
  },
  {
    id: 'kids-dentistry',
    name: 'Kids Dentistry',
    slug: 'kids-dentistry',
    category: 'dental',
    shortDesc: 'Gentle, patient dental care designed especially for children.',
    whatIsIt: 'Kids dentistry covers preventive and restorative dental care for children, delivered with extra patience and age-appropriate communication so young patients feel safe and comfortable, not frightened.',
    whyItMatters: [
      'Builds positive associations with dental visits from an early age',
      'Preventive care (sealants, fluoride) reduces cavities in growing teeth',
      'Gentle handling reduces dental anxiety long-term',
      'Early monitoring catches alignment issues before they worsen',
    ],
    whatToExpect: [
      { title: 'Friendly Introduction', duration: '5–10 mins', description: 'We familiarise your child with the clinic environment before any examination.' },
      { title: 'Gentle Examination', duration: '15 mins', description: 'Teeth, gums, and bite are checked with age-appropriate explanations.' },
      { title: 'Preventive or Restorative Care', duration: 'Varies', description: 'Cleanings, sealants, or fillings are carried out at a comfortable pace.' },
      { title: 'Parent Guidance', duration: '5 mins', description: 'We share brushing tips and dietary advice to support healthy teeth at home.' },
    ],
    faqs: [
      { q: 'At what age should my child first visit the dentist?', a: 'Around their first birthday, or within six months of the first tooth appearing.' },
      { q: 'How do you handle a nervous child?', a: 'With patience, age-appropriate language, and a calm environment — we never rush a child through treatment.' },
    ],
    costMin: 500,
    costMax: 5000,
    keywords: ['kids dentist gurgaon', 'pediatric dentist sector 52'],
    relatedServices: ['teeth-cleaning-and-scaling'],
  },
  {
    id: 'acne-and-acne-scar-treatment',
    name: 'Acne & Acne-Scar Treatment',
    slug: 'acne-and-acne-scar-treatment',
    category: 'skin',
    shortDesc: 'Personalised treatment plans to manage acne and reduce visible scarring.',
    whatIsIt: 'Our acne and scar treatment programs combine clinical-grade peels, laser resurfacing, and dermatology-guided skincare to manage active breakouts and reduce the appearance of scarring, tailored to your skin type.',
    whyItMatters: [
      'Personalised assessment rather than one-size-fits-all products',
      'Addresses both active acne and existing scar texture',
      'Guided by clinical experience, not just cosmetic techniques',
      'Includes take-home skincare guidance for lasting results',
    ],
    whatToExpect: [
      { title: 'Skin Assessment', duration: '20 mins', description: 'We evaluate your skin type, acne severity, and scarring pattern.' },
      { title: 'Treatment Plan', duration: '1 visit', description: 'A session plan (peels, laser, or a combination) is proposed based on your goals.' },
      { title: 'Treatment Sessions', duration: '30–45 mins each', description: 'Sessions are spaced 2–4 weeks apart depending on the technique used.' },
      { title: 'Maintenance Plan', duration: 'Ongoing', description: 'A home skincare routine supports and extends your results.' },
    ],
    faqs: [
      { q: 'How many sessions will I need?', a: 'Most patients see visible improvement within 4–6 sessions, though this varies by severity.' },
      { q: 'Is treatment painful?', a: 'Most sessions cause mild, temporary discomfort. Numbing cream is used for more intensive procedures.' },
    ],
    costMin: 2000,
    costMax: 8000,
    costNotes: 'Per session. Total cost depends on the number of sessions recommended for your skin.',
    keywords: ['acne treatment gurgaon', 'acne scar removal'],
    relatedServices: ['hydrafacial', 'pigmentation-treatment'],
  },
  {
    id: 'pigmentation-treatment',
    name: 'Pigmentation Treatment',
    slug: 'pigmentation-treatment',
    category: 'skin',
    shortDesc: 'Even out skin tone and reduce dark spots with targeted therapies.',
    whatIsIt: 'Pigmentation treatment uses peels, laser, or topical protocols to reduce the appearance of dark spots, melasma, and uneven skin tone caused by sun exposure, hormones, or post-inflammatory marks.',
    whyItMatters: [
      'Targets the specific cause of your pigmentation, not just the symptom',
      'Non-invasive options available for sensitive skin',
      'Improves overall skin tone evenness and radiance',
      'Combined with sun-protection guidance for lasting results',
    ],
    whatToExpect: [
      { title: 'Skin Analysis', duration: '20 mins', description: 'We identify the type and depth of pigmentation to choose the right approach.' },
      { title: 'Treatment Sessions', duration: '30–45 mins', description: 'Peels or laser sessions are performed at spaced intervals.' },
      { title: 'Home-care Routine', duration: 'Ongoing', description: 'Sunscreen and brightening actives are prescribed to protect results.' },
    ],
    faqs: [
      { q: 'How long until I see results?', a: 'Most patients notice improvement within 3–4 sessions, spaced 2–3 weeks apart.' },
      { q: 'Will pigmentation come back?', a: 'Diligent sun protection significantly reduces recurrence, though some causes (like hormonal melasma) may need periodic maintenance.' },
    ],
    costMin: 2500,
    costMax: 7000,
    costNotes: 'Per session, depending on the technique used.',
    keywords: ['pigmentation treatment gurgaon', 'dark spot removal'],
    relatedServices: ['acne-and-acne-scar-treatment', 'hydrafacial'],
  },
  {
    id: 'anti-ageing-and-botox',
    name: 'Anti-Ageing & Botox',
    slug: 'anti-ageing-and-botox',
    category: 'skin',
    shortDesc: 'Reduce fine lines and refresh your appearance with expert-administered Botox.',
    whatIsIt: 'Botox (botulinum toxin) is injected in small, precise amounts to relax the facial muscles responsible for expression lines, softening wrinkles around the forehead, eyes, and brows for a naturally refreshed look.',
    whyItMatters: [
      'Softens fine lines and expression wrinkles',
      'Quick procedure with no downtime',
      'Precisely dosed for a natural, non-frozen appearance',
      'Results typically visible within 3–7 days',
    ],
    whatToExpect: [
      { title: 'Consultation', duration: '20 mins', description: 'We discuss your goals and assess your facial muscle patterns.' },
      { title: 'Treatment', duration: '15–20 mins', description: 'Precise injections are administered with a fine needle; discomfort is minimal.' },
      { title: 'Aftercare Guidance', duration: '5 mins', description: 'Simple aftercare instructions help optimise your results.' },
    ],
    faqs: [
      { q: 'How long do results last?', a: 'Typically 3–4 months, after which a touch-up session maintains the effect.' },
      { q: 'Is Botox safe?', a: 'Yes, when administered by a trained professional in appropriate doses. We discuss your medical history beforehand.' },
    ],
    costMin: 8000,
    costMax: 25000,
    costNotes: 'Priced per area treated (forehead, crow\'s feet, glabella, etc.).',
    keywords: ['botox gurgaon', 'anti aging treatment gurgaon'],
    relatedServices: ['dermal-fillers', 'skin-boosters'],
  },
  {
    id: 'dermal-fillers',
    name: 'Dermal Fillers',
    slug: 'dermal-fillers',
    category: 'skin',
    shortDesc: 'Restore volume and enhance facial contours with hyaluronic-acid fillers.',
    whatIsIt: 'Dermal fillers, typically made of hyaluronic acid, restore lost volume, smooth deep lines, and enhance facial contours such as lips, cheeks, and jawline in a single, precisely administered session.',
    whyItMatters: [
      'Restores natural volume lost with age',
      'Enhances facial contours (lips, cheeks, jawline) subtly',
      'Minimal downtime — most patients resume activities same day',
      'Results are immediate and adjustable',
    ],
    whatToExpect: [
      { title: 'Consultation', duration: '20–30 mins', description: 'We discuss your desired outcome and assess your facial structure.' },
      { title: 'Treatment', duration: '20–30 mins', description: 'Filler is injected in small, controlled amounts with topical numbing for comfort.' },
      { title: 'Aftercare Guidance', duration: '5 mins', description: 'We provide instructions to minimise swelling and optimise results.' },
    ],
    faqs: [
      { q: 'How long do fillers last?', a: 'Typically 6–18 months depending on the area treated and the product used.' },
      { q: 'Is there downtime?', a: 'Minimal — some mild swelling or bruising can occur but usually resolves within a few days.' },
    ],
    costMin: 15000,
    costMax: 40000,
    costNotes: 'Priced per syringe/area — lips, cheeks, and jawline are quoted individually.',
    keywords: ['dermal fillers gurgaon', 'lip fillers cost'],
    relatedServices: ['anti-ageing-and-botox', 'skin-boosters'],
  },
  {
    id: 'hydrafacial',
    name: 'HydraFacial',
    slug: 'hydrafacial',
    category: 'skin',
    shortDesc: 'A deeply cleansing, hydrating facial for instantly refreshed skin.',
    whatIsIt: 'HydraFacial is a multi-step treatment that cleanses, exfoliates, extracts impurities, and infuses the skin with hydrating serums — delivering visibly refreshed, glowing skin with no downtime.',
    whyItMatters: [
      'Suitable for most skin types, including sensitive skin',
      'Visible glow immediately after a single session',
      'No downtime — ideal before events or as regular maintenance',
      'Can be customised with boosters for specific concerns',
    ],
    whatToExpect: [
      { title: 'Cleanse & Exfoliate', duration: '10 mins', description: 'Dead skin cells and surface impurities are gently removed.' },
      { title: 'Extraction', duration: '10 mins', description: 'A vortex-suction tip clears pores of debris painlessly.' },
      { title: 'Hydration Infusion', duration: '15 mins', description: 'Nourishing serums are infused to hydrate and brighten the skin.' },
    ],
    faqs: [
      { q: 'How often should I get a HydraFacial?', a: 'Monthly sessions are a popular maintenance routine for consistent glow.' },
      { q: 'Is there any downtime?', a: 'None — most patients return to normal activities immediately.' },
    ],
    costMin: 2500,
    costMax: 6000,
    keywords: ['hydrafacial gurgaon', 'hydra facial cost'],
    relatedServices: ['acne-and-acne-scar-treatment', 'pigmentation-treatment'],
  },
  {
    id: 'skin-boosters',
    name: 'Skin Boosters',
    slug: 'skin-boosters',
    category: 'skin',
    shortDesc: 'Injectable hydration treatments for smoother, more radiant skin.',
    whatIsIt: 'Skin boosters are micro-injections of hyaluronic acid distributed evenly across the skin to improve hydration, elasticity, and overall texture from within — distinct from fillers, which target specific volume loss.',
    whyItMatters: [
      'Improves overall skin hydration and texture, not just specific areas',
      'Subtle, natural-looking improvement in skin quality',
      'Complements other treatments like facials or fillers',
      'Minimal downtime',
    ],
    whatToExpect: [
      { title: 'Consultation', duration: '15–20 mins', description: 'We assess your skin\'s hydration and texture needs.' },
      { title: 'Treatment', duration: '20–30 mins', description: 'Micro-injections are distributed evenly across the treatment area.' },
      { title: 'Aftercare', duration: '5 mins', description: 'Simple guidance to support optimal absorption and results.' },
    ],
    faqs: [
      { q: 'How many sessions are needed?', a: 'A course of 2–3 sessions, spaced 3–4 weeks apart, is typically recommended for best results.' },
    ],
    costMin: 6000,
    costMax: 18000,
    keywords: ['skin boosters gurgaon'],
    relatedServices: ['dermal-fillers', 'hydrafacial'],
  },
  {
    id: 'laser-hair-removal',
    name: 'Laser Hair Removal',
    slug: 'laser-hair-removal',
    category: 'laser',
    shortDesc: 'Long-lasting hair reduction using safe, modern laser technology.',
    whatIsIt: 'Laser hair removal uses targeted light energy to reduce hair growth at the follicle, offering a longer-lasting alternative to waxing or shaving across nearly any body area.',
    whyItMatters: [
      'Long-term hair reduction versus temporary waxing or shaving',
      'Suitable for most skin types with appropriate laser settings',
      'Faster and less painful than repeated waxing over time',
      'Reduces ingrown hairs and skin irritation from shaving',
    ],
    whatToExpect: [
      { title: 'Skin & Hair Assessment', duration: '15 mins', description: 'We assess skin type and hair colour/thickness to set safe laser parameters.' },
      { title: 'Treatment Session', duration: '15–60 mins', description: 'Duration depends on treatment area; a cooling tip minimises discomfort.' },
      { title: 'Follow-up Sessions', duration: 'Every 4–6 weeks', description: 'Multiple sessions target hair in different growth cycles for lasting reduction.' },
    ],
    faqs: [
      { q: 'Is laser hair removal permanent?', a: 'It provides long-term hair reduction; most patients need occasional maintenance sessions over the years.' },
      { q: 'How many sessions do I need?', a: 'Typically 6–8 sessions for significant, lasting reduction, varying by area and hair type.' },
      { q: 'Does it hurt?', a: 'Most patients describe a mild snapping sensation; cooling technology keeps it comfortable.' },
    ],
    costMin: 1500,
    costMax: 8000,
    costNotes: 'Priced per session, per body area (underarms, legs, face, full body, etc.).',
    keywords: ['laser hair removal gurgaon', 'laser hair reduction cost'],
    relatedServices: ['laser-skin-treatments'],
  },
  {
    id: 'laser-skin-treatments',
    name: 'Laser Skin Treatments',
    slug: 'laser-skin-treatments',
    category: 'laser',
    shortDesc: 'Advanced laser therapies for resurfacing, moles, and skin concerns.',
    whatIsIt: 'Our laser skin treatments address a range of concerns — from birthmarks and moles to overall skin resurfacing — using calibrated laser energy for precise, controlled results with minimal downtime.',
    whyItMatters: [
      'Precise treatment of specific spots, moles, or uneven texture',
      'Minimal downtime compared to surgical alternatives',
      'Stimulates collagen for improved skin texture over time',
      'Customisable intensity based on your skin\'s needs',
    ],
    whatToExpect: [
      { title: 'Consultation', duration: '20 mins', description: 'We evaluate the area of concern and discuss expected outcomes.' },
      { title: 'Treatment', duration: '20–40 mins', description: 'Laser energy is applied to the targeted area under topical numbing if needed.' },
      { title: 'Healing & Follow-up', duration: '1–2 weeks', description: 'Skin heals gradually; follow-up sessions may be recommended for optimal results.' },
    ],
    faqs: [
      { q: 'Is mole/birthmark removal safe?', a: 'Yes, when performed after proper clinical evaluation. Any concerning lesions are referred for biopsy first.' },
    ],
    costMin: 2000,
    costMax: 10000,
    keywords: ['laser mole removal gurgaon', 'laser skin resurfacing'],
    relatedServices: ['laser-hair-removal', 'pigmentation-treatment'],
  },
  {
    id: 'prp-hair-treatment',
    name: 'PRP Hair Treatment',
    slug: 'prp-hair-treatment',
    category: 'hair',
    shortDesc: 'Stimulate natural hair growth using your own platelet-rich plasma.',
    whatIsIt: 'PRP (Platelet-Rich Plasma) therapy uses a concentration of your own blood platelets, injected into the scalp, to stimulate hair follicles and support natural hair growth in areas of thinning.',
    whyItMatters: [
      'Uses your own biological material — no synthetic additives',
      'Minimally invasive with minimal downtime',
      'Can be combined with other hair-fall treatments',
      'Best suited for early-to-moderate thinning',
    ],
    whatToExpect: [
      { title: 'Blood Draw', duration: '10 mins', description: 'A small blood sample is drawn, similar to a routine blood test.' },
      { title: 'PRP Preparation', duration: '15 mins', description: 'The sample is processed in a centrifuge to concentrate the platelets.' },
      { title: 'Scalp Injection', duration: '20–30 mins', description: 'PRP is injected into targeted areas of the scalp using fine needles.' },
      { title: 'Follow-up Sessions', duration: 'Every 4–6 weeks', description: 'A course of sessions is typically recommended for best results.' },
    ],
    faqs: [
      { q: 'How many sessions will I need?', a: 'Most protocols involve 4–6 sessions initially, followed by periodic maintenance.' },
      { q: 'When will I see results?', a: 'Most patients notice reduced shedding within 2–3 months and visible regrowth by 4–6 months.' },
    ],
    costMin: 4000,
    costMax: 10000,
    costNotes: 'Priced per session; a full course is typically quoted at consultation.',
    keywords: ['prp hair treatment gurgaon', 'prp therapy cost'],
    relatedServices: ['hair-fall-treatment'],
  },
  {
    id: 'hair-fall-treatment',
    name: 'Hair Fall Treatment',
    slug: 'hair-fall-treatment',
    category: 'hair',
    shortDesc: 'A personalised diagnostic approach to managing hair loss and thinning.',
    whatIsIt: 'Our hair fall treatment programs start with identifying the underlying cause — hormonal, nutritional, stress-related, or genetic — before recommending a tailored plan that may include topical therapy, PRP, and nutrition counselling.',
    whyItMatters: [
      'Diagnoses the cause rather than treating symptoms alone',
      'Combines dermatological and nutritional approaches',
      'Personalised plans rather than generic hair products',
      'Early intervention improves long-term outcomes',
    ],
    whatToExpect: [
      { title: 'Diagnostic Consultation', duration: '30 mins', description: 'We review your history, examine your scalp, and may recommend blood tests to identify causes.' },
      { title: 'Treatment Plan', duration: '1 visit', description: 'A combination of topical treatment, PRP, and/or nutrition guidance is proposed.' },
      { title: 'Follow-up & Monitoring', duration: 'Every 4–8 weeks', description: 'Progress is tracked and the plan adjusted as needed.' },
    ],
    faqs: [
      { q: 'What causes hair fall?', a: 'Common causes include hormonal changes, nutritional deficiencies, stress, and genetics. We identify your specific cause before treating.' },
      { q: 'How soon will I see improvement?', a: 'Reduced shedding is often noticeable within 6–8 weeks; visible regrowth typically takes 3–6 months.' },
    ],
    costMin: 1000,
    costMax: 6000,
    costNotes: 'Initial consultation fee; ongoing treatment cost depends on the recommended plan.',
    keywords: ['hair fall treatment gurgaon', 'hair loss doctor'],
    relatedServices: ['prp-hair-treatment'],
  },
]

export function getServiceBySlug(category: string, slug: string): Service | undefined {
  return SERVICES.find((s) => s.category === category && s.slug === slug)
}

export function getServicesByTrack(track: Track): Service[] {
  return SERVICES.filter((s) => s.category === track)
}

export function getRelatedServices(service: Service): Service[] {
  return service.relatedServices
    .map((slug) => SERVICES.find((s) => s.slug === slug))
    .filter((s): s is Service => Boolean(s))
}

// Tier-2 services: discoverable via category page text, no dedicated route.
export const OTHER_SERVICES: Record<Track, string[]> = {
  dental: [
    'Automated / Rotary RCT',
    'Cosmetic Laser Dentistry',
    '3D Imaging (CBCT) & Intraoral Scans',
    'Dental X-Rays',
    'Precision Attachment Dentures',
    'Corporate Dental Camps',
  ],
  skin: ['General Skin Treatments', 'Diamond Peel Facial', 'Permanent Make-Up', 'Beauty Care & Glow Treatments'],
  laser: ['Laser Wart & Corn Removal'],
  hair: ['Hair Care Consultation', 'Nutrition Counselling for Hair Health'],
}
