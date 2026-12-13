// ============================================================
//  Todo o conteúdo do portfólio fica aqui.
//  Para mudar um texto, adicionar um projeto ou uma certificação,
//  edite este arquivo. O visual se ajusta sozinho.
// ============================================================

const base = import.meta.env.BASE_URL;

export const profile = {
  name: 'Iury Henrique',
  role: 'Engenheiro de Automação & IA',
  lead:
    'Transformo tarefas manuais e repetitivas em fluxos inteligentes com IA, n8n e integração de sistemas. A tecnologia faz o trabalho pesado; as pessoas ficam com o que exige gente.',
  location: 'São Luís, MA',
  study: 'Engenharia de Software · Universidade Ceuma',
  email: 'iuryhfds@gmail.com',
  linkedin: 'https://www.linkedin.com/in/iury-henrique-62a1403b0',
  github: 'https://github.com/iury-henrique',
  photo: `${base}foto-iury.jpg`,
  avatar: `${base}avatar-iury.jpg`,
};

export const SECTIONS = [
  { id: 'inicio', label: 'Início' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'competencias', label: 'Competências' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'trajetoria', label: 'Trajetória' },
  { id: 'servicos', label: 'Serviços' },
  { id: 'contato', label: 'Contato' },
];

export const about = [
  'Sou estudante de Engenharia de Software na Universidade Ceuma e trabalho como Engenheiro de Automação no Eceiza Nunes Advogados Associados, em São Luís. Meu trabalho é encontrar tarefas que consomem tempo e mão de obra e substituí-las por fluxos automáticos e integração de sistemas.',
  'Venho construindo uma base sólida em dados e inteligência artificial, de machine learning e visão computacional a IA generativa e agentes, e gosto de levar essa tecnologia para lugares onde ela ainda parece distante, como um escritório de advocacia.',
  'Acredito que a tecnologia não substitui as pessoas: ela muda o papel delas. Quem antes passava o dia digitando passa a conferir, decidir e cuidar do que realmente importa.',
];

export const quote =
  'A melhor automação é aquela que ninguém percebe, mas de que todo mundo sentiria falta se parasse.';

export const facts = [
  { value: '8', label: 'certificações em IA, dados e visão computacional' },
  { value: '5', label: 'etapas automatizadas no cadastro de processos jurídicos' },
  { value: '5 dias', label: 'de imersão em problemas reais no Kaizendo da Vale' },
];

export const skills = [
  {
    icon: 'workflow',
    title: 'Automação & integrações',
    text: 'Fluxos que eliminam tarefas manuais do gatilho ao resultado, conectando sistemas que antes não conversavam.',
    tags: ['n8n', 'Automação de processos', 'Integração de sistemas', 'Extensões de navegador'],
  },
  {
    icon: 'bot',
    title: 'IA aplicada & agentes',
    text: 'Agentes e modelos de linguagem que leem documentos, seguem regras de negócio e entregam resultados conferidos.',
    tags: ['Agentes de IA', 'LLMs', 'Prompt engineering', 'Chatbots', 'IA generativa'],
  },
  {
    icon: 'chart',
    title: 'Dados & machine learning',
    text: 'Da análise exploratória ao modelo treinado, transformando dados em decisões.',
    tags: ['Python', 'NumPy', 'scikit-learn', 'Análise de dados', 'Power BI'],
  },
  {
    icon: 'eye',
    title: 'Visão computacional',
    text: 'Processamento de imagens e detecção de objetos com modelos de deep learning.',
    tags: ['OpenCV', 'YOLO', 'Pillow', 'Google Colab', 'Microsoft Azure'],
  },
];

export const featured = {
  title: 'Cadastro de processos no Legal One, no piloto automático',
  context: 'Eceiza Nunes Advogados Associados · 2026',
  summary:
    'O escritório cadastrava cada processo à mão: a equipe lia arquivos enormes e digitava as informações campo por campo. Construí um fluxo em que basta colocar o arquivo numa pasta e, pouco depois, o processo aparece cadastrado.',
  before: 'Leitura de arquivos enormes e digitação manual, campo por campo.',
  after: 'O arquivo entra na pasta e o processo aparece cadastrado. A equipe passa a conferir e decidir.',
  steps: [
    { icon: 'folder', title: 'Arquivo na pasta', text: 'O processo entra numa pasta do servidor e dispara o fluxo.' },
    { icon: 'bot', title: 'IA monta o cadastro', text: 'Uma IA lê o processo seguindo as regras do escritório.' },
    { icon: 'shield', title: 'Conferência automática', text: 'Cada dado é checado no texto do processo; o que não se comprova vira pendência para revisão.' },
    { icon: 'puzzle', title: 'Preenchimento no Legal One', text: 'Uma extensão de navegador preenche e salva tudo no sistema.' },
    { icon: 'send', title: 'Resumo e chamado', text: 'Nos processos judiciais, uma segunda IA escreve o resumo com a requisição de subsídios e abre o chamado certo.' },
  ],
  tags: ['n8n', 'Agentes de IA', 'LLMs', 'Validação automática', 'Extensão de navegador', 'Legal One'],
};

// Para adicionar um projeto, copie o exemplo abaixo, tire as barras // e preencha:
// { title: 'Nome do projeto', text: 'O que ele faz e qual problema resolve.', tags: ['n8n', 'Python'], link: 'https://...' },
export const projects = [];

export const journey = [
  {
    icon: 'briefcase',
    when: 'out 2026 – atual',
    title: 'Engenheiro de Automação',
    org: 'Eceiza Nunes Advogados Associados',
    text: 'Elimino tarefas manuais que gastam tempo e mão de obra com fluxos automatizados e integração de sistemas.',
  },
  {
    icon: 'spark',
    when: 'nov 2026',
    title: 'Semana da Qualidade da Vale',
    org: 'Oxygeni HUB · Universidade Ceuma',
    text: 'Palestra sobre Lean como sistema de gestão e roda de conversa sobre os benefícios, riscos e desafios da IA nas empresas.',
  },
  {
    icon: 'spark',
    when: '2026',
    title: 'Kaizendo da Vale',
    org: 'Oxygeni HUB · Vale',
    text: 'Selecionado para cinco dias de imersão: problemas reais, pesquisa em campo, validação de ideias e desenvolvimento de um protótipo.',
  },
  {
    icon: 'award',
    when: 'jul 2026',
    title: 'Machine Learning Dev',
    org: 'TechX · Universidade Ceuma',
    text: 'Automação com IA, modelos de machine learning, análise de dados com IA e visão computacional.',
  },
  {
    icon: 'cap',
    when: '2026 – atual',
    title: 'Engenharia de Software',
    org: 'Universidade Ceuma',
    text: 'Graduação em andamento.',
  },
];

export const certs = [
  { name: 'Machine Learning Dev', by: 'TechX · Universidade Ceuma' },
  { name: 'Computer Vision: YOLO Custom Object Detection with Colab GPU', by: 'Coursera' },
  { name: 'Introduction to Computer Vision and Image Processing', by: 'Coursera' },
  { name: 'Computer Vision in Microsoft Azure', by: 'Coursera' },
  { name: 'Computational Vision', by: 'Coursera' },
  { name: 'Advanced Data Analysis with ChatGPT', by: 'Coursera' },
  { name: 'Data Analysis and Visualization with Power BI', by: 'Coursera' },
  { name: 'Introduction to Generative AI for Data Analysis', by: 'Coursera' },
];

export const services = [
  {
    icon: 'workflow',
    title: 'Automação de processos',
    text: 'Mapeio tarefas repetitivas e transformo em fluxos automáticos com n8n, do gatilho ao resultado.',
  },
  {
    icon: 'message',
    title: 'Agentes de IA e chatbots',
    text: 'Assistentes que leem documentos, respondem clientes e fazem triagem seguindo as regras do seu negócio.',
  },
  {
    icon: 'plug',
    title: 'Integração de sistemas',
    text: 'Faço suas ferramentas conversarem entre si para que os dados parem de ser copiados à mão.',
  },
  {
    icon: 'chart',
    title: 'Dados e dashboards',
    text: 'Organizo seus dados e monto painéis em Power BI para decisões mais rápidas e seguras.',
  },
];

export const howItWorks = [
  { icon: 'message', title: 'Conversa', text: 'Você me conta qual tarefa está tomando o tempo da equipe.' },
  { icon: 'workflow', title: 'Desenho do fluxo', text: 'Mapeio o processo e proponho a automação, etapa por etapa.' },
  { icon: 'bolt', title: 'Automação no ar', text: 'Construo, testo com casos reais e entrego funcionando.' },
];
