import { tr } from '../i18n.js';

export const profile = {
  name: 'Israel Gouveia',
  firstName: 'Israel',
  years: '5+',
  role: tr('Backend Software Engineer', 'Engenharia de Software Backend'),
  place: tr('Based in Brasília, Brazil', 'De Brasília, Brasil'),
  timeZone: 'America/Sao_Paulo', // Brasília time
  github: 'https://github.com/Israelgrs',
  linkedin: 'https://www.linkedin.com/in/israel-gouveia-0/',
  email: '', // optional: when filled, an email link shows up in the footer
  photo: 'assets/portrait.jpg',
  stats: [
    { value: '5+', label: tr('years', 'anos') },
    { value: '5', label: tr('products', 'produtos') },
    { value: '3', label: tr('backend stacks', 'stacks backend') }
  ]
};
