import { tr } from '../i18n.js';

export const terminal = [
  '$ israel deploy --env production',
  tr('loading rails, dotnet, python', 'carregando rails, dotnet, python'),
  tr('connecting kafka, rabbitmq, redis', 'conectando kafka, rabbitmq, redis'),
  tr('running rspec', 'rodando rspec'),
  tr('code review: human approved', 'code review: aprovado por humano'),
  tr('tracing with datadog and dynatrace', 'rastreando com datadog e dynatrace')
];
export const terminalDone = tr('deployed. watching the dashboards.', 'no ar. de olho nos dashboards.');

export const stack = [
  [tr('Languages & frameworks', 'Linguagens e frameworks'), ['Ruby on Rails', 'Ruby', 'C#', '.NET', 'Python', 'Java', 'Vue.js']],
  [tr('Messaging & async', 'Mensageria e assíncrono'), ['Apache Kafka', 'RabbitMQ', 'Redis', 'Apache Airflow']],
  [tr('Databases', 'Bancos de dados'), ['SQL Server', 'PostgreSQL', 'MongoDB', 'MySQL']],
  [tr('Cloud & DevOps', 'Cloud e DevOps'), ['AWS', 'Docker', 'Kubernetes', 'Heroku', 'Bitbucket Pipelines', 'GitLab']],
  [tr('Observability', 'Observabilidade'), ['Datadog', 'Dynatrace', 'New Relic', 'LogDNA']],
  [tr('Tooling', 'Ferramentas'), ['RSpec', 'Claude Code', 'ChatGPT', 'GitHub Copilot']]
];
