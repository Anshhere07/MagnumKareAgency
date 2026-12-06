export interface ClientData {
  id: string;
  slug: string;
  name: string;
  category: string;
  description: string;
  metrics: { label: string; value: string }[];
  color: string;
  services: string[];
  websiteUrl?: string;
  instagramUrl?: string;
  isComingSoon?: boolean;
  imageUrl?: string;
}

export const clientsData: ClientData[] = [
  {
    id: 'satyanand-hospital',
    slug: 'satyanand-hospital',
    name: 'Satyanand Hospital',
    category: 'Healthcare Digital Transformation',
    description: 'A professional and user-friendly digital ecosystem optimizing hospital services and patient acquisition.',
    metrics: [
      { label: 'Appointments', value: '+45%' },
      { label: 'Search Traffic', value: '+120%' },
      { label: 'Patient Trust', value: 'High' }
    ],
    color: 'from-accent-blue/20 to-accent-cyan/5',
    services: ['Website', 'Social Media', 'SEO'],
    websiteUrl: 'https://www.satyanandhospital.co.in/',
    instagramUrl: 'https://www.instagram.com/satyanandhospitalpvt.ltd/',
    imageUrl: '/images/clients/satyanand-hospital.png',
  },
  {
    id: 'jagmohan-lal-hospital',
    slug: 'jagmohan-lal-hospital',
    name: 'Jagmohan Lal Hospital',
    category: 'Medical Web & SEO',
    description: 'Modern healthcare platform ensuring seamless functionality and regional search dominance.',
    metrics: [
      { label: 'Local Visibility', value: '+68%' },
      { label: 'Load Speed', value: '<1s' },
      { label: 'Engagement', value: '+85%' }
    ],
    color: 'from-accent-violet/20 to-primary/5',
    services: ['Website', 'Social Media', 'SEO'],
    websiteUrl: 'https://jagmohanlalhospital.in/',
    instagramUrl: 'https://www.instagram.com/jagmohanlalhospital/',
    isComingSoon: true,
    imageUrl: '/images/clients/jagmohan-hospital.png',
  },
  {
    id: 'varnika-healthcare',
    slug: 'varnika-healthcare',
    name: 'Varnika Healthcare',
    category: 'Dermatology Marketing',
    description: 'Elevating clinical trust and online presence for specialized dermatology services.',
    metrics: [
      { label: 'Brand Trust', value: 'Enhanced' },
      { label: 'Social Growth', value: '+150%' },
      { label: 'Conversions', value: '+30%' }
    ],
    color: 'from-primary/20 to-accent-blue/5',
    services: ['Website', 'Social Media', 'SEO'],
    websiteUrl: 'https://drushachandraderma.com/',
    instagramUrl: 'https://www.instagram.com/dr_usha_chandra_dermatologist/',
    imageUrl: '/images/clients/varnika-healthcare.png',
  },
  {
    id: 'neeraj-chest-care',
    slug: 'neeraj-chest-care',
    name: 'Neeraj Chest Care Center',
    category: 'Specialized Social Strategy',
    description: 'Targeted social media campaigns to educate and engage the community on respiratory health.',
    metrics: [
      { label: 'Followers', value: '+210%' },
      { label: 'Reach', value: '10k+' },
      { label: 'Awareness', value: 'Scaled' }
    ],
    color: 'from-accent-cyan/20 to-accent-violet/5',
    services: ['Social Media'],
    instagramUrl: 'https://www.instagram.com/chestphysician.spn/',
    imageUrl: '/images/clients/neeraj-instagram.png',
  },
  {
    id: 'jain-hospital',
    slug: 'jain-hospital',
    name: 'Jain Hospital',
    category: 'Comprehensive Healthcare IT',
    description: 'End-to-end digital footprint establishment for a leading regional healthcare provider.',
    metrics: [
      { label: 'Patient Inquiries', value: '+55%' },
      { label: 'SEO Ranking', value: 'Top 3' },
      { label: 'UX Score', value: '98/100' }
    ],
    color: 'from-accent-blue/20 to-primary/5',
    services: ['Website', 'Social Media', 'SEO'],
    websiteUrl: 'https://jainhospitalspn.in/',
    imageUrl: '/images/clients/jain-hospital.png',
  },
  {
    id: 'umeed-ivf',
    slug: 'umeed-ivf',
    name: 'Umeed IVF',
    category: 'Fertility Clinic Branding',
    description: 'Empathetic and high-converting social media storytelling for fertility care.',
    metrics: [
      { label: 'Lead Quality', value: '+40%' },
      { label: 'Community', value: 'Engaged' },
      { label: 'Brand Voice', value: 'Defined' }
    ],
    color: 'from-accent-violet/20 to-accent-blue/5',
    services: ['Social Media'],
    instagramUrl: 'https://www.instagram.com/umeedivf/',
    imageUrl: '/images/clients/umeed-instagram.png',
  },
  {
    id: 'firstcry-intellitots',
    slug: 'firstcry-intellitots',
    name: 'FirstCry Intellitots',
    category: 'Education Marketing',
    description: 'Dynamic social media presence to drive preschool enrollments and parent engagement.',
    metrics: [
      { label: 'Enrollments', value: '+35%' },
      { label: 'Engagement', value: '+120%' },
      { label: 'Local Reach', value: 'Maximized' }
    ],
    color: 'from-primary/20 to-accent-violet/5',
    services: ['Social Media'],
    instagramUrl: 'https://www.instagram.com/firstcryintellitotsawasvikas/',
    imageUrl: '/images/clients/firstcry-instagram.png',
  },
  {
    id: 'makoons-preschool',
    slug: 'makoons-preschool',
    name: 'Makoons Preschool',
    category: 'Early Education Growth',
    description: 'Building a vibrant online community for parents through strategic social media management.',
    metrics: [
      { label: 'Inquiries', value: '+45%' },
      { label: 'Impressions', value: '50k+' },
      { label: 'Brand Recall', value: 'High' }
    ],
    color: 'from-accent-cyan/20 to-primary/5',
    services: ['Social Media'],
    instagramUrl: 'https://www.instagram.com/shahjahanpur_makoons_/',
    imageUrl: '/images/clients/makoons-preschool.png',
  },
  {
    id: 'neuromat',
    slug: 'neuromat',
    name: 'Neuromat',
    category: 'Health-Tech Ecosystem',
    description: 'A complete technological overhaul including Clinic ERP, automated workflows, and omni-channel ads.',
    metrics: [
      { label: 'Automation', value: '100%' },
      { label: 'Operational Cost', value: '-30%' },
      { label: 'Ad ROI', value: '4.5x' }
    ],
    color: 'from-accent-blue/20 to-accent-violet/5',
    services: ['Branding & Strategy', 'Social Media', 'Website', 'Clinic ERP', 'Google & Meta Ads'],
    isComingSoon: true,
  },
  {
    id: 'vardan-hospital',
    slug: 'vardan-hospital',
    name: 'Vardan Hospital',
    category: 'Hospital Digital Infrastructure',
    description: 'Scalable web architecture and search engine dominance for advanced clinical services.',
    metrics: [
      { label: 'Platform Stability', value: '99.9%' },
      { label: 'Organic Traffic', value: '+180%' },
      { label: 'Conversion', value: '+22%' }
    ],
    color: 'from-accent-violet/20 to-accent-cyan/5',
    services: ['Social Media', 'Website', 'SEO'],
    websiteUrl: 'https://vardanhospital.net/',
    imageUrl: '/images/clients/vardan-hospital.png',
  }
];
