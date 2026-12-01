import { tr } from '../i18n.js';

const backendFromScratch = [
  tr('Entire backend infrastructure', 'Toda a infraestrutura de backend'),
  tr('APIs', 'APIs'),
  tr('Integrations', 'Integrações')
];

export const work = [
  {
    key: 'ploomes', name: 'Ploomes', mono: 'Pl', color: '#6b3df5',
    kind: tr('Enterprise B2B CRM', 'CRM B2B corporativo'),
    built: [
      tr('Architecture design for new microservices', 'Desenho de arquitetura de novos microsserviços'),
      tr('Full-stack development', 'Desenvolvimento full-stack'),
      tr('Bulk data ingestion', 'Ingestão de dados em massa'),
      tr('Integrations', 'Integrações')
    ],
    links: [
      ['Website', 'https://www.ploomes.com/'],
      ['App Store', 'https://apps.apple.com/us/app/ploomes/id1405137541'],
      ['Google Play', 'https://play.google.com/store/apps/details?id=com.ploomes.mobileapp']
    ]
  },
  {
    key: 'haistack', name: 'Haistack.ai', mono: 'H', color: '#0f766e',
    kind: tr('AI legal recruitment', 'Recrutamento jurídico com IA'),
    built: [
      tr('Backend APIs', 'APIs de backend'),
      tr('Bulk data ingestion', 'Ingestão de dados em massa'),
      tr('Data pipelines', 'Pipelines de dados'),
      tr('AI integration', 'Integração com IA')
    ],
    links: [['Website', 'https://haistack.ai/']]
  },
  {
    key: 'pamcard', name: 'Meu Pamcard', mono: 'P', color: '#b45309',
    kind: tr('Digital account for truck drivers (formerly Pambank)', 'Conta digital para caminhoneiros (antigo Pambank)'),
    built: backendFromScratch,
    links: [
      ['App Store', 'https://apps.apple.com/br/app/meu-pamcard/id1569255005'],
      ['Google Play', 'https://play.google.com/store/apps/details?id=br.com.roadcard.pambank']
    ]
  },
  {
    key: 'truckpag', name: 'TruckPag', mono: 'T', color: '#1d4ed8',
    kind: tr('Digital bank for truck drivers', 'Banco digital para caminhoneiros'),
    built: backendFromScratch,
    links: [
      ['App Store', 'https://apps.apple.com/br/app/truckpag/id1635355553'],
      ['Google Play', 'https://play.google.com/store/apps/details?id=br.com.truckpag']
    ]
  },
  {
    key: 'iconic', name: 'ICONIC', mono: 'I', color: '#be123c',
    kind: tr('Field price research', 'Pesquisa de preços em campo'),
    built: backendFromScratch,
    links: [['App Store', 'https://apps.apple.com/br/app/iconic-pesquisa/id1283387838']]
  }
];
