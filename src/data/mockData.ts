export type PlanType = 'Grátis' | 'Pro';
export type LeadStatus = 'Novo Lead' | 'Em Cotação' | 'Orçamento Enviado' | 'Fechado' | 'Cancelado';
export type DeliveryStatus = 'Agendada' | 'Em Rota' | 'Entregue';

export interface LeadOrder {
  id: string;
  nome: string;
  whatsapp: string;
  bairro: string;
  plano: PlanType;
  kit: string;
  itens: string;
  observacoes: string;
  status: LeadStatus;
  criadoEm: string;
}

export interface Customer {
  id: string;
  nome: string;
  whatsapp: string;
  bairro: string;
  plano: PlanType;
  totalPedidos: number;
  ultimoPedido: string;
}

export interface Delivery {
  id: string;
  cliente: string;
  bairro: string;
  mercadoParceiro: string;
  dataAgendada: string;
  status: DeliveryStatus;
}

export interface Reminder {
  id: string;
  cliente: string;
  whatsapp: string;
  dataLembrete: string;
  motivo: string;
  enviado: boolean;
}

export const KIT_TEMPLATES: Record<string, string> = {
  Casal: `2x Arroz Branco 5kg
2x Feijão Carioca 1kg
2x Óleo de Soja 900ml
1x Café Torrado e Moído 500g
6x Leite Integral 1L
2x Açúcar Cristal 1kg
1x Detergente Neutro (pack 3un)
1x Papel Higiênico (12 rolos)`,
  'Família Pequena': `3x Arroz Branco 5kg
3x Feijão Carioca 1kg
3x Óleo de Soja 900ml
2x Café Torrado e Moído 500g
12x Leite Integral 1L
2x Macarrão Espaguete 500g
1x Sabão em Pó 1,6kg
1x Papel Higiênico (16 rolos)`,
  'Família Grande': `5x Arroz Branco 5kg
5x Feijão Carioca 1kg
4x Óleo de Soja 900ml
3x Café Torrado e Moído 500g
24x Leite Integral 1L
4x Macarrão Espaguete 500g
2x Sabão em Pó 1,6kg
2x Papel Higiênico (16 rolos)
2x Água Sanitária 2L`,
  Personalizada: '',
};

export const INITIAL_LEADS: LeadOrder[] = [
  {
    id: 'LD-101',
    nome: 'Carla Mendes',
    whatsapp: '(45) 99912-3456',
    bairro: 'Vila A',
    plano: 'Pro',
    kit: 'Família Pequena',
    itens: KIT_TEMPLATES['Família Pequena'],
    observacoes: 'Preferência por café Melitta ou Pilão.',
    status: 'Em Cotação',
    criadoEm: 'Hoje, 09:40',
  },
  {
    id: 'LD-102',
    nome: 'Rafael Oliveira',
    whatsapp: '(45) 99844-1122',
    bairro: 'Três Lagoas',
    plano: 'Grátis',
    kit: 'Casal',
    itens: KIT_TEMPLATES['Casal'],
    observacoes: 'Entregar após as 18h.',
    status: 'Novo Lead',
    criadoEm: 'Hoje, 11:15',
  },
];

export const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: 'CL-01',
    nome: 'Juliana Ferreira',
    whatsapp: '(45) 99901-2233',
    bairro: 'Jardim Central',
    plano: 'Pro',
    totalPedidos: 3,
    ultimoPedido: '10/12/2026',
  },
  {
    id: 'CL-02',
    nome: 'Marcos Vinícius',
    whatsapp: '(45) 99955-7788',
    bairro: 'Porto Meira',
    plano: 'Grátis',
    totalPedidos: 1,
    ultimoPedido: '02/12/2026',
  },
];

export const INITIAL_DELIVERIES: Delivery[] = [
  {
    id: 'ENT-21',
    cliente: 'Juliana Ferreira',
    bairro: 'Jardim Central',
    mercadoParceiro: 'Atacadão Foz',
    dataAgendada: '21/12/2026 - 14h',
    status: 'Agendada',
  },
  {
    id: 'ENT-20',
    cliente: 'Marcos Vinícius',
    bairro: 'Porto Meira',
    mercadoParceiro: 'Muffato Max',
    dataAgendada: '20/12/2026 - 16h',
    status: 'Em Rota',
  },
];

export const INITIAL_REMINDERS: Reminder[] = [
  {
    id: 'REM-01',
    cliente: 'Marcos Vinícius',
    whatsapp: '(45) 99955-7788',
    dataLembrete: '27/12/2026',
    motivo: 'Reposição mensal de rancho (25 dias após último pedido)',
    enviado: false,
  },
];
