import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  Globe,
  Lock,
  LogOut,
  Plus,
  Search,
  Send,
  Trash2,
} from 'lucide-react';
import {
  CRM_STATUSES,
  NEIGHBORHOOD_FILTERS,
  NICHES,
  PLAN_TIERS,
  calculateIcpScore,
  calculateMonthlyValue,
  generateLeadWhatsAppMessage,
} from '../data/prospecting';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

const STORAGE_KEY = 'delaware_prospeccao_crm_v2';

function readSavedLeads() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (Array.isArray(parsed) && parsed.length > 0) return parsed;
  } catch {
    // sem dados salvos
  }
  return null;
}

function buildWhatsAppLink(phone, message) {
  const digits = (phone || '').replace(/\D/g, '');
  if (!digits) return '';
  const full = digits.startsWith('55') ? digits : `55${digits}`;
  return `https://wa.me/${full}?text=${encodeURIComponent(message)}`;
}

export function ProspectingDashboard() {
  const [unlocked, setUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const [checking, setChecking] = useState(false);
  const [leads, setLeads] = useState([]);

  const [search, setSearch] = useState('');
  const [neighborhoodFilter, setNeighborhoodFilter] = useState('Todos');
  const [nicheFilter, setNicheFilter] = useState('Todos');
  const [statusFilter, setStatusFilter] = useState('Todos');
  const [onlyNoSite, setOnlyNoSite] = useState(false);
  const [copiedId, setCopiedId] = useState('');

  const [showAddForm, setShowAddForm] = useState(false);
  const [newLead, setNewLead] = useState({
    company: '',
    niche: NICHES[0],
    neighborhood: 'Miramar',
    address: '',
    phone: '',
    machines: 8,
    rate: 75,
    hasSite: false,
  });

  // Injeta <meta name="robots" content="noindex, nofollow" /> enquanto /prospeccao estiver montada
  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
    return () => {
      document.head.removeChild(meta);
    };
  }, []);

  useEffect(() => {
    if (!unlocked) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
    } catch {
      // ignore storage quota errors
    }
  }, [leads, unlocked]);

  async function handleUnlock(e) {
    e.preventDefault();
    setChecking(true);
    setPinError('');
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ senha: pinInput }),
      });
      if (res.ok) {
        const data = await res.json();
        setLeads(readSavedLeads() || data.leads);
        setUnlocked(true);
        setPinInput('');
      } else if (res.status === 503) {
        setPinError('Painel fechado: falta cadastrar a senha na Vercel.');
      } else {
        setPinError('Senha incorreta. Tente novamente.');
      }
    } catch {
      setPinError('Sem conexão. Tente novamente.');
    } finally {
      setChecking(false);
    }
  }

  function handleLock() {
    setUnlocked(false);
    setLeads([]);
    setPinInput('');
  }

  const metrics = useMemo(() => {
    const sent = leads.filter((l) => l.status !== 'Pendente').length;
    const pending = leads.filter((l) => l.status === 'Pendente').length;
    const replied = leads.filter((l) => l.status === 'Respondeu').length;
    const closed = leads.filter((l) => l.status === 'Fechado');
    const closedMrr = closed.reduce(
      (acc, l) => acc + calculateMonthlyValue(l.machines, l.rate),
      0
    );
    const noSiteCount = leads.filter((l) => !l.hasSite).length;
    return { total: leads.length, sent, pending, replied, closedCount: closed.length, closedMrr, noSiteCount };
  }, [leads]);

  const filteredLeads = useMemo(() => {
    const q = search.trim().toLowerCase();
    return leads.filter((lead) => {
      if (neighborhoodFilter !== 'Todos' && lead.neighborhood !== neighborhoodFilter) return false;
      if (nicheFilter !== 'Todos' && lead.niche !== nicheFilter) return false;
      if (statusFilter !== 'Todos' && lead.status !== statusFilter) return false;
      if (onlyNoSite && lead.hasSite) return false;
      if (
        q &&
        !lead.company.toLowerCase().includes(q) &&
        !(lead.address || '').toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [leads, search, neighborhoodFilter, nicheFilter, statusFilter, onlyNoSite]);

  function updateStatus(id, status) {
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
  }

  function updatePhone(id, phone) {
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, phone } : l)));
  }

  function removeLead(id) {
    setLeads((prev) => prev.filter((l) => l.id !== id));
  }

  function handleCopy(text, id) {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(''), 1800);
  }

  function handleAddLead(e) {
    e.preventDefault();
    if (!newLead.company.trim()) return;
    setLeads((prev) => [
      {
        ...newLead,
        id: `jp-custom-${Date.now()}`,
        status: 'Pendente',
      },
      ...prev,
    ]);
    setNewLead({
      company: '',
      niche: NICHES[0],
      neighborhood: 'Miramar',
      address: '',
      phone: '',
      machines: 8,
      rate: 75,
      hasSite: false,
    });
    setShowAddForm(false);
  }

  // TELA DE BLOQUEIO POR PIN (antes de renderizar qualquer dado de leads)
  if (!unlocked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#090B0E] px-4 text-slate-100">
        <form
          onSubmit={handleUnlock}
          className="w-full max-w-sm rounded-xl border border-white/15 bg-[#11151B] p-6 shadow-2xl"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
            <Lock className="h-5 w-5" />
          </div>
          <h1 className="mt-4 font-display text-xl font-bold text-white">
            Acesso Restrito · Prospecção
          </h1>
          <p className="mt-1 text-xs leading-relaxed text-slate-400">
            Digite a senha para liberar o Mini-CRM B2B da Delaware Informática.
          </p>

          <div className="mt-5">
            <label htmlFor="pin-input" className="block font-mono text-[11px] text-slate-400">
              SENHA DE ACESSO
            </label>
            <input
              id="pin-input"
              type="password"
              autoComplete="current-password"
              autoFocus
              value={pinInput}
              onChange={(e) => {
                setPinInput(e.target.value);
                setPinError('');
              }}
              placeholder="••••"
              className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#090B0E] px-4 py-3 text-center font-mono text-xl text-white focus:border-emerald-500 focus:outline-none"
            />
            {pinError && (
              <p className="mt-2 font-mono text-xs text-red-400">
                {pinError}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={checking}
            className="mt-5 w-full rounded-lg bg-emerald-500 px-4 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
          >
            {checking ? 'Verificando...' : 'Entrar'}
          </button>

          <a
            href="/"
            className="mt-4 flex items-center justify-center gap-1.5 text-xs text-slate-400 hover:text-slate-200"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Voltar para a página inicial</span>
          </a>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#090B0E] text-slate-100">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0D1015]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-emerald-400">
              Mini-CRM WhatsApp · {metrics.total} Empresas em João Pessoa
            </p>
            <h1 className="font-display text-lg font-bold text-white sm:text-xl">
              Delaware Informática — Prospecção B2B
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#11151B] px-3 py-2 text-xs font-medium text-slate-200 hover:border-white/30"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Site</span>
            </a>
            <button
              type="button"
              onClick={() => setShowAddForm((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Adicionar Empresa</span>
            </button>
            <button
              type="button"
              onClick={handleLock}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#11151B] px-3 py-2 text-xs font-medium text-slate-300 hover:border-red-500/40 hover:text-red-300"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Bloquear</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* KPIs no topo */}
        <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          <div className="rounded-xl border border-emerald-500/35 bg-[#11151B] p-4">
            <div className="flex items-center justify-between text-emerald-400">
              <span className="font-mono text-[11px]">MENSAGENS ENVIADAS</span>
              <Send className="h-3.5 w-3.5" />
            </div>
            <p className="mt-1 font-mono text-2xl font-bold text-emerald-400">
              {metrics.sent} <span className="text-xs font-normal text-slate-400">/ {metrics.total}</span>
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#11151B] p-4">
            <span className="font-mono text-[11px] text-slate-400">PENDENTES</span>
            <p className="mt-1 font-mono text-2xl font-bold text-white">{metrics.pending}</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#11151B] p-4">
            <span className="font-mono text-[11px] text-slate-400">RESPONDERAM</span>
            <p className="mt-1 font-mono text-2xl font-bold text-amber-300">{metrics.replied}</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#11151B] p-4">
            <span className="font-mono text-[11px] text-slate-400">SEM SITE (UPSELL)</span>
            <p className="mt-1 font-mono text-2xl font-bold text-sky-300">{metrics.noSiteCount}</p>
          </div>
          <div className="col-span-2 rounded-xl border border-white/10 bg-[#11151B] p-4 sm:col-span-1">
            <span className="font-mono text-[11px] text-slate-400">FECHADOS (MRR)</span>
            <p className="mt-1 font-mono text-2xl font-bold text-emerald-400">
              R$ {metrics.closedMrr}
            </p>
          </div>
        </section>

        {/* Formulário de adição */}
        {showAddForm && (
          <form
            onSubmit={handleAddLead}
            className="mt-6 rounded-xl border border-emerald-500/35 bg-[#11151B] p-5"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h2 className="font-display text-base font-semibold text-white">
                Cadastrar nova empresa
              </h2>
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="text-xs text-slate-400 hover:text-white"
              >
                Fechar
              </button>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <input
                required
                placeholder="Nome da empresa *"
                value={newLead.company}
                onChange={(e) => setNewLead({ ...newLead, company: e.target.value })}
                className="rounded-lg border border-white/15 bg-[#090B0E] px-3 py-2 text-sm text-white"
              />
              <select
                value={newLead.niche}
                onChange={(e) => setNewLead({ ...newLead, niche: e.target.value })}
                className="rounded-lg border border-white/15 bg-[#090B0E] px-3 py-2 text-sm text-white"
              >
                {NICHES.map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
              <select
                value={newLead.neighborhood}
                onChange={(e) => setNewLead({ ...newLead, neighborhood: e.target.value })}
                className="rounded-lg border border-white/15 bg-[#090B0E] px-3 py-2 text-sm text-white"
              >
                {NEIGHBORHOOD_FILTERS.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
              <input
                placeholder="WhatsApp (ex: 83999990000)"
                value={newLead.phone}
                onChange={(e) => setNewLead({ ...newLead, phone: e.target.value })}
                className="rounded-lg border border-white/15 bg-[#090B0E] px-3 py-2 text-sm text-white"
              />
              <input
                placeholder="Endereço"
                value={newLead.address}
                onChange={(e) => setNewLead({ ...newLead, address: e.target.value })}
                className="rounded-lg border border-white/15 bg-[#090B0E] px-3 py-2 text-sm text-white lg:col-span-2"
              />
              <select
                value={newLead.rate}
                onChange={(e) => setNewLead({ ...newLead, rate: Number(e.target.value) })}
                className="rounded-lg border border-white/15 bg-[#090B0E] px-3 py-2 text-sm text-white"
              >
                {PLAN_TIERS.map((t) => (
                  <option key={t.id} value={t.rate}>
                    {t.label}
                  </option>
                ))}
              </select>
              <div className="flex items-center justify-between gap-3">
                <label className="inline-flex items-center gap-2 text-xs text-slate-300">
                  <input
                    type="checkbox"
                    checked={!newLead.hasSite}
                    onChange={(e) => setNewLead({ ...newLead, hasSite: !e.target.checked })}
                    className="accent-emerald-500"
                  />
                  Sem site
                </label>
                <button
                  type="submit"
                  className="rounded-lg bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400"
                >
                  Salvar
                </button>
              </div>
            </div>
          </form>
        )}

        {/* Filtros */}
        <section className="mt-6 rounded-xl border border-white/10 bg-[#11151B] p-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar empresa ou rua..."
                className="w-full rounded-lg border border-white/15 bg-[#090B0E] py-2 pl-9 pr-3 text-sm text-white placeholder:text-slate-500"
              />
            </div>

            <select
              aria-label="Filtrar por bairro"
              value={neighborhoodFilter}
              onChange={(e) => setNeighborhoodFilter(e.target.value)}
              className="rounded-lg border border-white/15 bg-[#090B0E] px-3 py-2 text-sm text-white"
            >
              <option value="Todos">Todos os bairros</option>
              {NEIGHBORHOOD_FILTERS.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>

            <select
              aria-label="Filtrar por nicho"
              value={nicheFilter}
              onChange={(e) => setNicheFilter(e.target.value)}
              className="rounded-lg border border-white/15 bg-[#090B0E] px-3 py-2 text-sm text-white"
            >
              <option value="Todos">Todos os nichos</option>
              {NICHES.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>

            <select
              aria-label="Filtrar por status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border border-white/15 bg-[#090B0E] px-3 py-2 text-sm text-white"
            >
              <option value="Todos">Todos os status</option>
              {CRM_STATUSES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setOnlyNoSite((v) => !v)}
              className={`inline-flex items-center justify-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                onlyNoSite
                  ? 'border-sky-400 bg-sky-500/15 text-sky-200'
                  : 'border-white/15 bg-[#090B0E] text-slate-300 hover:border-white/30'
              }`}
            >
              <Globe className="h-3.5 w-3.5" />
              <span>Tag: Sem site ({metrics.noSiteCount})</span>
            </button>
          </div>
          <p className="mt-3 font-mono text-xs text-slate-400">
            Exibindo {filteredLeads.length} de {leads.length} empresas
          </p>
        </section>

        {/* Lista de Empresas */}
        <section className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredLeads.map((lead) => {
            const icp = calculateIcpScore(lead);
            const monthly = calculateMonthlyValue(lead.machines, lead.rate);
            const message = generateLeadWhatsAppMessage(lead);
            const waUrl = buildWhatsAppLink(lead.phone, message);

            return (
              <article
                key={lead.id}
                className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#11151B] p-5"
              >
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[11px] text-slate-400">
                          {lead.neighborhood} · {lead.niche}
                        </span>
                        {!lead.hasSite && (
                          <span className="rounded border border-sky-500/40 bg-sky-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-sky-300">
                            Sem site
                          </span>
                        )}
                      </div>
                      <h3 className="mt-1 font-display text-base font-semibold text-white">
                        {lead.company}
                      </h3>
                    </div>

                    <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-300">
                      ICP {icp}/10
                    </span>
                  </div>

                  <p className="mt-2 text-xs text-slate-400">{lead.address}</p>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/10 bg-[#090B0E] px-3 py-2 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="text-slate-400">Tel/WA:</span>
                      <input
                        aria-label={`Telefone de ${lead.company}`}
                        value={lead.phone}
                        onChange={(e) => updatePhone(lead.id, e.target.value)}
                        placeholder="Adicionar número..."
                        className="w-32 bg-transparent font-mono text-slate-100 placeholder:text-slate-600 focus:outline-none"
                      />
                    </div>
                    <span className="font-mono font-semibold text-emerald-400">
                      {lead.machines} máq · ~R$ {monthly}/mês
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
                  <select
                    aria-label={`Status de ${lead.company}`}
                    value={lead.status}
                    onChange={(e) => updateStatus(lead.id, e.target.value)}
                    className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold ${
                      lead.status === 'Fechado'
                        ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
                        : lead.status === 'Respondeu'
                        ? 'border-amber-500/50 bg-amber-500/15 text-amber-300'
                        : lead.status === 'Mensagem Enviada'
                        ? 'border-sky-500/40 bg-sky-500/10 text-sky-300'
                        : 'border-white/15 bg-[#090B0E] text-slate-200'
                    }`}
                  >
                    {CRM_STATUSES.map((st) => (
                      <option key={st.id} value={st.id}>
                        {st.label}
                      </option>
                    ))}
                  </select>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopy(message, lead.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#090B0E] px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-white/30"
                    >
                      {copiedId === lead.id ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          <span>Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copiar Texto</span>
                        </>
                      )}
                    </button>

                    {waUrl ? (
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => {
                          if (lead.status === 'Pendente') {
                            updateStatus(lead.id, 'Mensagem Enviada');
                          }
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-slate-950 hover:bg-emerald-400"
                      >
                        <WhatsAppIcon className="h-3.5 w-3.5" />
                        <span>Abrir WhatsApp</span>
                      </a>
                    ) : (
                      <span className="rounded-lg border border-white/10 bg-[#090B0E] px-2.5 py-1.5 font-mono text-[11px] text-slate-500">
                        Sem tel.
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => removeLead(lead.id)}
                      aria-label={`Remover ${lead.company}`}
                      className="rounded-lg border border-white/10 p-1.5 text-slate-400 hover:border-red-500/40 hover:text-red-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      </main>
    </div>
  );
}
