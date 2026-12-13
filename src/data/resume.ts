// Dados do currículo. Edite este arquivo para mudar o conteúdo do site.
// Os repositórios do GitHub vêm de src/data/github.json, gerado no build
// pelo script scripts/fetch-github.mjs.

export type Link = { label: string; href: string }

export type Job = {
  role: string
  company: string
  place: string
  period: string
  summary?: string
  groups: { title?: string; items: string[] }[]
}

export type Project = {
  repo: string
  name: string
  tagline: string
  stack: string[]
  highlights: string[]
  /** Endereço de uma demo que abre no navegador (por exemplo, Flutter Web). */
  demo?: string
}

export type StudyApp = {
  repo: string
  order: number
  name: string
  description: string
  stack: string[]
  demo?: string
}

export const githubUser = 'marivaldojunior'

export const profile = {
  name: 'Marivaldo Pereira de Oliveira Júnior',
  shortName: 'Marivaldo Júnior',
  title: 'Desenvolvedor Mobile Sênior',
  subtitle: 'Android · Flutter · .NET MAUI | Full Stack (.NET + React)',
  location: 'Salvador, BA',
  avatar: `https://github.com/${githubUser}.png?size=320`,
  email: 'marivaldojunior235@gmail.com',
  links: {
    github: `https://github.com/${githubUser}`,
    linkedin: 'https://www.linkedin.com/in/marivaldo-pereira-b84a6813b',
  },
  /**
   * Caminho do PDF do currículo dentro de public/ (por exemplo, '/curriculo.pdf').
   * Deixe vazio para esconder o botão. Use uma versão do PDF sem o telefone.
   */
  cvPdf: '',
  summary: [
    'Desenvolvedor Mobile com experiência em Android desde 2020. Comecei com Java e Android no Serpro, passei por Flutter na Desenbahia e há mais de 4 anos atuo como Programador Sênior na Open System.',
    'Lá desenvolvo apps Android corporativos em .NET MAUI e Xamarin para coletores Zebra, Honeywell e Datalogic, com código de barras, RFID e Bluetooth, integrados a ERPs como SAP e Logix.',
    'Também atuo como full stack, com APIs em .NET 10 (Clean Architecture, CQRS) sobre SQL Server e front-ends em React e Angular. Em projetos open source, trabalho com Flutter, Kotlin, testes automatizados, CI no GitHub Actions e IA no próprio aparelho.',
  ],
  stats: [
    { value: '2020', label: 'Android desde' },
    { value: '6', label: 'apps corporativos na Google Play' },
    { value: '440+', label: 'testes automatizados no CritSense' },
    { value: '3', label: 'fabricantes de coletores integrados' },
  ],
}

export const experience: Job[] = [
  {
    role: 'Programador de Sistemas Sênior',
    company: 'Open System Tecnologia',
    place: 'Salvador, BA',
    period: 'Jun 2022 – Atual',
    summary:
      'Software house de soluções de logística, almoxarifado e patrimônio para indústria, energia e varejo.',
    groups: [
      {
        title: 'Mobile e hardware',
        items: [
          'Desenvolvo e mantenho os apps Android da empresa em .NET MAUI e Xamarin (Open Almoxarifado, Inventário, Expedição, Ferramentaria, Patrimonial e Auditoria), publicados na Google Play e usados em coletores Zebra, Honeywell e Datalogic.',
          'Liderei o app .NET MAUI de abastecimento de aeronaves e navios da Vibra Energia, integrado a um medidor de vazão via Bluetooth e a meios de pagamento. Fiz a engenharia reversa do SDK do fabricante e documentei o protocolo de comunicação.',
          'Criei bibliotecas internas reutilizadas entre os apps: uma Lib de Scanner que unifica os SDKs de código de barras e RFID dos fabricantes, e uma Lib de UI (OpenMAUI).',
          'Migrei apps para .NET 10 / Android API 36, exigência da Google Play, mantendo a compatibilidade com coletores 32-bit legados.',
          'Prototipei verificação facial 1:1 no aparelho (ML Kit + ONNX) para validar o operador na entrega de EPIs.',
        ],
      },
      {
        title: 'Back-end e web',
        items: [
          'Projetei uma API em .NET 10 com Clean Architecture, CQRS/MediatR e EF Core sobre SQL Server para armazenagem e expedição da TIMAC Agro, convivendo com a API legada em .NET 4.6 no mesmo banco, com portal em React + Mantine.',
          'Atuo nas três camadas do Open Almoxarifado (app MAUI, API .NET e front-end Angular), com integração a SAP e Logix.',
          'Desenvolvi o Módulo de Remanejo (app e web) integrado ao SAP para a Casa & Video / Le Biscuit.',
          'Migrei uma aplicação web legada para SPA em Angular, com 40% de melhoria no tempo de carregamento, e participei da migração do Open Ferramentaria de ASP.NET para React.',
          'Publico os apps na Google Play e mantenho pipelines de CI/CD no Jenkins, com monitoramento em Firebase e Azure Application Insights.',
        ],
      },
    ],
  },
  {
    role: 'Estagiário de Desenvolvimento de Software',
    company: 'Desenbahia',
    place: 'Salvador, BA',
    period: 'Jul 2021 – Jun 2022',
    groups: [
      {
        items: [
          'Desenvolvi funcionalidades em Flutter/Dart, com gerência de estado em BLoC, para o app de gestão de empréstimos a micro e pequenos empreendedores da agência de fomento do Estado da Bahia.',
          'Integrei o app às APIs em .NET Core 5, corrigi bugs críticos em produção e participei das publicações na Google Play e na App Store.',
        ],
      },
    ],
  },
  {
    role: 'Estagiário de Desenvolvimento de Software',
    company: 'Serpro',
    place: 'Salvador, BA',
    period: 'Mar 2020 – Jun 2021',
    groups: [
      {
        items: [
          'Atuei na equipe de sustentação de aplicações da Receita Federal, com manutenção de sistemas em Java e de aplicações Android em produção, de uso nacional.',
          'Analisei e corrigi incidentes e bugs, acompanhando testes e entregas com a equipe.',
        ],
      },
    ],
  },
]

export const featuredProjects: Project[] = [
  {
    repo: 'critsense',
    name: 'CritSense',
    tagline: 'Companion app de D&D 5e, offline-first, com IA no aparelho e numa API própria.',
    stack: ['Flutter', 'BLoC', 'Drift', 'Kotlin', 'Gemini Nano', 'FastAPI', 'Spring AI'],
    highlights: [
      'App Flutter com Clean Architecture, BLoC/Cubit e Drift/SQLite com migrações versionadas, com 334 testes.',
      'Comandos por voz em pt-BR com Gemini Nano no aparelho, via Platform Channel em Kotlin, sempre com confirmação do usuário.',
      'API em Python (FastAPI, SQLAlchemy, Alembic) com 106 testes e gerador de NPCs por IA. Uma versão em Spring Boot + Spring AI fica como estudo.',
    ],
  },
]

export const studyPlan = {
  title: 'Plano de estudos: Flutter com visão computacional e IA',
  description:
    'Cinco apps Android com visão computacional e IA no aparelho. Todos seguem a mesma arquitetura: app Flutter com Riverpod, um pacote de domínio em Dart puro e um plugin Android em Kotlin com ponte Pigeon. Cada decisão técnica tem um ADR.',
  apps: [
    {
      repo: 'leitor_documentos',
      order: 1,
      name: 'Leitor de documentos',
      description:
        'Lê boletos, Pix e chaves de acesso de notas fiscais pela câmera, pelo OCR ou por texto colado, e valida cada código em Dart. Histórico criptografado com Drift.',
      stack: ['CameraX', 'ML Kit', 'Pigeon', 'Drift'],
    },
    {
      repo: 'tradutor_visual',
      order: 2,
      name: 'Tradutor visual',
      description:
        'Desenha a tradução em cima do texto da câmera, em tempo real. OCR latino, chinês, japonês e coreano, com tradução on-device.',
      stack: ['ML Kit OCR', 'Translation', 'CustomPainter'],
    },
    {
      repo: 'checkin_facial',
      order: 3,
      name: 'Check-in facial',
      description:
        'Prova de vida com desafios aleatórios (piscar, sorrir, virar a cabeça) e reconhecimento 1:1 com embeddings TFLite. Cadastro cifrado no Keystore.',
      stack: ['Face Detection', 'TFLite', 'Keystore'],
    },
    {
      repo: 'contador_itens',
      order: 4,
      name: 'Contador de itens',
      description:
        'Conta caixas, garrafas ou peças com um detector próprio (YOLO + LiteRT) e compara a inferência no Dart com a inferência no Kotlin.',
      stack: ['YOLO', 'LiteRT', 'Benchmark'],
    },
    {
      repo: 'inventario_rfid',
      order: 5,
      name: 'Inventário RFID',
      description:
        'Conferência de inventário com NFC por sala e RFID UHF por item, offline no Drift, com fila de envio idempotente. Um painel em Flutter Web mostra as conferências.',
      stack: ['RFID UHF', 'NFC', 'DataWedge', 'Flutter Web'],
      demo: 'https://marivaldojunior.github.io/inventario_rfid/',
    },
  ] satisfies StudyApp[],
}

export const skills: { area: string; items: string[] }[] = [
  {
    area: 'Mobile',
    items: [
      'Android (Kotlin, Java, CameraX)',
      'Flutter/Dart',
      'BLoC',
      'Riverpod',
      'go_router',
      'Dio',
      'Drift',
      'Platform Channels',
      '.NET MAUI',
      'Xamarin.Forms',
      'MVVM',
      'Offline-first',
      'Google Play',
      'App Store',
    ],
  },
  {
    area: 'Back-end',
    items: [
      'C#',
      '.NET 10',
      'ASP.NET Core',
      'EF Core / EF6',
      'CQRS/MediatR',
      'SignalR',
      'Hangfire',
      'OpenAPI',
      'JWT',
      'Python (FastAPI)',
      'Java (Spring Boot)',
    ],
  },
  {
    area: 'Front-end',
    items: ['React', 'TypeScript', 'Vite', 'Next.js', 'Mantine', 'Angular', 'RxJS'],
  },
  { area: 'Dados', items: ['SQL Server', 'PostgreSQL (pgvector)', 'SQLite'] },
  {
    area: 'Qualidade e DevOps',
    items: [
      'xUnit',
      'Testcontainers',
      'flutter_test',
      'mocktail',
      'Playwright',
      'pytest',
      'Git',
      'GitHub Actions',
      'Jenkins',
      'Docker',
      'Firebase',
      'Azure Application Insights',
      'OpenTelemetry',
    ],
  },
  {
    area: 'Hardware e integrações',
    items: [
      'Zebra (DataWedge, RFID API3)',
      'Honeywell',
      'Datalogic',
      'Código de barras 1D/2D',
      'RFID UHF',
      'NFC',
      'Bluetooth',
      'SAP',
      'Logix',
      'NF-e',
    ],
  },
  {
    area: 'IA',
    items: [
      'Google ML Kit',
      'Gemini Nano',
      'ONNX Runtime',
      'LLMs (Anthropic, OpenAI, Ollama)',
      'Saída estruturada',
      'Embeddings',
    ],
  },
  {
    area: 'Práticas',
    items: ['Clean Architecture', 'SOLID', 'Design Patterns', 'Scrum'],
  },
]

export const education = {
  degree: 'Bacharelado em Sistemas de Informação',
  school: 'Universidade Federal da Bahia (UFBA)',
  year: '2025',
  languages: [
    { name: 'Português', level: 'Nativo' },
    { name: 'Inglês', level: 'Intermediário (leitura técnica e escrita)' },
  ],
  courses: [
    { from: 'Alura', items: ['Formação Flutter', 'Formação Android Kotlin', 'Formação .NET', 'Figma UI/UX'] },
    {
      from: 'Microsoft',
      items: ['IA Generativa', 'GitHub Copilot', 'Visão Computacional', 'Processamento de Linguagem Natural'],
    },
  ],
}

export const navItems: Link[] = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Experiência', href: '#experiencia' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Competências', href: '#competencias' },
  { label: 'Contato', href: '#contato' },
]
