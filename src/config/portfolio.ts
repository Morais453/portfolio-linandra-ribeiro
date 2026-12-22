import { PortfolioConfig } from '../types/portfolio';

/**
 * ============================================================================
 * ARQUIVO CENTRAL DE CONFIGURAÇÃO DO PORTFÓLIO — LINANDRA RIBEIRO
 * ============================================================================
 * Para atualizar nome, foto, serviços, sabores, horários, região ou contatos,
 * edite APENAS este arquivo (e as variáveis de ambiente no .env / Vercel).
 * Não é necessário alterar nenhum componente da interface.
 */

const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || '5591999999999';
const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL || '';
const INSTAGRAM_URL = import.meta.env.VITE_INSTAGRAM_URL || '';

export const portfolioConfig: PortfolioConfig = {
  profile: {
    name: 'Linandra Ribeiro',
    initials: 'LR',
    // Para usar uma foto real, coloque a imagem em /public/foto-linandra.jpg
    // e altere photoUrl para '/foto-linandra.jpg'. Deixe '' para exibir o avatar com iniciais.
    photoUrl: '',
    role: 'Medicina Veterinária & Confeitaria Artesanal',
    tagline: 'Cuidado técnico e humanizado para a saúde animal, aliado à qualidade artesanal em brownies e doces sob encomenda.',
    shortBio:
      'Atuação autônoma pautada em responsabilidade, higiene rigorosa, pontualidade e atendimento próximo — seja cuidando do bem-estar do seu pet ou adoçando seus momentos especiais.',
    aboutParagraphs: [
      'Sou Linandra Ribeiro, profissional dedicada a duas frentes que exigem o mesmo nível de rigor, carinho e compromisso: a Medicina Veterinária e a produção artesanal de brownies e doces.',
      'Na área veterinária, foco em prevenção, bem-estar animal, manejo humanizado e orientação clara aos tutores, aplicando boas práticas clínicas e atualização constante.',
      'Na confeitaria artesanal, produzo brownies e doces selecionados com ingredientes de alta qualidade, controle rigoroso de higiene e entrega organizada para pedidos individuais, kits presenteáveis e eventos.',
    ],
    highlights: [
      { label: 'Atendimento', value: 'Ágil e Humanizado' },
      { label: 'Frentes de Atuação', value: '2 Áreas Dedicadas' },
      { label: 'Compromisso', value: 'Qualidade & Segurança' },
    ],
  },

  vet: {
    title: 'Medicina Veterinária',
    subtitle:
      'Serviços voltados à saúde, prevenção, orientação de tutores e bem-estar de pequenos animais, com foco em atendimento ético e personalizado.',
    badge: 'Saúde & Bem-Estar Animal',
    competencies: [
      'Avaliação clínica e acompanhamento preventivo',
      'Manejo de baixo estresse (Cat & Dog Friendly)',
      'Orientação nutricional e protocolos vacinais',
      'Cuidados pós-operatórios e administração de medicações',
      'Educação de tutores sobre saúde preventiva',
    ],
    technologies: [
      'Prontuário Digital Organizado',
      'Protocolos de Biossegurança',
      'Acompanhamento Pós-Atendimento via WhatsApp',
      'Triagem Preventiva Estruturada',
    ],
    services: [
      {
        id: 'vet-orientacao',
        title: 'Orientação e Acompanhamento Preventivo',
        description:
          'Suporte técnico para tutores sobre calendário vacinal, vermifugação, controle de ectoparasitas, rotina de cuidados e enriquecimento ambiental.',
        tags: ['Prevenção', 'Cães e Gatos', 'Personalizado'],
        whatsappMessage:
          'Olá Linandra! Vim pelo seu portfólio e gostaria de saber mais sobre orientação e acompanhamento preventivo veterinário.',
      },
      {
        id: 'vet-cuidados',
        title: 'Cuidados Especiais e Pós-Operatório',
        description:
          'Auxílio técnico em curativos, administração segura de medicamentos prescritos e monitoramento de pets em recuperação no conforto do lar.',
        tags: ['Domiciliar', 'Manejo Seguro', 'Recuperação'],
        whatsappMessage:
          'Olá Linandra! Gostaria de informações sobre cuidados especiais e acompanhamento pós-operatório para o meu pet.',
      },
      {
        id: 'vet-nutricao',
        title: 'Manejo Nutricional e Rotina Saudável',
        description:
          'Orientações práticas sobre adaptação alimentar, controle de peso e escolhas adequadas para cada fase da vida do animal (filhote, adulto ou sênior).',
        tags: ['Bem-Estar', 'Fases da Vida', 'Saúde'],
        whatsappMessage:
          'Olá Linandra! Tenho interesse em orientações de manejo nutricional e rotina saudável para o meu pet.',
      },
      {
        id: 'vet-personalizado',
        title: 'Atendimento e Projetos Personalizados',
        description:
          'Consultorias pontuais, apoio técnico em eventos pet, feiras de adoção ou demandas específicas sob consulta prévia.',
        tags: ['Sob Consulta', 'Projetos Pet', 'Flexível'],
        whatsappMessage:
          'Olá Linandra! Gostaria de conversar sobre um serviço personalizado na área de Medicina Veterinária.',
      },
    ],
    customServiceNote:
      'Precisa de uma demanda específica na área veterinária? Envie uma mensagem explicando a necessidade do seu pet para avaliarmos a melhor forma de atendimento.',
  },

  brownie: {
    title: 'Brownies & Doces Artesanais',
    subtitle:
      'Brownies com casquinha crocante, interior macio e intenso sabor de chocolate, preparados sob encomenda com ingredientes selecionados.',
    badge: 'Confeitaria Artesanal',
    availability: 'Pedidos sob encomenda (consultar pronta-entrega do dia) • Segunda a Sábado, 09h às 19h',
    serviceArea: 'Belém e Região Metropolitana (região exata combinada no fechamento do pedido)',
    deliveryModes: [
      {
        title: 'Entrega via Aplicativo (Moto/Carro)',
        detail: 'Envio ágil por entrega parceira com taxa calculada conforme o bairro.',
      },
      {
        title: 'Retirada Combinada',
        detail: 'Ponto de retirada informado com segurança apenas após a confirmação do pedido.',
      },
      {
        title: 'Encomendas para Eventos',
        detail: 'Entrega programada para festas, brindes corporativos e reuniões (agendamento prévio).',
      },
    ],
    privacyNote:
      'Por segurança e privacidade (LGPD), o endereço exato para retirada é compartilhado exclusivamente via WhatsApp após a confirmação do pedido.',
    products: [
      {
        id: 'brownie-tradicional',
        title: 'Brownie Tradicional & Recheados',
        description:
          'Massa artesanal úmida com chocolate nobre, disponível na versão tradicional ou com coberturas e recheios cremosos.',
        options: ['Tradicional', 'Ninho com Nutella', 'Brigadeiro Gourmet', 'Doce de Leite'],
        whatsappMessage:
          'Olá Linandra! Vim pelo seu portfólio e gostaria de ver o cardápio e valores dos brownies tradicionais e recheados.',
      },
      {
        id: 'brownie-kits',
        title: 'Caixas Presenteáveis & Kits',
        description:
          'Kits montados com acabamento delicado, perfeitos para aniversários, datas comemorativas, agradecimentos ou mimos especiais.',
        options: ['Caixa com 4 unidades', 'Caixa com 6 unidades', 'Kit Degustação', 'Personalizado'],
        whatsappMessage:
          'Olá Linandra! Gostaria de encomendar uma caixa presenteável / kit de brownies.',
      },
      {
        id: 'brownie-eventos',
        title: 'Mini Brownies & Doces para Eventos',
        description:
          'Porções padronizadas e embaladas individualmente para festas, coffee breaks, formaturas e lembranças corporativas.',
        options: ['Mini Brownies', 'Embalagem Individual', 'Pedidos em Quantidade'],
        whatsappMessage:
          'Olá Linandra! Gostaria de solicitar um orçamento de mini brownies e doces para um evento.',
      },
    ],
  },

  skills: [
    {
      category: 'Medicina Veterinária',
      accent: 'teal',
      items: [
        'Saúde Preventiva e Biossegurança',
        'Manejo Humanizado (Cães e Gatos)',
        'Acompanhamento Pós-Operatório',
        'Orientação Clara a Tutores',
        'Ética e Responsabilidade Técnica',
      ],
    },
    {
      category: 'Confeitaria & Produção',
      accent: 'amber',
      items: [
        'Brownies Artesanais de Alta Qualidade',
        'Boas Práticas de Manipulação e Higiene',
        'Padronização de Receitas e Embalagens',
        'Planejamento de Encomendas e Eventos',
        'Controle de Qualidade dos Ingredientes',
      ],
    },
    {
      category: 'Atendimento & Gestão',
      accent: 'slate',
      items: [
        'Comunicação Ágil e Transparente',
        'Pontualidade em Agendamentos e Entregas',
        'Organização de Pedidos e Orçamentos',
        'Foco na Experiência do Cliente',
        'Privacidade e Cuidado com Dados (LGPD)',
      ],
    },
  ],

  experiences: [
    {
      id: 'exp-vet',
      role: 'Atuação Profissional em Medicina Veterinária',
      organization: 'Serviços Autônomos & Vivência Clínica',
      period: 'Atuação Contínua',
      area: 'vet',
      description:
        'Dedicação ao cuidado preventivo, bem-estar de pequenos animais e suporte próximo aos tutores em rotinas de saúde e recuperação.',
      achievements: [
        'Atendimento focado em reduzir o estresse animal e gerar segurança aos tutores.',
        'Acompanhamento estruturado de orientações preventivas e cuidados domiciliares.',
      ],
    },
    {
      id: 'exp-brownie',
      role: 'Empreendedora & Confeiteira Artesanal',
      organization: 'Produção Própria de Brownies e Doces',
      period: 'Atuação Contínua',
      area: 'brownie',
      description:
        'Gestão completa da produção artesanal, seleção de insumos, atendimento ao cliente e logística de entregas sob encomenda.',
      achievements: [
        'Desenvolvimento de cardápio versátil para consumo diário, presentes e eventos.',
        'Alto índice de recompra graças à padronização de sabor, textura e pontualidade.',
      ],
    },
  ],

  contact: {
    whatsappNumber: WHATSAPP_NUMBER,
    defaultWhatsappMessage:
      'Olá Linandra! Acessei seu portfólio digital e gostaria de mais informações sobre seus serviços.',
    email: CONTACT_EMAIL,
    instagramUrl: INSTAGRAM_URL,
    responseTime: 'Resposta rápida em horário comercial',
    serviceRegion: 'Belém - PA e Região',
  },
};
