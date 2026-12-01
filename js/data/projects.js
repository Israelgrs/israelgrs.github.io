import { tr } from '../i18n.js';

export const projects = [
  {
    name: 'Distributed Wagering Processor',
    text: tr(
      'Idempotent financial transactions across three API instances: pessimistic wallet locks, an immutable ledger, SQS inbox and transactional outbox, tested against real PostgreSQL and LocalStack.',
      'Transações financeiras idempotentes em três instâncias da API: lock pessimista por carteira, ledger imutável, inbox SQS e transactional outbox, testados com PostgreSQL e LocalStack reais.'
    ),
    tags: ['TypeScript', 'NestJS', 'Bun', 'PostgreSQL', 'AWS SQS'],
    url: 'https://github.com/Israelgrs/jungle-gaming-challenge'
  },
  {
    name: 'Chess System',
    text: tr('A chess system written in Java.', 'Um sistema de xadrez escrito em Java.'),
    tags: ['Java'],
    url: 'https://github.com/Israelgrs/chess-system-java'
  }
];
