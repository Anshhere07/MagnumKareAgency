# Approved Sitemap — MagnumKare HealthTech Agency Pvt. Ltd.

## Main Routes
| Route | Page Purpose | Status |
| :--- | :--- | :--- |
| `/` | Home (preserved existing page; redesign scheduled for Phase 2) | Active |
| `/marketing` | Healthcare Digital Marketing division hub | Active |
| `/technology` | Healthcare Technology & Software Development division hub | Active |
| `/portfolio` | Our Work overview (case studies & concept projects) | Active |
| `/about` | Company overview & dual-division positioning | Active |
| `/about/team` | Leadership & operational hubs | Active |
| `/contact` | Verified contact channels & consultation intake shell | Active |
| `/careers` | Careers route scaffold | Active |

## Healthcare Digital Marketing Services (`/marketing/*`)
| Route | Service | Source |
| :--- | :--- | :--- |
| `/marketing/seo` | Healthcare SEO | `src/app/marketing/[slug]/page.tsx` |
| `/marketing/aeo-geo` | AEO & GEO | `src/app/marketing/[slug]/page.tsx` |
| `/marketing/social-media-marketing` | Social Media Marketing | `src/app/marketing/[slug]/page.tsx` |
| `/marketing/graphic-design` | Graphic Design | `src/app/marketing/[slug]/page.tsx` |
| `/marketing/video-production` | Video Production | `src/app/marketing/[slug]/page.tsx` |
| `/marketing/google-ads` | Google Ads | `src/app/marketing/[slug]/page.tsx` |
| `/marketing/meta-ads` | Meta Ads | `src/app/marketing/[slug]/page.tsx` |
| `/marketing/patient-acquisition` | Patient Acquisition | `src/app/marketing/[slug]/page.tsx` |
| `/marketing/content-marketing` | Content Marketing | `src/app/marketing/[slug]/page.tsx` |

## Healthcare Technology Services (`/technology/*`)
| Route | Service | Source |
| :--- | :--- | :--- |
| `/technology/website-development` | Website Development | `src/app/technology/[slug]/page.tsx` |
| `/technology/web-applications` | Web Applications | `src/app/technology/[slug]/page.tsx` |
| `/technology/clinic-emr-ehr` | Clinic EMR / EHR | `src/app/technology/[slug]/page.tsx` |
| `/technology/pharmacy-software` | Pharmacy Software | `src/app/technology/[slug]/page.tsx` |
| `/technology/hospital-erp` | Hospital ERP | `src/app/technology/[slug]/page.tsx` |
| `/technology/custom-software` | Custom Software | `src/app/technology/[slug]/page.tsx` |
| `/technology/ai-chatbots` | AI Chatbots | `src/app/technology/[slug]/page.tsx` |
| `/technology/crm-patient-portals` | CRM & Patient Portals | `src/app/technology/[slug]/page.tsx` |
| `/technology/automation` | Workflow Automation | `src/app/technology/[slug]/page.tsx` |

## Portfolio Routes (`/portfolio/*`)
| Route | Purpose | Source |
| :--- | :--- | :--- |
| `/portfolio/case-studies` | Verified client case studies | `src/app/portfolio/case-studies/page.tsx` |
| `/portfolio/concept-projects` | HealthTech concept projects archive | `src/app/portfolio/concept-projects/page.tsx` |
| `/portfolio/[slug]` | Dynamic project detail route (`generateStaticParams`) | `src/app/portfolio/[slug]/page.tsx` |

## Legal Routes
| Route | Document | Source |
| :--- | :--- | :--- |
| `/privacy-policy` | Privacy Policy | `src/app/privacy-policy/page.tsx` |
| `/terms-and-conditions` | Terms & Conditions | `src/app/terms-and-conditions/page.tsx` |
| `/cookie-policy` | Cookie Policy | `src/app/cookie-policy/page.tsx` |

## Legacy Routes (Preserved for Backward Compatibility)
- `/services`, `/services/[slug]`
- `/clients`, `/clients/[slug]`
