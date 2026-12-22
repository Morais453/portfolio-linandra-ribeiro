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
    role: 'Brownies Artesanais',
    tagline: 'Brownies com casquinha crocante, interior macio e chocolate intenso, preparados sob encomenda.',
    shortBio:
      'Produção artesanal pautada em ingredientes selecionados, higiene rigorosa, pontualidade e atendimento próximo para adoçar seus momentos especiais.',
    aboutParagraphs: [
      'Sou Linandra Ribeiro e preparo brownies artesanais com sabor intenso de chocolate, textura macia e casquinha crocante.',
      'Cada pedido recebe atenção aos detalhes, desde a seleção dos ingredientes até a montagem e embalagem, garantindo uma experiência especial para consumo próprio, presentes e eventos.',
      'Os pedidos são organizados sob encomenda, com opções tradicionais, recheados, caixas presenteáveis e porções para diferentes ocasiões.',
    ],
    highlights: [
      { label: 'Atendimento', value: 'Ágil e Humanizado' },
      { label: 'Especialidade', value: 'Brownies Artesanais' },
      { label: 'Compromisso', value: 'Qualidade & Segurança' },
    ],
  },

  brownie: {
    title: 'Brownies Artesanais',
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
        imageUrl: '/terte.jpeg',
        description:
          'Massa artesanal úmida com chocolate nobre, disponível na versão tradicional ou com coberturas e recheios cremosos.',
        options: ['Tradicional', 'Ninho com Nutella', 'Brigadeiro Gourmet', 'Doce de Leite'],
        whatsappMessage:
          'Olá Linandra! Vim pelo seu portfólio e gostaria de ver o cardápio e valores dos brownies tradicionais e recheados.',
      },
      {
        id: 'brownie-kits',
        title: 'Caixas Presenteáveis & Kits',
        imageUrl: '/brownies/caixa-presenteavel.jpg',
        description:
          'Kits montados com acabamento delicado, perfeitos para aniversários, datas comemorativas, agradecimentos ou mimos especiais.',
        options: ['Caixa com 4 unidades', 'Caixa com 6 unidades', 'Kit Degustação', 'Personalizado'],
        whatsappMessage:
          'Olá Linandra! Gostaria de encomendar uma caixa presenteável / kit de brownies.',
      },
      {
        id: 'brownie-eventos',
        title: 'Mini Brownies & Doces para Eventos',
        imageUrl: '/brownies/mini-brownies-eventos.jpg',
        description:
          'Porções padronizadas e embaladas individualmente para festas, coffee breaks, formaturas e lembranças corporativas.',
        options: ['Mini Brownies', 'Embalagem Individual', 'Pedidos em Quantidade'],
        whatsappMessage:
          'Olá Linandra! Gostaria de solicitar um orçamento de mini brownies e doces para um evento.',
      },
    ],
  },

  contact: {
    whatsappNumber: WHATSAPP_NUMBER,
    defaultWhatsappMessage:
      'Olá Linandra! Gostaria de fazer uma encomenda de brownies.',
    email: CONTACT_EMAIL,
    instagramUrl: INSTAGRAM_URL,
    responseTime: 'Resposta rápida em horário comercial',
    serviceRegion: 'Belém - PA e Região',
  },
};
