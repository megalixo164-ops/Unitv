import tvSamsung55Img from '../assets/images/tv_samsung_55_qled_1797553402736.jpg';
import tvLg50Img from '../assets/images/tv_lg_50_uhd_1797553404654.jpg';
import tvTcl43Img from '../assets/images/tv_tcl_43_fhd_1797553405209.jpg';
import tvPhilips32Img from '../assets/images/tv_philips_32_led_1797553404738.jpg';
import heroShowroomImg from '../assets/images/hero_used_tv_showroom_1797553402487.jpg';
import tecnicoBancadaImg from '../assets/images/tv_tecnico_bancada_revisao_1797553404892.jpg';

import {
  UsedTvProduct,
  InspectionPoint,
  Testimonial,
  FaqItem,
} from '../types';

export const WHATSAPP_NUMBER = '5547992733349';

export const WHATSAPP_STORE_MESSAGE =
  'Olá, vim pelo site da Leandro TV e gostaria de ver as TVs usadas e seminovas disponíveis hoje.';
export const WHATSAPP_STORE_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_STORE_MESSAGE
)}`;

export const WHATSAPP_BLOG_MESSAGE =
  'Olá, vim do blog do LeandroTV e gostaria de consultar as TVs disponíveis';
export const WHATSAPP_BLOG_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_BLOG_MESSAGE
)}`;

export function buildBlogWhatsappMessage(_subject?: string): string {
  return WHATSAPP_BLOG_MESSAGE;
}

export function buildBlogWhatsappUrl(_subject?: string): string {
  return WHATSAPP_BLOG_URL;
}

export function buildTvProductWhatsappUrl(tv: UsedTvProduct): string {
  const formattedPrice = tv.price.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const text = `Olá, vi a *${tv.title}* (${tv.inches}", ${tv.resolution}) por R$ ${formattedPrice} no site da Leandro TV e gostaria de saber se ainda está disponível para teste/compra.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export const SHOWROOM_HERO_IMAGE = heroShowroomImg;
export const INSPECTION_BENCH_IMAGE = tecnicoBancadaImg;

export const USED_TV_CATALOG: UsedTvProduct[] = [
  {
    id: 'samsung-q60-55-4k',
    title: 'Smart TV Samsung QLED 55" 4K UHD',
    brand: 'Samsung',
    inches: 55,
    category: '4k-qled',
    resolution: '4K UHD',
    panelType: 'QLED Pontos Quânticos',
    smartSystem: 'Tizen Smart TV',
    conditionGrade: 'Seminova · Excelente estado',
    warranty: '90 dias de garantia',
    price: 2190.0,
    referenceNewPrice: 3199.0,
    availabilityLabel: 'Pronta entrega · 1 unidade',
    imageSrc: tvSamsung55Img,
    imageAlt: 'Smart TV Samsung QLED 55 polegadas 4K seminova revisada em pedestal de estúdio',
    highlights: [
      'Tela QLED 4K sem riscos, manchas ou dead pixels',
      'Design ultrafino com 3 portas HDMI e 2 USB',
      'Wi-Fi Dual Band e Bluetooth integrados testados',
      'Controle remoto original + pés originais inclusos',
    ],
    connectivity: ['3x HDMI 2.0', '2x USB', 'Wi-Fi 5GHz', 'Bluetooth', 'Saída Óptica'],
    includedItems: [
      'TV Samsung 55" QLED revisada',
      'Controle remoto original',
      'Base / pés originais',
      'Cabo de força original e termo de garantia',
    ],
  },
  {
    id: 'lg-up7750-50-4k',
    title: 'Smart TV LG 50" 4K UHD HDR10',
    brand: 'LG',
    inches: 50,
    category: 'grandes',
    resolution: '4K UHD',
    panelType: 'LED Direct 4K',
    smartSystem: 'webOS Smart TV',
    conditionGrade: 'Seminova · Impecável',
    warranty: '90 dias de garantia',
    price: 1690.0,
    referenceNewPrice: 2490.0,
    availabilityLabel: 'Pronta entrega · Testada em bancada',
    imageSrc: tvLg50Img,
    imageAlt: 'Smart TV LG 50 polegadas 4K UHD seminova com base central curva',
    highlights: [
      'Painel 4K UHD calibrado com brilho uniforme',
      'Base central estável, ideal para racks menores',
      'Entradas HDMI ARC para soundbar e videogame',
      'Sistema rápido e resetado de fábrica pronto para uso',
    ],
    connectivity: ['3x HDMI (ARC)', '2x USB', 'Wi-Fi', 'Bluetooth', 'Porta LAN RJ-45'],
    includedItems: [
      'TV LG 50" 4K revisada',
      'Controle remoto Smart Magic / padrão',
      'Base central montada',
      'Cabo de energia e certificado de 90 dias',
    ],
  },
  {
    id: 'tcl-p635-50-google',
    title: 'Smart TV TCL 50" 4K Google TV HDR',
    brand: 'TCL',
    inches: 50,
    category: '4k-qled',
    resolution: '4K UHD',
    panelType: 'LED Micro Dimming',
    smartSystem: 'Google TV',
    conditionGrade: 'Seminova · Pouco uso',
    warranty: '90 dias de garantia',
    price: 1580.0,
    referenceNewPrice: 2299.0,
    availabilityLabel: 'Pronta entrega · 1 unidade',
    imageSrc: heroShowroomImg,
    imageAlt: 'Smart TV TCL 50 polegadas 4K instalada acima de rack de madeira em sala',
    highlights: [
      'Resolução 4K com suporte a HDR10 e Dolby Audio',
      'Comando de voz e Chromecast integrado nativo',
      'Barramento de LEDs revisado com excelente contraste',
      'Ideal para sala de estar e jogos em console',
    ],
    connectivity: ['3x HDMI', '1x USB', 'Wi-Fi Dual Band', 'Bluetooth 5.0', 'P2 Fone'],
    includedItems: [
      'TV TCL 50" 4K revisada',
      'Controle remoto com microfone',
      'Pés laterais + parafusos originais',
      'Cabo de força e recibo com garantia',
    ],
  },
  {
    id: 'tcl-s5400-43-fhd',
    title: 'Smart TV TCL 43" Full HD Borda Fina',
    brand: 'TCL',
    inches: 43,
    category: 'compactas',
    resolution: 'Full HD',
    panelType: 'LED Full HD',
    smartSystem: 'Android TV',
    conditionGrade: 'Usada revisada · Ótimo estado',
    warranty: '90 dias de garantia',
    price: 1120.0,
    referenceNewPrice: 1690.0,
    availabilityLabel: 'Pronta entrega · Estoque conferido',
    imageSrc: tvTcl43Img,
    imageAlt: 'Smart TV TCL 43 polegadas Full HD usada revisada com borda fina sobre aparador',
    highlights: [
      'Tamanho versátil para quartos, salas compactas e escritórios',
      'Tela limpa sem listras, sombras ou marcas de impacto',
      'Compatível com suporte de parede VESA 100x100',
      'Botões físicos, Wi-Fi e entradas HDMI 100% operacionais',
    ],
    connectivity: ['2x HDMI', '1x USB', 'Wi-Fi', 'Entrada AV/Antena', 'Saída Óptica'],
    includedItems: [
      'TV TCL 43" Full HD revisada',
      'Controle remoto funcional',
      'Pés originais instalados',
      'Garantia escrita de 90 dias',
    ],
  },
  {
    id: 'philips-32-hd-smart',
    title: 'Smart TV Philips 32" LED HD Compacta',
    brand: 'Philips',
    inches: 32,
    category: 'compactas',
    resolution: 'HD 1366x768',
    panelType: 'LED Direct',
    smartSystem: 'Smart TV Wi-Fi',
    conditionGrade: 'Seminova · Conservada',
    warranty: '90 dias de garantia',
    price: 790.0,
    referenceNewPrice: 1190.0,
    availabilityLabel: 'Pronta entrega · 2 unidades',
    imageSrc: tvPhilips32Img,
    imageAlt: 'Smart TV Philips 32 polegadas com controle remoto sobre balcão de madeira clara',
    highlights: [
      'Perfeita para quarto, cozinha, recepção ou consultório',
      'Baixo consumo de energia e som nítido sem chiados',
      'Acompanha controle remoto e cabo de alimentação',
      'Testada ao vivo antes da entrega ou retirada',
    ],
    connectivity: ['2x HDMI', '2x USB', 'Wi-Fi integrado', 'Conversor Digital', 'LAN'],
    includedItems: [
      'TV Philips 32" revisada',
      'Controle remoto com pilhas novas',
      'Pés de apoio originais',
      'Certificado de garantia de 90 dias',
    ],
  },
  {
    id: 'samsung-crystal-55-uhd',
    title: 'Smart TV Samsung 55" Crystal UHD 4K',
    brand: 'Samsung',
    inches: 55,
    category: 'grandes',
    resolution: '4K UHD',
    panelType: 'Crystal LED VA',
    smartSystem: 'Tizen Smart TV',
    conditionGrade: 'Seminova · Revisão completa',
    warranty: '90 dias de garantia',
    price: 1890.0,
    referenceNewPrice: 2690.0,
    availabilityLabel: 'Pronta entrega · 1 unidade',
    imageSrc: tvSamsung55Img,
    imageAlt: 'Smart TV Samsung Crystal UHD 55 polegadas 4K revisada em suporte minimalista',
    highlights: [
      'Processador Crystal 4K com upscaling limpo para TV aberta e filmes',
      'Sem marcas na carcaça, canaletas de cabos preservadas',
      'Teste térmico de 4 horas contínuas aprovado em bancada',
      'Pagamento facilitado no Pix ou cartão na retirada/entrega',
    ],
    connectivity: ['3x HDMI', '1x USB', 'Wi-Fi', 'Bluetooth', 'Ethernet'],
    includedItems: [
      'TV Samsung 55" Crystal 4K revisada',
      'Controle remoto Samsung',
      'Base original completa',
      'Termo de garantia Leandro TV (90 dias)',
    ],
  },
];

export const INSPECTION_POINTS: InspectionPoint[] = [
  {
    id: 'display',
    code: '01',
    title: 'Painel e Iluminação sem Manchas',
    description:
      'Avaliamos uniformidade de brilho, contraste e cores sólidas em tela cheia para garantir zero dead pixels, listras ou sombras no backlight.',
  },
  {
    id: 'ports',
    code: '02',
    title: 'Entradas HDMI, USB e Áudio',
    description:
      'Todas as portas HDMI (incluindo ARC), USB, antena digital, saída óptica e placa de rede cabeadas são testadas individualmente com carga real.',
  },
  {
    id: 'wireless',
    code: '03',
    title: 'Placa Wi-Fi, Bluetooth e Sistema',
    description:
      'Verificamos recepção de sinal Wi-Fi 2.4/5GHz, emparelhamento Bluetooth, velocidade dos menus e restauração limpa de fábrica.',
  },
  {
    id: 'power-thermal',
    code: '04',
    title: 'Fonte Interna e Teste Térmico',
    description:
      'Cada televisor passa por ciclo contínuo de funcionamento em bancada para validar estabilidade da fonte e evitar desligamentos espontâneos.',
  },
  {
    id: 'audio-chassis',
    code: '05',
    title: 'Alto-Falantes, Carcaça e Acessórios',
    description:
      'Testamos grave e agudo sem distorção, higienizamos carcaça e entradas, e conferimos pés originais, parafusos VESA e controle remoto.',
  },
  {
    id: 'warranty',
    code: '06',
    title: 'Garantia Escrita de 90 Dias',
    description:
      'Você leva ou recebe sua TV acompanhada de recibo detalhado e garantia de 90 dias no hardware, além de poder testar tudo ligado na hora.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Carlos Eduardo Silveira',
    city: 'Joinville',
    state: 'SC',
    rating: 5,
    date: 'Há 2 dias',
    avatar: '/assets/avatars/avatar-1.jpg?v=2',
    topicTag: 'Compra presencial testada',
    comment:
      'Fui buscar uma Samsung 55" 4K seminova para a sala e já estava tudo ligado na bancada para eu testar HDMI e imagem antes de pagar. Tela zerada, economia grande em relação à loja.',
    purchasedModel: 'Samsung QLED 55" 4K',
  },
  {
    id: '2',
    name: 'Mariana Fontes',
    city: 'Blumenau',
    state: 'SC',
    rating: 5,
    date: 'Há 4 dias',
    avatar: '/assets/avatars/avatar-2.jpg',
    topicTag: 'Estado de nova',
    comment:
      'Precisava de uma TV de 32 polegadas para o quarto da minha mãe e fiquei surpresa com a limpeza e conservação. Veio com controle original, pezinho firme e recibo com garantia.',
    purchasedModel: 'Philips 32" Smart LED',
  },
  {
    id: '3',
    name: 'Lucas Gabriel Oliveira',
    city: 'Itajaí',
    state: 'SC',
    rating: 5,
    date: 'Há 6 dias',
    avatar: '/assets/avatars/avatar-3.jpg?v=2',
    topicTag: 'Vídeo antes de fechar',
    comment:
      'Chamei no WhatsApp, o Leandro mandou vídeo mostrando a LG de 50 polegadas ligada na hora, testando cor branca, preta e as entradas HDMI do meu PlayStation. Chegou certinha no mesmo dia.',
    purchasedModel: 'LG 50" 4K UHD',
  },
  {
    id: '4',
    name: 'Fernanda Cristina Rocha',
    city: 'Jaraguá do Sul',
    state: 'SC',
    rating: 5,
    date: 'Há 1 semana',
    avatar: '/assets/avatars/avatar-4.jpg',
    topicTag: 'Economia real',
    comment:
      'Quase gastei quase três mil numa TV nova de entrada e acabei pegando uma seminova 4K aqui por um preço muito mais justo. Tem 4 meses na minha parede e nunca deu um problema sequer.',
    purchasedModel: 'Samsung Crystal 55" 4K',
  },
  {
    id: '5',
    name: 'Rodrigo Alencar',
    city: 'Navegantes',
    state: 'SC',
    rating: 5,
    date: 'Há 2 semanas',
    avatar: '/assets/avatars/avatar-5.jpg',
    topicTag: 'Atendimento transparente',
    comment:
      'O diferencial é a honestidade: mostram foto real do aparelho, falam tudo que foi conferido na revisão e ainda entregam termo de garantia de 90 dias. Recomendo muito.',
    purchasedModel: 'TCL 43" Full HD',
  },
  {
    id: '6',
    name: 'Patrícia Martins',
    city: 'Balneário Camboriú',
    state: 'SC',
    rating: 5,
    date: 'Há 2 semanas',
    avatar: '/assets/avatars/avatar-6.jpg',
    topicTag: 'Ideal para apartamento',
    comment:
      'Compramos duas TVs usadas revisadas para mobiliar um apartamento alugado, uma de 50" e outra de 32". As duas estão funcionando perfeitamente e economizamos quase R$ 1.800 no conjunto.',
    purchasedModel: 'TCL 50" 4K + 32" LED',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'As TVs usadas têm garantia mesmo sendo seminovas?',
    answer:
      'Sim! Todas as TVs vendidas na Leandro TV passam por revisão completa de bancada antes de irem para o estoque e acompanham garantia escrita de 90 dias cobrindo placa principal, fonte, tela e sistema.',
  },
  {
    question: 'Posso testar a TV ligada antes de concluir a compra?',
    answer:
      'Com certeza. Se você retirar presencialmente, deixamos a TV ligada pronta para testar imagem em fundo claro/escuro, som, Wi-Fi e entradas HDMI. Para envios ou entregas na região, gravamos vídeo contínuo no WhatsApp mostrando o aparelho exato e o número de série em funcionamento.',
  },
  {
    question: 'Quais itens acompanham a TV?',
    answer:
      'Todas as unidades saem completas para uso: cabo de força, controle remoto funcional (original ou compatível dedicado, sempre informado no anúncio), base/pés de apoio e nosso termo de garantia de 90 dias.',
  },
  {
    question: 'As TVs possuem riscos na tela, manchas ou marcas de uso graves?',
    answer:
      'Não trabalhamos com telas trincadas, com listras ou manchas de umidade. Quando alguma moldura traseira tem pequeno detalhe estético normal de uso, informamos com fotos em close e transparência total antes da reserva.',
  },
  {
    question: 'Quais são as formas de pagamento aceitas?',
    answer:
      'Aceitamos pagamento via Pix à vista, dinheiro na retirada e cartão de crédito (com opção de parcelamento conforme simulação combinada diretamente no WhatsApp).',
  },
  {
    question: 'Vocês fazem entrega ou apenas retirada?',
    answer:
      'Trabalhamos com retirada agendada e também realizamos entrega na região de Joinville e cidades próximas (consulte taxa e disponibilidade para o seu bairro pelo WhatsApp).',
  },
  {
    question: 'Como sei se a TV escolhida serve no meu suporte de parede?',
    answer:
      'Cada anúncio informa a polegada e compatibilidade VESA. Basta nos chamar no WhatsApp com a medida do seu painel ou modelo do seu suporte de parede que confirmamos a furação na hora.',
  },
];
