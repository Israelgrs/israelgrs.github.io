import { tr } from '../i18n.js';

const backend = tr('Entire backend infrastructure and APIs', 'Toda a infraestrutura de backend e as APIs');
const integrations = tr('Integrations', 'Integrações');
const cache = tr('Caching', 'Cache');

// x and y are the centre of each piece, in % of the map (wide screens only).
// toolUse: optional, tool -> product keys. Use it when each tool belongs to different products.
// usedIn: product key from work.js -> what was done there. Left empty, the piece shows "to be filled in".
export const nodes = [
  {
    id: 'web', x: 11, y: 40, label: tr('Web app', 'App web'), tools: ['ReactJS'],
    usedIn: { ploomes: tr('Full-stack development', 'Desenvolvimento full-stack') }
  },
  {
    id: 'api', x: 37, y: 40, label: tr('APIs & services', 'APIs e serviços'), tools: ['Ruby on Rails', 'C#', '.NET', 'Python'],
    usedIn: {
      ploomes: tr('Architecture design for new microservices', 'Desenho de arquitetura de novos microsserviços'),
      haistack: tr('Secure backend APIs', 'APIs de backend seguras'),
      pamcard: backend, truckpag: backend, iconic: backend
    }
  },
  {
    id: 'integrations', x: 37, y: 11, label: tr('Integrations', 'Integrações'), tools: ['RESTful APIs'],
    usedIn: {
      ploomes: tr('Microsoft services and Facebook Leads', 'Serviços Microsoft e Facebook Leads'),
      pamcard: integrations, truckpag: integrations, iconic: integrations
    }
  },
  {
    id: 'ai', x: 63, y: 11, label: tr('AI features', 'Recursos de IA'), tools: [tr('Prompt engineering', 'Engenharia de prompt'), 'Python'],
    usedIn: { haistack: tr('Prompt-engineered AI features', 'Funcionalidades com engenharia de prompt') }
  },
  { id: 'cache', x: 63, y: 40, label: tr('Cache', 'Cache'), tools: ['Redis'], usedIn: { ploomes: cache, haistack: cache, pamcard: cache, truckpag: cache, iconic: cache } },
  {
    id: 'db', x: 89, y: 40, label: tr('Databases', 'Bancos de dados'), tools: ['SQL Server', 'PostgreSQL', 'MySQL', 'MongoDB'], usedIn: {},
    toolUse: {
      'SQL Server': ['ploomes'],
      PostgreSQL: ['ploomes', 'haistack'],
      MySQL: ['haistack'],
      MongoDB: ['ploomes', 'haistack', 'pamcard', 'truckpag', 'iconic']
    }
  },
  { id: 'broker', x: 37, y: 69, label: tr('Messaging', 'Mensageria'), tools: ['Apache Kafka', 'RabbitMQ'], usedIn: { ploomes: tr('Asynchronous messaging', 'Mensageria assíncrona') } },
  {
    id: 'pipelines', x: 63, y: 69, label: tr('Data pipelines', 'Pipelines de dados'), tools: ['Python', 'Apache Airflow'],
    usedIn: {
      ploomes: tr('Bulk data ingestion', 'Ingestão de dados em massa'),
      haistack: tr('Airflow data workflows and bulk ingestion', 'Workflows com Airflow e ingestão em massa')
    }
  },
  { id: 'cloud', x: 24, y: 92, wide: true, label: tr('Cloud & delivery', 'Cloud e entrega'), tools: ['AWS', 'Docker', 'Kubernetes', 'Heroku', 'Bitbucket Pipelines', 'GitLab'], usedIn: {} },
  {
    id: 'ops', x: 76, y: 92, wide: true, label: tr('Observability', 'Observabilidade'), tools: ['Datadog', 'Dynatrace', 'New Relic', 'LogDNA'], usedIn: {},
    toolUse: {
      Datadog: ['ploomes'],
      Dynatrace: ['ploomes'],
      'New Relic': ['haistack', 'pamcard', 'truckpag', 'iconic'],
      LogDNA: ['haistack', 'pamcard', 'truckpag', 'iconic']
    }
  }
];

export const edges = [
  ['web', 'api'],
  ['api', 'integrations'],
  ['api', 'ai'],
  ['api', 'cache'],
  ['cache', 'db'],
  ['api', 'broker'],
  ['broker', 'pipelines'],
  ['pipelines', 'db']
];
