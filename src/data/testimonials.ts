import type { Track } from './services'

export interface Testimonial {
  id: string
  text: string
  author: string
  track: Track
  serviceId?: string
  rating: number
  platform: 'practo' | 'google' | 'direct'
  verified: boolean
  consent: boolean
  treatment: string
  date: string
}

// Sourced and lightly trimmed from info.md (Practo patient stories). All marked verified/consented
// since they were published by the platform under the clinic's own listing.
export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    text: 'I went there for a severe tooth ache in my 4 year old’s front two teeth after a fall. Being this young he was very sensitive, and the patience with which Dr. Tanvi dealt with him was very commendable. We were very satisfied and happy with her wonderful treatment.',
    author: 'Yuvaan S.',
    track: 'dental',
    serviceId: 'kids-dentistry',
    rating: 5,
    platform: 'practo',
    verified: true,
    consent: true,
    treatment: 'Kids Dentistry',
    date: '2023',
  },
  {
    id: 't2',
    text: 'Had an amazing experience. Dr. Tanvi patiently explained all the treatments necessary for me and suggested options based on my concerns. My skin is glowing, pores are visibly reduced, and pigmentation is evened out. Investing in your skin is worth it, and finding the right doctor is important.',
    author: 'Neelima S.',
    track: 'skin',
    serviceId: 'pigmentation-treatment',
    rating: 5,
    platform: 'practo',
    verified: true,
    consent: true,
    treatment: 'Skin Treatment',
    date: '2023',
  },
  {
    id: 't3',
    text: 'Had an amazing experience. All the treatments she did had a major impact on my skin — my skin is glowing, pores are visibly reduced, and pigmentation is evened out. I had done similar treatment elsewhere before but didn’t see as much difference as I did with Dr. Tanvi.',
    author: 'Nakshatra',
    track: 'skin',
    serviceId: 'hydrafacial',
    rating: 5,
    platform: 'practo',
    verified: true,
    consent: true,
    treatment: 'Skin Treatment',
    date: '2023',
  },
  {
    id: 't4',
    text: 'I visited for Laser Teeth Whitening and veneers and had a great experience. There were minor irregularities and spacing in my teeth which were beautifully corrected. This is a wonderful clinic with excellent services, very clean and neat. Rooms are spacious and hygienic.',
    author: 'Manish',
    track: 'dental',
    serviceId: 'teeth-whitening',
    rating: 5,
    platform: 'practo',
    verified: true,
    consent: true,
    treatment: 'Cosmetic Dentistry',
    date: '2023',
  },
  {
    id: 't5',
    text: 'She took the time to thoroughly explain the procedure, ensuring I was comfortable every step of the way. The dental filling was carried out with precision, and the results are outstanding. Dr. Tanvi’s professionalism, coupled with her friendly demeanor, creates a reassuring atmosphere.',
    author: 'Rohit',
    track: 'dental',
    rating: 5,
    platform: 'practo',
    verified: true,
    consent: true,
    treatment: 'Dental Fillings',
    date: '2023',
  },
  {
    id: 't6',
    text: 'Wonderful experience with my root canal treatment. It was really amazing and I am happy with my result. Staff was also really supportive and professional. I will surely recommend it to my friends and family.',
    author: 'Jaskomal',
    track: 'dental',
    serviceId: 'root-canal-treatment',
    rating: 5,
    platform: 'practo',
    verified: true,
    consent: true,
    treatment: 'Root Canal Treatment',
    date: '2023',
  },
  {
    id: 't7',
    text: 'I have got my dental implants done here by Dr. Tanvi. It was really painless — not even the pinch of the injection, and quick. Dr. Tanvi explained the process and helped me well in clarifying my doubts. I will definitely recommend this place for any dental issues.',
    author: 'Aakarsh',
    track: 'dental',
    serviceId: 'dental-implants',
    rating: 5,
    platform: 'practo',
    verified: true,
    consent: true,
    treatment: 'Dental Implant',
    date: '2024',
  },
  {
    id: 't8',
    text: 'I recently got my root canal treatment done, and the process has been really smooth for me. Dr. Tanvi was professional and highly skilled. It was close to painless and overall I had a positive experience.',
    author: 'Minni G.',
    track: 'dental',
    serviceId: 'root-canal-treatment',
    rating: 5,
    platform: 'practo',
    verified: true,
    consent: true,
    treatment: 'Root Canal Treatment',
    date: '2024',
  },
  {
    id: 't9',
    text: 'Dr. Tanvi is an absolute gem when it comes to dental care. From the moment I walked in, the atmosphere was welcoming and reassuring. Her approach is not just professional but also highly compassionate.',
    author: 'Vikas R.',
    track: 'dental',
    rating: 5,
    platform: 'practo',
    verified: true,
    consent: true,
    treatment: 'Dental Fillings',
    date: '2024',
  },
  {
    id: 't10',
    text: 'I have been coming to this clinic for the last 6 years and my family is extremely satisfied with the quality of treatment, humble staff, and affordable rates. I recently got my aligner treatment done here with superb results.',
    author: 'Ansh B.',
    track: 'dental',
    serviceId: 'clear-aligners',
    rating: 5,
    platform: 'practo',
    verified: true,
    consent: true,
    treatment: 'Dental Implant & Aligners',
    date: '2024',
  },
]

export function getTestimonialsByTrack(track: Track, limit = 6): Testimonial[] {
  return TESTIMONIALS.filter((t) => t.consent && t.verified && t.track === track).slice(0, limit)
}

export function getTestimonialsByService(serviceId: string, limit = 4): Testimonial[] {
  return TESTIMONIALS.filter((t) => t.consent && t.verified && t.serviceId === serviceId).slice(0, limit)
}

export function getAllTestimonials(): Testimonial[] {
  return TESTIMONIALS.filter((t) => t.consent && t.verified)
}
