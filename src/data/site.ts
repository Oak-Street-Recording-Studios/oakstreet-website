export const site = {
  name: 'Oak Street Recording Studios',
  description:
    "Oak Street Recording Studios in Patchogue, NY. Five creative spaces, vintage tape machines, rare keyboards and Long Island's only Reverbophone.",
  email: 'contact@oakstreet.music',
  address: { street: '14B Oak Street', city: 'Patchogue', state: 'NY', zip: '11772' },
  instagram: 'https://www.instagram.com/oakstreetrecordingstudios/',
  youtube: 'https://www.youtube.com/@OakStRecordingStudios',
};

// Top menu. Add, remove or reorder tabs here.
export const nav = [
  { label: 'About Us', href: '/about' },
  { label: 'The Studios', href: '/studios' },
  { label: 'Our Gear', href: '/gear' },
  { label: 'Oak Street Sessions', href: 'https://www.youtube.com/@OakStRecordingStudios', external: true },
  { label: 'Marketplace', href: '/shop' },
  { label: 'Location', href: '/location' },
  { label: 'Contact', href: '/contact' },
];

// Choices in the contact form's "Services" dropdown.
export const contactServices = ['Sessions and Production', 'Business and Partnerships', 'General Inquiries'];
