/* ============================================================
   Dembra Dental Clinic — Central Configuration
   Edit the values in this file to update site content.
   Everything the components render is sourced from here.
   ============================================================ */

// ---------- Types ----------

interface ClinicInfo {
  name: string;
  shortName: string;
  whatsappNumber: string; // digits only, with country code, no +
  whatsappDisplay: string;
  googleMapsUrl: string;
  addressLine: string;
  defaultWhatsappMessage: string;
}

interface DoctorInfo {
  id: string;
  name: string;
  specialty: string;
  bio: string;
  image: string;
}

interface ServiceInfo {
  id: string;
  name: string;
  description: string;
  icon: 'tooth' | 'sparkle' | 'implant' | 'braces' | 'smile' | 'child';
}

interface StatInfo {
  id: string;
  value: number;
  suffix: string;
  label: string;
}

interface TestimonialInfo {
  id: string;
  name: string;
  city: string;
  quote: string;
}

interface FaqInfo {
  id: string;
  question: string;
  answer: string;
}

// ---------- Clinic info ----------
// NOTE: Name, WhatsApp number, and Google Maps link are confirmed values
// from the clinic — do not change without checking with the clinic owner.

const whatsappNumberRaw = '+92 333 2410839';

const CLINIC: ClinicInfo = {
  name: 'Dembra Dental Clinic',
  shortName: 'Dembra',
  whatsappNumber: whatsappNumberRaw.replace(/[^\d]/g, ''), // -> 923332410839
  whatsappDisplay: whatsappNumberRaw,
  googleMapsUrl: 'https://maps.app.goo.gl/DPoB44kedDevt9BG8?g_st=ac',
  addressLine: 'Pakistan',
  defaultWhatsappMessage: 'Hello Dembra Dental Clinic, I would like to book a dental appointment.',
};

function buildWhatsappUrl(message?: string): string {
  const text = encodeURIComponent(message || CLINIC.defaultWhatsappMessage);
  return `https://wa.me/${CLINIC.whatsappNumber}?text=${text}`;
}

// ---------- Images ----------
// Central image map so assets can be swapped by editing paths only.

const IMAGES = {
  hero: 'images/hero.webp',
  clinic: 'images/clinic.webp',
  smileBeforeAfter: 'images/smile-before-after.webp',
  doctors: {
    hamza: 'images/doctor-hamza.webp',
    ayesha: 'images/doctor-ayesha.webp',
    bushra: 'images/doctor-bushra.webp',
    yousuf: 'images/doctor-yousuf.webp',
  },
};

// ---------- Doctors ----------
// DEMO CONTENT: names, specialties and bios below are editable placeholders
// mapped to the supplied portraits. Confirm exact titles/qualifications
// with the clinic before publishing.

const DOCTORS: DoctorInfo[] = [
  {
    id: 'hamza',
    name: 'Dr. Hamza',
    specialty: 'General & Restorative Dentist',
    bio: 'Focused on routine care, fillings, and long-term oral health for the whole family.',
    image: IMAGES.doctors.hamza,
  },
  {
    id: 'ayesha',
    name: 'Dr. Ayesha',
    specialty: 'Cosmetic Dentist',
    bio: 'Works with patients on smile aesthetics, whitening, and confidence-building treatments.',
    image: IMAGES.doctors.ayesha,
  },
  {
    id: 'bushra',
    name: 'Dr. Bushra',
    specialty: 'Orthodontist',
    bio: 'Specializes in alignment and bite correction, for both teens and adults.',
    image: IMAGES.doctors.bushra,
  },
  {
    id: 'yousuf',
    name: 'Dr. Yousuf',
    specialty: 'Pediatric & Preventive Dentist',
    bio: 'Gentle, patient-first dental care designed to keep younger patients comfortable.',
    image: IMAGES.doctors.yousuf,
  },
];

// ---------- Services ----------

const SERVICES: ServiceInfo[] = [
  {
    id: 'general',
    name: 'General Dentistry',
    description: 'Routine checkups, cleanings, fillings, and preventive dental care.',
    icon: 'tooth',
  },
  {
    id: 'whitening',
    name: 'Teeth Whitening',
    description: 'Professional whitening treatments for a brighter smile.',
    icon: 'sparkle',
  },
  {
    id: 'implants',
    name: 'Dental Implants',
    description: 'Modern tooth replacement solutions.',
    icon: 'implant',
  },
  {
    id: 'orthodontics',
    name: 'Orthodontics',
    description: 'Solutions designed to help improve tooth alignment.',
    icon: 'braces',
  },
  {
    id: 'cosmetic',
    name: 'Cosmetic Dentistry',
    description: 'Treatments focused on enhancing your smile.',
    icon: 'smile',
  },
  {
    id: 'pediatric',
    name: 'Pediatric Dentistry',
    description: 'Gentle dental care for children.',
    icon: 'child',
  },
];

// ---------- Trust statistics ----------
// DEMO CONTENT: replace with the clinic's verified figures before launch.

const STATS: StatInfo[] = [
  { id: 'years', value: 10, suffix: '+', label: 'Years Of Experience' },
  { id: 'patients', value: 5000, suffix: '+', label: 'Patients Served' },
  { id: 'treatments', value: 15, suffix: '+', label: 'Dental Treatments' },
  { id: 'rating', value: 4.9, suffix: '/5', label: 'Patient Rating' },
];

// ---------- Testimonials ----------
// DEMO CONTENT: placeholder reviews structured for easy replacement with
// verified patient testimonials.

const TESTIMONIALS: TestimonialInfo[] = [
  {
    id: 't1',
    name: 'Ayesha Khan',
    city: 'Karachi',
    quote: 'The team was professional, friendly, and made my visit very comfortable.',
  },
  {
    id: 't2',
    name: 'Muhammad Hamza',
    city: 'Karachi',
    quote: 'I was nervous about visiting the dentist, but the experience was much easier than I expected.',
  },
  {
    id: 't3',
    name: 'Maham Ahmed',
    city: 'Lahore',
    quote: 'Everything was explained clearly and the staff was very helpful.',
  },
  {
    id: 't4',
    name: 'Ali Raza',
    city: 'Islamabad',
    quote: 'A very clean and welcoming dental experience.',
  },
];

// ---------- FAQ ----------

const FAQS: FaqInfo[] = [
  {
    id: 'f1',
    question: 'Do you accept new patients?',
    answer: 'Yes, Dembra Dental Clinic welcomes new patients. Reach out on WhatsApp and our team will help you get started.',
  },
  {
    id: 'f2',
    question: 'How can I book an appointment?',
    answer: 'You can use the "Book An Appointment" tool on this site, or message us directly on WhatsApp — whichever is easier for you.',
  },
  {
    id: 'f3',
    question: 'Do you offer teeth whitening?',
    answer: 'Yes, professional teeth whitening is one of our core services. Message us on WhatsApp to ask about options.',
  },
  {
    id: 'f4',
    question: 'Do you treat children?',
    answer: 'Yes, our pediatric dentistry service is built around gentle, patient-first care for younger patients.',
  },
  {
    id: 'f5',
    question: 'How often should I visit the dentist?',
    answer: 'Most dentists recommend a checkup roughly every six months, though it can vary based on your individual needs — ask our team for guidance.',
  },
  {
    id: 'f6',
    question: 'Do you offer emergency dental care?',
    answer: 'For urgent dental concerns, message us on WhatsApp right away and we\u2019ll advise on the fastest way to be seen.',
  },
  {
    id: 'f7',
    question: 'What should I bring to my appointment?',
    answer: 'Please bring any previous dental records or X-rays if you have them, along with a valid form of ID.',
  },
];

// ---------- Appointment booking options ----------

const APPOINTMENT_SERVICES: string[] = [
  'General Dentistry',
  'Teeth Whitening',
  'Dental Implants',
  'Orthodontics',
  'Cosmetic Dentistry',
  'Pediatric Dentistry',
  'Other',
];

const APPOINTMENT_TIMES: string[] = [
  '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
  '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM',
];

// ---------- Smile quiz ----------

interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
}

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'When was your last dental checkup?',
    options: ['Within 6 months', '6\u201312 months ago', 'Over a year ago', 'Not sure'],
  },
  {
    id: 'q2',
    question: 'Are you interested in whitening?',
    options: ['Yes, very interested', 'Maybe', 'Not right now'],
  },
  {
    id: 'q3',
    question: 'Are you interested in improving tooth alignment?',
    options: ['Yes', 'Maybe someday', 'Not interested'],
  },
  {
    id: 'q4',
    question: 'Do you experience tooth sensitivity?',
    options: ['Often', 'Sometimes', 'Rarely or never'],
  },
];
