export type DomainId =
  | 'backend'
  | 'data'
  | 'integrations'
  | 'realtime'
  | 'automation'
  | 'ai'
  | 'devops'
  | 'legacy'
  | 'teaching';

export type BridgeTechId =
  | 'nodejs'
  | 'python'
  | 'laravel'
  | 'whatsapp'
  | 'tasy'
  | 'plsql';

export type SchematicBand = 'top' | 'bottom';

export interface SkillDomain {
  id: DomainId;
  code: string;
  title: string;
  shortTitle: string;
  band: SchematicBand;
  /** Ordem horizontal na banda do diagrama desktop para manter trilhas sem cruzamento */
  bandOrder: number;
  contextTags: string[];
  summary: string;
  architectureNote?: string;
  tools: string[];
  solvedProblems: string[];
  /** Tecnologias ponte compartilhadas com outros domínios */
  bridgeIds: BridgeTechId[];
  /** Marca domínio de fundação operacional (infraestrutura transversal) */
  isFoundation?: boolean;
}

export interface BridgeTechnology {
  id: BridgeTechId;
  label: string;
  shortLabel: string;
  role: string;
  domainIds: DomainId[];
  busOrder: number;
}

export interface ComplementaryStack {
  title: string;
  subtitle: string;
  description: string;
  tools: string[];
}

export const BRIDGE_TECHNOLOGIES: BridgeTechnology[] = [
  {
    id: 'nodejs',
    label: 'Node.js',
    shortLabel: 'Node.js',
    role: 'APIs com NestJS no backend e base prática no ensino de programação.',
    domainIds: ['backend', 'teaching'],
    busOrder: 1,
  },
  {
    id: 'python',
    label: 'Python',
    shortLabel: 'Python',
    role: 'Atua do desenvolvimento backend à automação com Selenium/Pandas e ao ensino de lógica.',
    domainIds: ['backend', 'automation', 'teaching'],
    busOrder: 2,
  },
  {
    id: 'laravel',
    label: 'Laravel (PHP)',
    shortLabel: 'Laravel',
    role: 'Espinha dorsal de ERPs internos, processamento de filas/jobs assíncronos e integração com IA.',
    domainIds: ['backend', 'realtime', 'ai'],
    busOrder: 3,
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp / API Meta',
    shortLabel: 'API Meta',
    role: 'Conecta o atendimento oficial da Meta tanto a sistemas internos quanto à triagem com IA.',
    domainIds: ['integrations', 'ai'],
    busOrder: 4,
  },
  {
    id: 'tasy',
    label: 'ERP Tasy (Philips)',
    shortLabel: 'ERP Tasy',
    role: 'Integração via REST/SOAP e apoio na migração e sustentação em ambiente hospitalar crítico.',
    domainIds: ['integrations', 'legacy'],
    busOrder: 5,
  },
  {
    id: 'plsql',
    label: 'PL/SQL',
    shortLabel: 'PL/SQL',
    role: 'Regras de negócio em procedures, views e relatórios sustentando operações hospitalares críticas.',
    domainIds: ['data', 'legacy'],
    busOrder: 6,
  },
];

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    id: 'backend',
    code: '01',
    title: 'Backend e arquitetura',
    shortTitle: 'Backend & Arquitetura',
    band: 'top',
    bandOrder: 1,
    contextTags: ['Corporativo', 'Escola de idiomas'],
    summary:
      'Desenvolvimento de sistemas corporativos e APIs estruturadas em arquitetura em camadas, separando entrada, regra de negócio e persistência.',
    architectureNote: 'Arquitetura em camadas (Controller, Service, Repository)',
    tools: [
      'PHP (Laravel 10/11/12)',
      'Node.js (NestJS)',
      'Java (Spring Boot)',
      'Python',
      'C#',
    ],
    solvedProblems: [
      'ERP corporativo interno (IntegradorCna) com módulos de requisição de compra, contas a pagar agendadas, controle comercial de leads com assinatura digital e relatórios financeiros em Excel.',
      'APIs e aplicações em Laravel e NestJS.',
    ],
    bridgeIds: ['nodejs', 'python', 'laravel'],
  },
  {
    id: 'data',
    code: '02',
    title: 'Dados e regras de negócio',
    shortTitle: 'Dados & Regras',
    band: 'top',
    bandOrder: 5,
    contextTags: ['Ambiente hospitalar'],
    summary:
      'Modelagem relacional para sistemas novos e manutenção direta de regras de negócio no banco de dados com foco em consistência e extração confiável.',
    tools: [
      'Modelagem de banco',
      'PL/SQL (procedures, views, relatórios)',
      'MySQL',
      'PostgreSQL',
      'SQLite',
    ],
    solvedProblems: [
      'Manutenção de regras de negócio em PL/SQL em ambiente hospitalar.',
      'Relatórios, extração de dados e modelagem de banco para sistemas novos.',
    ],
    bridgeIds: ['plsql'],
  },
  {
    id: 'integrations',
    code: '03',
    title: 'Integrações de sistemas',
    shortTitle: 'Integrações',
    band: 'top',
    bandOrder: 4,
    contextTags: ['Ambiente hospitalar', 'Atendimento'],
    summary:
      'Comunicação estruturada entre sistemas internos, ERPs de terceiros e APIs oficiais de mensageria usando REST e SOAP.',
    tools: [
      'APIs REST',
      'Client SOAP',
      'ERP Tasy (Philips)',
      'WhatsApp Cloud API',
    ],
    solvedProblems: [
      'Integração de aplicações internas com o ERP Tasy via REST e SOAP.',
      'Integração do atendimento com a API oficial da Meta.',
    ],
    bridgeIds: ['whatsapp', 'tasy'],
  },
  {
    id: 'realtime',
    code: '04',
    title: 'Tempo real e processamento assíncrono',
    shortTitle: 'Tempo Real & Filas',
    band: 'top',
    bandOrder: 2,
    contextTags: ['Operação assíncrona'],
    summary:
      'Sincronização de eventos em tempo real e processamento desacoplado de carga por meio de mensageria e filas de jobs.',
    tools: ['WebSockets', 'RabbitMQ', 'Jobs/filas com Laravel'],
    solvedProblems: [
      'Gestão de projetos em tempo real.',
      'Processamento de filas com jobs assíncronos.',
    ],
    bridgeIds: ['laravel'],
  },
  {
    id: 'automation',
    code: '05',
    title: 'Automação',
    shortTitle: 'Automação',
    band: 'bottom',
    bandOrder: 2,
    contextTags: ['Processos internos'],
    summary:
      'Criação de rotinas automatizadas em Python para eliminar tarefas operacionais repetitivas e padronizar fluxos fiscais e administrativos.',
    tools: ['Python (Selenium, Pandas)'],
    solvedProblems: [
      'Automação de processos internos que reduziu operações manuais repetitivas.',
      'Automação de emissão de NFS-e.',
    ],
    bridgeIds: ['python'],
  },
  {
    id: 'ai',
    code: '06',
    title: 'IA aplicada',
    shortTitle: 'IA Aplicada',
    band: 'top',
    bandOrder: 3,
    contextTags: ['Atendimento', 'Auto-hospedado'],
    summary:
      'Arquitetura de fluxos de atendimento assistidos por modelos locais de IA integrados a canais oficiais e ao backend da aplicação.',
    tools: ['n8n', 'Ollama', 'API oficial da Meta', 'Integração com Laravel'],
    solvedProblems: [
      'Arquitetura de triagem de atendimento via WhatsApp com IA, auto-hospedada.',
    ],
    bridgeIds: ['laravel', 'whatsapp'],
  },
  {
    id: 'devops',
    code: '07',
    title: 'DevOps e infraestrutura',
    shortTitle: 'DevOps & Infra',
    band: 'bottom',
    bandOrder: 4,
    contextTags: ['Deploy & Ambientes'],
    summary:
      'Provisionamento, servidor web, versionamento e entrega de ambientes Linux acompanhando o ciclo de desenvolvimento.',
    tools: ['Linux (Ubuntu, CentOS)', 'Nginx', 'Deploy em nuvem', 'Git', 'GitHub'],
    solvedProblems: [
      'Deploy e ambientes de aplicação junto ao desenvolvimento.',
    ],
    bridgeIds: [],
    isFoundation: true,
  },
  {
    id: 'legacy',
    code: '08',
    title: 'Sistemas críticos e legados',
    shortTitle: 'Sistemas Críticos',
    band: 'bottom',
    bandOrder: 3,
    contextTags: ['Ambiente hospitalar crítico'],
    summary:
      'Sustentação contínua, evolução controlada e apoio em migrações de sistemas legados onde disponibilidade e confiabilidade são inegociáveis.',
    tools: ['Sustentação de sistemas legados', 'ERP Tasy (Philips)', 'PL/SQL'],
    solvedProblems: [
      'Sustentação e evolução de sistemas legados em ambiente hospitalar crítico.',
      'Apoio na migração de sistema legado para o Tasy.',
      'Painéis de controle cirúrgico e consulta de planos de saúde.',
    ],
    bridgeIds: ['tasy', 'plsql'],
  },
  {
    id: 'teaching',
    code: '09',
    title: 'Ensino e comunicação técnica',
    shortTitle: 'Ensino & Comunicação',
    band: 'bottom',
    bandOrder: 1,
    contextTags: ['Educação'],
    summary:
      'Comunicação clara de fundamentos de computação, eletrônica e desenvolvimento com produção de material didático autoral.',
    tools: ['Python', 'JavaScript', 'TypeScript', 'Node.js', 'Arduino'],
    solvedProblems: [
      'Ensino de lógica de programação e robótica para jovens, com criação de material didático próprio.',
    ],
    bridgeIds: ['nodejs', 'python'],
  },
];

export const FRONTEND_COMPLEMENTARY: ComplementaryStack = {
  title: 'Frontend complementar',
  subtitle: 'Camada de interface',
  description:
    'Base sólida para construir interfaces funcionais, painéis internos e integrações com as APIs e fluxos que projeto no backend.',
  tools: ['JavaScript', 'TypeScript', 'HTML', 'CSS', 'Bootstrap'],
};

export function getDomainById(id: DomainId): SkillDomain {
  const found = SKILL_DOMAINS.find((d) => d.id === id);
  if (!found) {
    throw new Error(`Domínio não encontrado: ${id}`);
  }
  return found;
}

export function getBridgeById(id: BridgeTechId): BridgeTechnology {
  const found = BRIDGE_TECHNOLOGIES.find((b) => b.id === id);
  if (!found) {
    throw new Error(`Tecnologia ponte não encontrada: ${id}`);
  }
  return found;
}
