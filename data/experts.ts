export interface Expert {
  name: string
  role: string
  /** RERA agent registration — placeholder */
  reraId: string
  cities: string[]
  languages: string[]
  bio: string
  /** path under /public/images */
  photo: string
}

export const expertsSectionTitle = 'People you can call by name'

// SAMPLE — replace before launch. All people below are illustrative, not real.
export const experts: Expert[] = [
  {
    name: 'Arjun Mehra',
    role: 'Senior property expert',
    reraId: 'RERA Agent No. [XXXX]',
    cities: ['Delhi NCR', 'Gurugram'],
    languages: ['Hindi', 'English'],
    bio: 'Twelve years helping families sell flats and builder floors across NCR. Known for straight answers on pricing.',
    photo: '/images/expert-1.png',
  },
  {
    name: 'Kavita Despande',
    role: 'Relationship manager, Gold tier',
    reraId: 'RERA Agent No. [XXXX]',
    cities: ['Pune', 'Mumbai'],
    languages: ['Marathi', 'Hindi', 'English'],
    bio: 'Handles villa and commercial deals end to end — from first visit to namantaran.',
    photo: '/images/expert-2.png',
  },
  {
    name: 'Mohammed Faisal',
    role: 'Legal & title specialist',
    reraId: 'RERA Agent No. [XXXX]',
    cities: ['Lucknow', 'Kanpur'],
    languages: ['Hindi', 'Urdu', 'English'],
    bio: 'Specialises in sada chitthi regularisation and land record corrections in Uttar Pradesh.',
    photo: '/images/expert-3.png',
  },
  {
    name: 'Shruti Reddy',
    role: 'Investment advisor',
    reraId: 'RERA Agent No. [XXXX]',
    cities: ['Hyderabad', 'Bangalore'],
    languages: ['Telugu', 'Kannada', 'English'],
    bio: 'Guides plot and pre-leased investments with full data on every recommendation.',
    photo: '/images/expert-4.png',
  },
  {
    name: 'Harpreet Singh',
    role: 'NRI desk lead',
    reraId: 'RERA Agent No. [XXXX]',
    cities: ['Delhi NCR', 'Chandigarh'],
    languages: ['Punjabi', 'Hindi', 'English'],
    bio: 'Runs sales for owners abroad — power of attorney, video inspections and repatriation guidance.',
    photo: '/images/expert-5.png',
  },
]
