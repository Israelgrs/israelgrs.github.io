import { tr } from '../i18n.js';

// `period` is optional. Fill it in (e.g. '03/2024 · now') to show dates on the right.
export const experience = [
  {
    org: 'Ploomes', mono: 'Pl', now: true, period: tr('now', 'atual'),
    role: tr('Software Engineer', 'Engenharia de Software'),
    points: [
      tr('Building backend microservices for an enterprise B2B CRM.', 'Construção de microsserviços de backend para um CRM B2B corporativo.'),
      tr('Built a dedicated sandbox environment so enterprise clients can safely validate CRM configurations before going to production.', 'Criei um ambiente sandbox dedicado para clientes corporativos validarem configurações do CRM com segurança antes de ir para produção.'),
      tr('Designed bulk data ingestion pipelines, sales reporting, goal tracking, and integrations with Microsoft services and Facebook Leads.', 'Projetei pipelines de ingestão em massa, relatórios de vendas, acompanhamento de metas e integrações com serviços Microsoft e Facebook Leads.')
    ]
  },
  {
    org: 'Haistack.ai', mono: 'H',
    role: tr('Backend, data and AI', 'Backend, dados e IA'),
    points: [
      tr('Built secure APIs and Airflow data workflows for an AI-driven legal recruitment platform, including prompt-engineered AI features.', 'Construí APIs seguras e workflows de dados com Airflow para uma plataforma de recrutamento jurídico com IA, incluindo funcionalidades com engenharia de prompt.')
    ],
    tags: ['Python', 'Airflow']
  },
  {
    org: 'Meu Pamcard · TruckPag', mono: '$',
    role: tr('Fintech backends for truck drivers', 'Backends de fintech para caminhoneiros'),
    points: [tr('Entire backend infrastructure, APIs and integrations for a digital account and a digital bank.', 'Toda a infraestrutura de backend, APIs e integrações de uma conta digital e um banco digital.')]
  },
  {
    org: 'ICONIC', mono: 'I',
    role: tr('Field price research backend', 'Backend de pesquisa de preços em campo'),
    points: [tr('Entire backend infrastructure, APIs and integrations.', 'Toda a infraestrutura de backend, APIs e integrações.')]
  }
];
