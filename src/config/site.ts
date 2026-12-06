export const siteConfig = {
  name: 'MagnumKare',
  legalName: 'MagnumKare HealthTech Agency Pvt. Ltd.',
  tagline: 'Healthcare Digital Marketing & Healthcare Technology Solutions',
  url: 'https://www.magnumkare.in',
  divisions: [
    {
      id: 'marketing' as const,
      name: 'Healthcare Digital Marketing',
      href: '/marketing',
      description:
        'Search visibility, AI answer optimization, paid acquisition, creative production, and patient growth systems built for healthcare providers.',
    },
    {
      id: 'technology' as const,
      name: 'Healthcare Technology & Software Development',
      href: '/technology',
      description:
        'Custom healthcare websites, web applications, clinic EMR/EHR, pharmacy software, hospital ERP, AI chatbots, and workflow automation.',
    },
  ],
  targetCustomers: [
    'Hospitals',
    'Clinics',
    'Individual Doctors',
    'Diagnostic Centres',
    'Healthcare Businesses',
  ],
  offices: [
    {
      name: 'Shahjahanpur Office',
      addressLine1: 'Sector 1, Avas Vikas, Shahjahanpur',
      addressLine2: 'Uttar Pradesh 242001, India',
    },
    {
      name: 'Bengaluru Office',
      addressLine1: 'Electronics City Phase 1',
      addressLine2: 'Bengaluru, Karnataka 560100, India',
    },
  ],
  contacts: [
    {
      email: 'vivek@magnumkare.com',
      phoneDisplay: '+91 87076 65217',
      phoneHref: 'tel:+918707665217',
    },
    {
      email: 'aditya@magnumkare.in',
      phoneDisplay: '+91 78348 81186',
      phoneHref: 'tel:+917834881186',
    },
  ],
  social: {
    linkedin: 'https://www.linkedin.com/company/magnumkare',
  },
} as const;
