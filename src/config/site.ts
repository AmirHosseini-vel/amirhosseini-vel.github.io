export const site = {
  url: 'https://amirhosseini-vel.github.io', // GitHub Pages user site; replace when a custom domain is configured
  name: 'Amir Hosseini',
  monogram: 'AH',
  title: 'Automation Developer',
  description: 'I build practical automation solutions that connect business systems, APIs, and AI to simplify repetitive processes and improve operational efficiency.',
  headline: 'Business Automation & Systems Integration',
  heroText: 'Secure, maintainable workflows connecting APIs, CRM platforms, and AI-powered services',
  email: 'amirmahdihosseini220@gmail.com',
  emailSubject: 'Project Inquiry',
  social: {
    github: 'https://github.com/AmirHosseini-vel' as string | null,
    x: 'https://x.com/AmirHosseini220' as string | null,
    xMessage: null as string | null,
    youtube: null as string | null,
    linkedin: null as string | null,
    telegram: null as string | null,
  },
  nav: [
    { label: 'Home', href: '/' },
    { label: 'Projects', href: '/#projects' },
    { label: 'About', href: '/#about' },
  ],
};

export const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${site.email}&su=${encodeURIComponent(site.emailSubject)}`;
export const mailtoUrl = `mailto:${site.email}?subject=${encodeURIComponent(site.emailSubject)}`;
