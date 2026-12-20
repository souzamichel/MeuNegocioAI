import { useState, useEffect } from 'react';
import {
  ShoppingBasket,
  MessageCircle,
  Truck,
  CheckCircle2,
  ClipboardList,
  Users,
  Bell,
  Lock,
  ArrowRight,
  Sparkles,
  UserCheck,
  ShieldCheck,
} from 'lucide-react';
import {
  KIT_TEMPLATES,
  INITIAL_LEADS,
  INITIAL_CUSTOMERS,
  INITIAL_DELIVERIES,
  INITIAL_REMINDERS,
  type PlanType,
  type LeadOrder,
  type Customer,
  type Delivery,
  type Reminder,
  type LeadStatus,
} from './data/mockData';

const STORAGE_KEYS = {
  leads: 'ranchofacil_leads_v1',
  customers: 'ranchofacil_customers_v1',
  deliveries: 'ranchofacil_deliveries_v1',
  reminders: 'ranchofacil_reminders_v1',
};

function loadState<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [view, setView] = useState<'public' | 'admin'>('public');
  const [adminAuth, setAdminAuth] = useState(false);
  const [adminTab, setAdminTab] = useState<'leads' | 'clientes' | 'entregas' | 'lembretes'>('leads');
  const [leadFilter, setLeadFilter] = useState<'Todos' | LeadStatus>('Todos');

  // Persisted MVP state
  const [leads, setLeads] = useState<LeadOrder[]>(() => loadState(STORAGE_KEYS.leads, INITIAL_LEADS));
  const [customers, setCustomers] = useState<Customer[]>(() =>
    loadState(STORAGE_KEYS.customers, INITIAL_CUSTOMERS)
  );
  const [deliveries, setDeliveries] = useState<Delivery[]>(() =>
    loadState(STORAGE_KEYS.deliveries, INITIAL_DELIVERIES)
  );
  const [reminders, setReminders] = useState<Reminder[]>(() =>
    loadState(STORAGE_KEYS.reminders, INITIAL_REMINDERS)
  );

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.leads, JSON.stringify(leads));
  }, [leads]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.customers, JSON.stringify(customers));
  }, [customers]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.deliveries, JSON.stringify(deliveries));
  }, [deliveries]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.reminders, JSON.stringify(reminders));
  }, [reminders]);

  // Public Form State
  const [nome, setNome] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [bairro, setBairro] = useState('');
  const [plano, setPlano] = useState<PlanType>('Grátis');
  const [kit, setKit] = useState<string>('Casal');
  const [itens, setItens] = useState<string>(KIT_TEMPLATES['Casal']);
  const [observacoes, setObservacoes] = useState('');
  const [submittedLead, setSubmittedLead] = useState<LeadOrder | null>(null);

  const handleSelectKit = (selectedKit: string) => {
    setKit(selectedKit);
    setItens(KIT_TEMPLATES[selectedKit] ?? '');
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nome.trim() || !whatsapp.trim() || !bairro.trim() || !itens.trim()) return;

    const newLead: LeadOrder = {
      id: `LD-${Math.floor(100 + Math.random() * 900)}`,
      nome: nome.trim(),
      whatsapp: whatsapp.trim(),
      bairro: bairro.trim(),
      plano,
      kit,
      itens: itens.trim(),
      observacoes: observacoes.trim(),
      status: 'Novo Lead',
      criadoEm: 'Agora mesmo',
    };

    setLeads((prev) => [newLead, ...prev]);
    setSubmittedLead(newLead);
  };

  const buildWhatsAppUrl = (lead: LeadOrder) => {
    const msg = `Olá! Montei meu rancho no *RanchoFácil* 🛒\n\n*Nome:* ${lead.nome}\n*Bairro (Foz):* ${lead.bairro}\n*Plano:* ${lead.plano}\n*Kit:* ${lead.kit}\n\n*Lista de Itens:*\n${lead.itens}${
      lead.observacoes ? `\n\n*Observações:* ${lead.observacoes}` : ''
    }`;
    return `https://wa.me/5545999999999?text=${encodeURIComponent(msg)}`;
  };

  const handleUpdateLeadStatus = (id: string, status: LeadStatus) => {
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
  };

  const handleConvertLeadToCustomer = (lead: LeadOrder) => {
    handleUpdateLeadStatus(lead.id, 'Fechado');
    const newCustomer: Customer = {
      id: `CL-${Math.floor(10 + Math.random() * 90)}`,
      nome: lead.nome,
      whatsapp: lead.whatsapp,
      bairro: lead.bairro,
      plano: lead.plano,
      totalPedidos: 1,
      ultimoPedido: new Date().toLocaleDateString('pt-BR'),
    };
    setCustomers((prev) => [newCustomer, ...prev]);
  };

  const handleToggleReminder = (id: string) => {
    setReminders((prev) => prev.map((r) => (r.id === id ? { ...r, enviado: !r.enviado } : r)));
  };

  const handleScheduleDelivery = (lead: LeadOrder) => {
    const newDelivery: Delivery = {
      id: `ENT-${Math.floor(22 + Math.random() * 78)}`,
      cliente: lead.nome,
      bairro: lead.bairro,
      mercadoParceiro: 'Atacadão Foz',
      dataAgendada: 'Amanhã - 14h',
      status: 'Agendada',
    };
    setDeliveries((prev) => [newDelivery, ...prev]);
    setAdminTab('entregas');
  };

  const itemCount = itens
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean).length;

  const filteredLeads =
    leadFilter === 'Todos' ? leads : leads.filter((l) => l.status === leadFilter);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#1E293B]">
      {/* Navbar */}
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#16A34A] text-white">
              <ShoppingBasket className="h-5 w-5" />
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-[#1E293B]">RanchoFácil</span>
              <span className="ml-2 hidden rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-[#16A34A] sm:inline-block">
                Foz do Iguaçu • PR
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setView('public')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                view === 'public'
                  ? 'bg-[#16A34A] text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              Página do Cliente
            </button>
            <button
              type="button"
              onClick={() => setView('admin')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                view === 'admin'
                  ? 'bg-[#1E293B] text-white'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Lock className="h-3.5 w-3.5" />
              Painel Admin
            </button>
          </div>
        </div>
      </header>

      {view === 'public' ? (
        <main>
          {/* Hero */}
          <section className="border-b border-slate-200 bg-white">
            <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
              <div className="mx-auto max-w-3xl text-center">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-[#F97316]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Cotação inteligente nos atacadões de Foz do Iguaçu
                </span>
                <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#1E293B] sm:text-5xl">
                  Seu rancho do mês sem filas, sem peso e com o melhor preço.
                </h1>
                <p className="mt-4 text-base text-slate-600 sm:text-lg">
                  Monte sua lista em 2 minutos. Nós cotamos nos principais mercados e atacarejos da cidade,
                  enviamos o melhor orçamento no seu WhatsApp e entregamos na sua casa.
                </p>
                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <a
                    href="#monte-seu-rancho"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#16A34A] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
                  >
                    Montar meu Rancho Agora
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>

              {/* 3 Passos */}
              <div className="mt-12 grid gap-5 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
                  <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-100 text-[#16A34A] font-bold">
                    1
                  </div>
                  <h3 className="font-bold text-[#1E293B]">Monte sua lista</h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Escolha um kit-base (Casal ou Família) ou personalize com os itens da sua casa.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
                  <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-orange-100 text-[#F97316] font-bold">
                    2
                  </div>
                  <h3 className="font-bold text-[#1E293B]">Cotação no WhatsApp</h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Comparamos nos atacadões de Foz e enviamos o orçamento fechado para você aprovar.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
                  <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-100 text-[#16A34A] font-bold">
                    3
                  </div>
                  <h3 className="font-bold text-[#1E293B]">Entrega em casa</h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Ideal para quem está sem tempo, sem carro ou mora longe dos grandes mercados.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Planos */}
          <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
            <h2 className="text-center text-2xl font-bold text-[#1E293B]">
              Escolha como quer começar
            </h2>
            <p className="mt-1 text-center text-sm text-slate-600">
              No MVP você não paga nada online — o fechamento é combinado direto no WhatsApp.
            </p>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <div
                onClick={() => setPlano('Grátis')}
                className={`cursor-pointer rounded-xl border p-6 transition ${
                  plano === 'Grátis'
                    ? 'border-[#16A34A] bg-white ring-2 ring-[#16A34A]/20'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold">Plano Grátis</h3>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                    R$ 0 / mês
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-600">
                  Ideal para testar o serviço com compras menores.
                </p>
                <ul className="mt-4 space-y-2 text-sm text-slate-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#16A34A]" />
                    Até 3 pedidos por mês
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#16A34A]" />
                    Cestas de até R$ 300 por pedido
                  </li>
                </ul>
              </div>

              <div
                onClick={() => setPlano('Pro')}
                className={`cursor-pointer rounded-xl border p-6 transition ${
                  plano === 'Pro'
                    ? 'border-[#16A34A] bg-white ring-2 ring-[#16A34A]/20'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold">Plano Pro</h3>
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-[#16A34A]">
                    R$ 19,90 / mês
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-600">
                  Para o rancho completo da família todo mês, sem limites.
                </p>
                <ul className="mt-4 space-y-2 text-sm text-slate-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#16A34A]" />
                    Pedidos e valor de cesta ilimitados
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#16A34A]" />
                    Lista recorrente + lembretes mensais
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Formulário */}
          <section id="monte-seu-rancho" className="mx-auto max-w-4xl px-4 pb-16 sm:px-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-xl font-bold text-[#1E293B] sm:text-2xl">
                Monte seu Rancho
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Preencha seus dados e ajuste a lista abaixo para receber a cotação no WhatsApp.
              </p>

              {submittedLead ? (
                <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[#16A34A]" />
                  <h3 className="mt-3 text-lg font-bold text-[#1E293B]">
                    Pedido #{submittedLead.id} registrado com sucesso!
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Seu pedido já aparece no nosso Painel Admin. Clique abaixo para enviar a lista pronta no WhatsApp:
                  </p>
                  <div className="mt-5 flex flex-wrap justify-center gap-3">
                    <a
                      href={buildWhatsAppUrl(submittedLead)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#16A34A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Enviar Lista no WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedLead(null)}
                      className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      Fazer outro pedido
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmitOrder} className="mt-6 space-y-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                        Nome completo
                      </label>
                      <input
                        required
                        type="text"
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                        placeholder="Ex.: Ana Paula Silva"
                        className="w-full rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-2.5 text-sm focus:border-[#16A34A] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                        WhatsApp
                      </label>
                      <input
                        required
                        type="text"
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value)}
                        placeholder="(45) 99999-9999"
                        className="w-full rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-2.5 text-sm focus:border-[#16A34A] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                        Bairro em Foz do Iguaçu
                      </label>
                      <input
                        required
                        type="text"
                        value={bairro}
                        onChange={(e) => setBairro(e.target.value)}
                        placeholder="Ex.: Vila A, Três Lagoas, Centro..."
                        className="w-full rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-2.5 text-sm focus:border-[#16A34A] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                        Plano de Interesse
                      </label>
                      <select
                        value={plano}
                        onChange={(e) => setPlano(e.target.value as PlanType)}
                        className="w-full rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-2.5 text-sm focus:border-[#16A34A] focus:bg-white focus:outline-none"
                      >
                        <option value="Grátis">Plano Grátis (até R$ 300 / 3x mês)</option>
                        <option value="Pro">Plano Pro (R$ 19,90/mês - Ilimitado)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-semibold text-slate-700">
                      Escolha um Kit-Base (você pode editar os itens abaixo)
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {Object.keys(KIT_TEMPLATES).map((k) => (
                        <button
                          key={k}
                          type="button"
                          onClick={() => handleSelectKit(k)}
                          className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                            kit === k
                              ? 'bg-[#16A34A] text-white'
                              : 'border border-slate-200 bg-[#F8FAFC] text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          {k}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="mb-1.5 flex items-center justify-between">
                      <label className="block text-xs font-semibold text-slate-700">
                        Lista de Produtos
                      </label>
                      <span className="text-xs font-medium text-[#16A34A]">
                        {itemCount} {itemCount === 1 ? 'item' : 'itens'} na lista
                      </span>
                    </div>
                    <textarea
                      required
                      rows={6}
                      value={itens}
                      onChange={(e) => setItens(e.target.value)}
                      placeholder="Digite os itens e quantidades..."
                      className="w-full rounded-lg border border-slate-200 bg-[#F8FAFC] p-3 text-sm focus:border-[#16A34A] focus:bg-white focus:outline-none"
                    />
                    {plano === 'Grátis' && (kit === 'Família Grande' || itemCount > 8) && (
                      <p className="mt-2 rounded-lg bg-orange-50 px-3 py-2 text-xs text-[#F97316]">
                        💡 Dica: listas maiores costumam passar de R$ 300. Considere o <strong>Plano Pro</strong> para pedidos sem limite de valor.
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      Observações / Marcas preferidas (opcional)
                    </label>
                    <input
                      type="text"
                      value={observacoes}
                      onChange={(e) => setObservacoes(e.target.value)}
                      placeholder="Ex.: Preferência por arroz parboilizado, entregar após 18h..."
                      className="w-full rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-2.5 text-sm focus:border-[#16A34A] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-[#16A34A] py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
                  >
                    Solicitar Orçamento no WhatsApp
                  </button>
                </form>
              )}
            </div>
          </section>
        </main>
      ) : (
        /* Admin Panel */
        <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          {!adminAuth ? (
            <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
              <ShieldCheck className="mx-auto h-10 w-10 text-[#16A34A]" />
              <h2 className="mt-3 text-xl font-bold">Painel Administrativo</h2>
              <p className="mt-1 text-sm text-slate-600">
                Área do operador para gerenciar cotações, clientes, entregas e lembretes de recompra.
              </p>
              <button
                type="button"
                onClick={() => setAdminAuth(true)}
                className="mt-5 w-full rounded-xl bg-[#1E293B] py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Entrar no Painel (Demo MVP)
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold text-[#1E293B]">Gestão RanchoFácil</h1>
                  <p className="text-sm text-slate-600">
                    Operação manual nos bastidores • Foz do Iguaçu
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'leads', label: `Leads (${leads.length})`, icon: ClipboardList },
                    { id: 'clientes', label: `Clientes (${customers.length})`, icon: Users },
                    { id: 'entregas', label: `Entregas (${deliveries.length})`, icon: Truck },
                    { id: 'lembretes', label: `Lembretes (${reminders.length})`, icon: Bell },
                  ].map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setAdminTab(tab.id as typeof adminTab)}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                          adminTab === tab.id
                            ? 'bg-[#16A34A] text-white'
                            : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {adminTab === 'leads' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    {(['Todos', 'Novo Lead', 'Em Cotação', 'Orçamento Enviado', 'Fechado', 'Cancelado'] as const).map(
                      (st) => (
                        <button
                          key={st}
                          type="button"
                          onClick={() => setLeadFilter(st)}
                          className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                            leadFilter === st
                              ? 'bg-[#1E293B] text-white'
                              : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          {st}
                        </button>
                      )
                    )}
                  </div>
                  <div className="grid gap-4">
                  {filteredLeads.map((lead) => (
                    <div
                      key={lead.id}
                      className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-slate-400">{lead.id}</span>
                            <h3 className="font-bold text-[#1E293B]">{lead.nome}</h3>
                            <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-[#16A34A]">
                              Plano {lead.plano}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-slate-600">
                            {lead.whatsapp} • Bairro: <strong>{lead.bairro}</strong> • Kit: {lead.kit} ({lead.criadoEm})
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <select
                            value={lead.status}
                            onChange={(e) =>
                              handleUpdateLeadStatus(lead.id, e.target.value as LeadStatus)
                            }
                            className="rounded-lg border border-slate-200 bg-[#F8FAFC] px-2.5 py-1.5 text-xs font-medium"
                          >
                            {['Novo Lead', 'Em Cotação', 'Orçamento Enviado', 'Fechado', 'Cancelado'].map(
                              (st) => (
                                <option key={st} value={st}>
                                  {st}
                                </option>
                              )
                            )}
                          </select>
                          <a
                            href={buildWhatsAppUrl(lead)}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg bg-[#16A34A] px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            WhatsApp
                          </a>
                          {lead.status !== 'Fechado' && (
                            <button
                              type="button"
                              onClick={() => handleConvertLeadToCustomer(lead)}
                              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                            >
                              <UserCheck className="h-3.5 w-3.5 text-[#16A34A]" />
                              Virar Cliente
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => handleScheduleDelivery(lead)}
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                          >
                            <Truck className="h-3.5 w-3.5 text-[#F97316]" />
                            Agendar Entrega
                          </button>
                        </div>
                      </div>
                      <pre className="mt-3 whitespace-pre-wrap rounded-lg bg-[#F8FAFC] p-3 font-sans text-xs text-slate-700">
                        {lead.itens}
                      </pre>
                    </div>
                  ))}
                  </div>
                </div>
              )}

              {adminTab === 'clientes' && (
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                      <tr>
                        <th className="px-4 py-3">Cliente</th>
                        <th className="px-4 py-3">Bairro</th>
                        <th className="px-4 py-3">Plano</th>
                        <th className="px-4 py-3">Pedidos</th>
                        <th className="px-4 py-3">Último Pedido</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {customers.map((c) => (
                        <tr key={c.id}>
                          <td className="px-4 py-3 font-medium">
                            {c.nome}
                            <div className="text-xs text-slate-500">{c.whatsapp}</div>
                          </td>
                          <td className="px-4 py-3 text-slate-600">{c.bairro}</td>
                          <td className="px-4 py-3">
                            <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-[#16A34A]">
                              {c.plano}
                            </span>
                          </td>
                          <td className="px-4 py-3">{c.totalPedidos}</td>
                          <td className="px-4 py-3 text-slate-600">{c.ultimoPedido}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {adminTab === 'entregas' && (
                <div className="grid gap-4 sm:grid-cols-2">
                  {deliveries.map((d) => (
                    <div
                      key={d.id}
                      className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-400">{d.id}</span>
                        <span className="rounded-full bg-orange-50 px-2.5 py-0.5 text-xs font-semibold text-[#F97316]">
                          {d.status}
                        </span>
                      </div>
                      <h3 className="mt-2 font-bold">{d.cliente}</h3>
                      <p className="text-xs text-slate-600">
                        Bairro: {d.bairro} • Parceiro: <strong>{d.mercadoParceiro}</strong>
                      </p>
                      <p className="mt-2 text-xs font-medium text-slate-700">
                        Agendada para: {d.dataAgendada}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {adminTab === 'lembretes' && (
                <div className="grid gap-4">
                  {reminders.map((r) => (
                    <div
                      key={r.id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                    >
                      <div>
                        <h3 className="font-bold">{r.cliente}</h3>
                        <p className="text-xs text-slate-600">
                          {r.motivo} • Data: <strong>{r.dataLembrete}</strong>
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleToggleReminder(r.id)}
                        className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                          r.enviado
                            ? 'bg-emerald-100 text-[#16A34A]'
                            : 'bg-[#16A34A] text-white hover:bg-emerald-700'
                        }`}
                      >
                        {r.enviado ? 'Lembrete Enviado ✓' : 'Marcar como Enviado'}
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </main>
      )}
    </div>
  );
}
