export interface Expert {
  name: string
  role: string
  /** RERA agent registration — placeholder */
  reraId: string
  cities: string[]
  languages: string[]
  bio: string
  /** areas within the cities */
  areas: string
  /** real count only — null shows a Sample placeholder (brief §7.14) */
  dealsClosed: number | null
  /** real team photo only, never AI or stock (brief §9.5) — null shows a monogram */
  photo: string | null
}

/** Brief §7.14 — Meet our experts */
export const expertsSection = {
  eyebrow: 'Meet our experts',
  heading: 'People you can call by name',
  sub: 'Real people, RERA-registered, who stay with you from the first call to registration day.',
  sampleNote: 'Sample profiles. Real team photos and details replace these before launch.',
  bookCall: 'Book a call',
  dealsLabel: 'Deals closed',
}

// SAMPLE — replace before launch. All people below are illustrative, not real.
export const experts: Expert[] = [
  {
    name: 'Arjun Mehra',
    areas: '[Dwarka, Sector 50–57]',
    dealsClosed: null,
    role: 'Senior property expert',
    reraId: 'RERA Agent No. [XXXX]',
    cities: ['Delhi NCR', 'Gurugram'],
    languages: ['Hindi', 'English'],
    bio: 'Twelve years helping families sell flats and builder floors across NCR. Known for straight answers on pricing.',
    photo: null,
  },
  {
    name: 'Kavita Despande',
    areas: '[Baner, Kharadi]',
    dealsClosed: null,
    role: 'Relationship manager, Gold tier',
    reraId: 'RERA Agent No. [XXXX]',
    cities: ['Pune', 'Mumbai'],
    languages: ['Marathi', 'Hindi', 'English'],
    bio: 'Handles villa and commercial deals end to end — from first visit to namantaran.',
    photo: null,
  },
  {
    name: 'Mohammed Faisal',
    areas: '[Gomti Nagar, Hazratganj]',
    dealsClosed: null,
    role: 'Legal & title specialist',
    reraId: 'RERA Agent No. [XXXX]',
    cities: ['Lucknow', 'Kanpur'],
    languages: ['Hindi', 'Urdu', 'English'],
    bio: 'Specialises in sada chitthi regularisation and land record corrections in Uttar Pradesh.',
    photo: null,
  },
  {
    name: 'Shruti Reddy',
    areas: '[Gachibowli, Whitefield]',
    dealsClosed: null,
    role: 'Investment advisor',
    reraId: 'RERA Agent No. [XXXX]',
    cities: ['Hyderabad', 'Bangalore'],
    languages: ['Telugu', 'Kannada', 'English'],
    bio: 'Guides plot and pre-leased investments with full data on every recommendation.',
    photo: null,
  },
  {
    name: 'Harpreet Singh',
    areas: '[Mohali, South Delhi]',
    dealsClosed: null,
    role: 'NRI desk lead',
    reraId: 'RERA Agent No. [XXXX]',
    cities: ['Delhi NCR', 'Chandigarh'],
    languages: ['Punjabi', 'Hindi', 'English'],
    bio: 'Runs sales for owners abroad — power of attorney, video inspections and repatriation guidance.',
    photo: null,
  },
]
