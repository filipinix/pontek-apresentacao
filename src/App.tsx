import { useState, useEffect, useMemo, useRef } from 'react';
import {
  ChevronRight,
  Moon,
  Sun,
  Search,
  Calculator,
  ShieldCheck,
  UserCheck,
  MapPin,
  WifiOff,
  BarChart3,
  Check,
  X,
  Phone,
  Mail,
  Globe,
  Sparkles,
  Award,
  CheckCircle,
  Menu,
  ArrowUpCircle,
} from 'lucide-react';
import './App.css';

// Custom inline SVG icons to avoid lucide-react version mismatches
const WhatsAppIcon = ({ size = 18 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" style={{ display: 'block' }}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.116 1.523 5.847L.057 23.886a.5.5 0 0 0 .619.612l6.162-1.615A11.94 11.94 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22a9.94 9.94 0 0 1-5.065-1.379l-.363-.214-3.76.985.998-3.659-.234-.374A9.945 9.945 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
  </svg>
);

const InstagramIcon = ({ size = 18 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const LinkedinIcon = ({ size = 18 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

interface Resource {
  name: string;
  category: 'mobility' | 'management' | 'security';
}

const RESOURCES: Resource[] = [
  { name: 'Aplicativo Android', category: 'mobility' },
  { name: 'Aplicativo iPhone', category: 'mobility' },
  { name: 'Painel Web', category: 'management' },
  { name: 'Controle de Jornada', category: 'management' },
  { name: 'Banco de Horas', category: 'management' },
  { name: 'Biometria Facial', category: 'security' },
  { name: 'Geolocalização', category: 'mobility' },
  { name: 'Geofencing', category: 'mobility' },
  { name: 'Justificativas', category: 'management' },
  { name: 'Aprovação de Ajustes', category: 'management' },
  { name: 'Relatórios', category: 'management' },
  { name: 'Auditoria', category: 'security' },
  { name: 'Fechamento Mensal', category: 'management' },
  { name: 'Exportação de Dados', category: 'management' },
  { name: 'Gestão de Escalas', category: 'management' },
  { name: 'Histórico Completo', category: 'management' },
  { name: 'Segurança dos Dados (LGPD)', category: 'security' },
  { name: 'Backup Automático', category: 'security' },
  { name: 'Multiempresa', category: 'management' },
  { name: 'Multiusuário', category: 'management' },
];

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [employees, setEmployees] = useState<number>(12);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'all' | 'mobility' | 'management' | 'security'>('all');
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [formData, setFormData] = useState({
    nome: '',
    empresa: '',
    whatsapp: '',
    email: '',
    colaboradores: '1-10',
  });
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  const filteredResources = useMemo(() => {
    return RESOURCES.filter(res => {
      const matchesSearch = res.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesTab = activeTab === 'all' || res.category === activeTab;
      return matchesSearch && matchesTab;
    });
  }, [searchTerm, activeTab]);

  const totalPrice = employees * 20;

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nome || !formData.empresa || !formData.email) {
      showToast('Por favor, preencha os campos obrigatórios.');
      return;
    }
    setFormSubmitted(true);
    showToast('Solicitação enviada com sucesso!');
  };

  const handleResetForm = () => {
    setFormData({ nome: '', empresa: '', whatsapp: '', email: '', colaboradores: '1-10' });
    setFormSubmitted(false);
  };

  return (
    <div className="site-root">
      {/* Toast */}
      {toastMessage && (
        <div className="toast-message">
          <Check size={16} /> {toastMessage}
        </div>
      )}

      {/* Back to top */}
      {showBackToTop && (
        <button
          className="back-to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Voltar ao topo"
        >
          <ArrowUpCircle size={28} />
        </button>
      )}

      {/* ===================== NAVBAR ===================== */}
      <header className="navbar">
        <a href="/" className="navbar-logo">
          <div className="logo-icon">P</div>
          <span className="logo-text">PONTEK<span className="logo-dot">.</span></span>
        </a>

        <nav className={`navbar-links ${mobileMenuOpen ? 'open' : ''}`}>
          <button onClick={() => scrollTo('sobre')}>Quem Somos</button>
          <button onClick={() => scrollTo('pilares')}>Diferenciais</button>
          <button onClick={() => scrollTo('recursos')}>Recursos</button>
          <button onClick={() => scrollTo('precos')}>Preços</button>
          <button onClick={() => scrollTo('contato')}>Contato</button>
        </nav>

        <div className="navbar-actions">
          <button className="theme-switch" onClick={toggleTheme} aria-label="Alternar Tema">
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
          <a
            href="https://wa.me/5515996988518"
            target="_blank"
            rel="noopener noreferrer"
            className="navbar-cta"
          >
            <WhatsAppIcon size={16} /> Falar no WhatsApp
          </a>
          <button
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(o => !o)}
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* ===================== HERO ===================== */}
      <section className="hero-section" id="hero" ref={heroRef}>
        <div className="hero-bg-blobs">
          <div className="hero-blob blob-1" />
          <div className="hero-blob blob-2" />
        </div>
        <div className="hero-content">
          <div className="hero-badge">
            <Sparkles size={14} /> Lançamento Oficial
          </div>
          <h1 className="hero-title">
            PONTEK
            <span className="hero-title-accent">.</span>
          </h1>
          <p className="hero-subtitle">Sistema Inteligente de Controle de Jornada</p>
          <p className="hero-desc">
            Plataforma digital completa para gestão de ponto eletrônico. Biometria facial,
            geolocalização, banco de horas automático e total conformidade com a legislação
            trabalhista brasileira.
          </p>
          <div className="hero-actions">
            <a
              href="https://wa.me/5515996988518"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <WhatsAppIcon size={18} /> Solicitar Demonstração
            </a>
            <button className="btn-outline" onClick={() => scrollTo('pilares')}>
              Conheça os Recursos <ChevronRight size={16} />
            </button>
          </div>
          <div className="hero-stats">
            <div className="hero-stat">
              <span className="hero-stat-value">REP-P</span>
              <span className="hero-stat-label">Portaria 671/2021</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <span className="hero-stat-value">99,9%</span>
              <span className="hero-stat-label">Disponibilidade</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <span className="hero-stat-value">Zero</span>
              <span className="hero-stat-label">Hardware necessário</span>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-image-frame">
            <img
              src={`${import.meta.env.BASE_URL}pontek_app_mockup.jpg`}
              alt="Aplicativo PONTEK de Ponto Eletrônico"
              className="hero-image"
            />
          </div>
        </div>
      </section>

      {/* ===================== QUEM SOMOS ===================== */}
      <section className="section section-white" id="sobre">
        <div className="section-inner">
          <div className="section-tag">Quem Somos</div>
          <h2 className="section-title">
            Evolução Digital no <span>Controle de Ponto</span>
          </h2>
          <p className="section-desc">
            A <strong>PONTEK</strong> é uma plataforma moderna de gestão de jornada desenvolvida
            para empresas que desejam substituir controles manuais ou relógios físicos por uma
            solução digital completa, segura e totalmente alinhada à legislação trabalhista
            brasileira.
          </p>
          <div className="stat-grid">
            <div className="stat-card">
              <ShieldCheck size={28} className="stat-icon" />
              <div className="stat-number">REP-P</div>
              <div className="stat-label">Portaria 671/2021</div>
            </div>
            <div className="stat-card">
              <Globe size={28} className="stat-icon" />
              <div className="stat-number">99,9%</div>
              <div className="stat-label">Disponibilidade na Nuvem</div>
            </div>
            <div className="stat-card">
              <Award size={28} className="stat-icon" />
              <div className="stat-number">Zero</div>
              <div className="stat-label">Custo de Hardware</div>
            </div>
            <div className="stat-card">
              <Sparkles size={28} className="stat-icon" />
              <div className="stat-number">Rápida</div>
              <div className="stat-label">Implantação do Sistema</div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== PILARES / POR QUE PONTEK ===================== */}
      <section className="section section-tinted" id="pilares">
        <div className="section-inner">
          <div className="section-tag">Nossos Pilares</div>
          <h2 className="section-title">
            Por que escolher a <span>PONTEK</span>?
          </h2>
          <p className="section-desc">
            Seis razões que fazem da PONTEK a escolha certa para modernizar o controle de jornada
            da sua empresa com segurança e praticidade.
          </p>

          <div className="pillar-grid">
            <div className="pillar-card">
              <div className="pillar-icon"><ShieldCheck size={22} /></div>
              <h3>Conformidade Legal</h3>
              <ul>
                <li><Check size={13} /> Atendimento à Portaria MTP nº 671/2021 (REP-P)</li>
                <li><Check size={13} /> Preservação do AFD original</li>
                <li><Check size={13} /> Registro íntegro e trilha de auditoria</li>
              </ul>
            </div>

            <div className="pillar-card">
              <div className="pillar-icon"><UserCheck size={22} /></div>
              <h3>Biometria Facial</h3>
              <ul>
                <li><Check size={13} /> Reconhecimento inteligente antifraude</li>
                <li><Check size={13} /> Redução drástica de marcações indevidas</li>
                <li><Check size={13} /> Sólida proteção jurídica corporativa</li>
              </ul>
            </div>

            <div className="pillar-card">
              <div className="pillar-icon"><MapPin size={22} /></div>
              <h3>Geolocalização Inteligente</h3>
              <ul>
                <li><Check size={13} /> Validação automática de local de trabalho</li>
                <li><Check size={13} /> Cerca Eletrônica (Geofencing)</li>
                <li><Check size={13} /> Controle operacional de equipes externas</li>
              </ul>
            </div>

            <div className="pillar-card">
              <div className="pillar-icon"><WifiOff size={22} /></div>
              <h3>Funcionamento Offline</h3>
              <ul>
                <li><Check size={13} /> Registro ativo mesmo sem internet</li>
                <li><Check size={13} /> Criptografia local segura</li>
                <li><Check size={13} /> Sincronização automática ao reconectar</li>
              </ul>
            </div>

            <div className="pillar-card">
              <div className="pillar-icon"><Calculator size={22} /></div>
              <h3>Banco de Horas Automático</h3>
              <ul>
                <li><Check size={13} /> Cálculo de extras, atrasos e faltas</li>
                <li><Check size={13} /> Atualização de saldo em tempo real</li>
                <li><Check size={13} /> Fim das planilhas manuais</li>
              </ul>
            </div>

            <div className="pillar-card">
              <div className="pillar-icon"><BarChart3 size={22} /></div>
              <h3>Relatórios Inteligentes</h3>
              <ul>
                <li><Check size={13} /> Espelho de ponto completo</li>
                <li><Check size={13} /> Indicadores gerenciais visuais</li>
                <li><Check size={13} /> Integração com sistemas de contabilidade</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== BENEFÍCIOS ===================== */}
      <section className="section section-white" id="beneficios">
        <div className="section-inner">
          <div className="section-tag">Impacto no RH</div>
          <h2 className="section-title">
            Benefícios para a sua <span>Empresa</span>
          </h2>
          <div className="benefit-grid">
            <div className="benefit-card">
              <div className="benefit-icon-wrap"><ShieldCheck size={28} /></div>
              <div className="benefit-badge">Compliance</div>
              <h3>Redução de Processos Trabalhistas</h3>
              <p>Maior segurança jurídica através de registros invioláveis e totalmente auditáveis, blindando sua empresa contra passivos.</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon-wrap"><Calculator size={28} /></div>
              <div className="benefit-badge">Economia</div>
              <h3>Redução de Custos Operacionais</h3>
              <p>Eliminação total de relógios físicos caros, bobinas de papel e altos custos com manutenções técnicas periódicas.</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon-wrap"><BarChart3 size={28} /></div>
              <div className="benefit-badge">Tempo Real</div>
              <h3>Gestão Eficiente e Integrada</h3>
              <p>Controle de presença em tempo real. Acompanhe escalas, atrasos e equipes externas diretamente no dashboard.</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon-wrap"><Sparkles size={28} /></div>
              <div className="benefit-badge">Agilidade</div>
              <h3>Mais Produtividade para o RH</h3>
              <p>RH automatizado. Fechamento e exportação do espelho de ponto em cliques, poupando dias de trabalho manual.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== RECURSOS ===================== */}
      <section className="section section-tinted" id="recursos">
        <div className="section-inner">
          <div className="section-tag">Funcionalidades</div>
          <h2 className="section-title">
            Recursos da <span>Plataforma</span>
          </h2>
          <p className="section-desc">Explore todas as funcionalidades disponíveis no plano completo.</p>

          <div className="resources-controls">
            <div className="search-wrapper">
              <Search size={16} className="search-icon" />
              <input
                type="text"
                placeholder="Buscar recurso..."
                className="search-input"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="filter-tabs">
              {(['all', 'mobility', 'management', 'security'] as const).map((tab) => (
                <button
                  key={tab}
                  className={`filter-tab ${activeTab === tab ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {{ all: 'Todos', mobility: 'Mobilidade', management: 'Gestão', security: 'Segurança' }[tab]}
                </button>
              ))}
            </div>
          </div>

          <div className="resources-grid">
            {filteredResources.map((res, index) => (
              <div key={index} className="resource-item">
                <CheckCircle size={16} className="resource-check-icon" />
                <span>{res.name}</span>
              </div>
            ))}
            {filteredResources.length === 0 && (
              <div className="resources-empty">Nenhum recurso encontrado.</div>
            )}
          </div>
        </div>
      </section>

      {/* ===================== COMPARATIVO ===================== */}
      <section className="section section-white" id="comparativo">
        <div className="section-inner">
          <div className="section-tag">Comparação de Sistemas</div>
          <h2 className="section-title">
            Tradicional vs <span>Solução PONTEK</span>
          </h2>
          <div className="compare-grid">
            <div className="compare-col compare-col--old">
              <div className="compare-header">
                <X size={18} /> Controle Tradicional
              </div>
              <ul>
                <li><X size={15} className="icon-x" /> Planilhas e processos manuais em papel</li>
                <li><X size={15} className="icon-x" /> Relógios de ponto físicos caros e obsoletos</li>
                <li><X size={15} className="icon-x" /> Erros de digitação e retrabalho do RH</li>
                <li><X size={15} className="icon-x" /> Risco de fraudes e marcações indevidas</li>
                <li><X size={15} className="icon-x" /> Processo de fechamento de folha demorado</li>
              </ul>
            </div>
            <div className="compare-col compare-col--new">
              <div className="compare-header">
                <Check size={18} /> Tecnologia PONTEK
              </div>
              <ul>
                <li><Check size={15} className="icon-check" /> Aplicativo móvel e painel web integrados</li>
                <li><Check size={15} className="icon-check" /> Biometria facial e geolocalização inteligentes</li>
                <li><Check size={15} className="icon-check" /> Banco de Horas totalmente automatizado</li>
                <li><Check size={15} className="icon-check" /> Auditoria completa e conformidade legal total</li>
                <li><Check size={15} className="icon-check" /> Automação completa dos processos do RH</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== PREÇOS ===================== */}
      <section className="section section-tinted" id="precos">
        <div className="section-inner">
          <div className="section-tag">Preços</div>
          <h2 className="section-title">
            Flexibilidade <span>que Cabe no seu Bolso</span>
          </h2>
          <p className="section-desc">
            Preço fixo por colaborador cadastrado. Sem surpresas, sem taxas escondidas.
          </p>

          {/* Calculator */}
          <div className="calculator-block">
            <div className="calculator-label">
              <Calculator size={18} /> Simule a sua equipe:
            </div>
            <div className="calculator-slider-row">
              <input
                type="range"
                min="1"
                max="200"
                className="calc-slider"
                value={employees}
                onChange={(e) => setEmployees(parseInt(e.target.value))}
              />
              <div className="employee-badge">
                {employees} {employees === 1 ? 'colaborador' : 'colaboradores'}
              </div>
            </div>
            <p className="calculator-hint">
              Ajuste o controle para simular e calcular o valor mensal exato.
            </p>
            <div className="calculator-result">
              Custo estimado:{' '}
              <strong>
                R$ {totalPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })} /mês
              </strong>
            </div>
          </div>

          {/* Pricing cards */}
          <div className="pricing-grid">
            <div className="pricing-card">
              <h3 className="plan-name">SUA SIMULAÇÃO</h3>
              <div className="plan-sub">Faturamento Estimado</div>
              <div className="plan-price">
                R$ {totalPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </div>
              <div className="plan-price-note">
                para {employees} {employees === 1 ? 'colaborador cadastrado' : 'colaboradores cadastrados'}
              </div>
              <ul className="plan-features">
                <li><Check size={13} /> Cobrança baseada no uso</li>
                <li><Check size={13} /> Sem taxas de implantação</li>
                <li><Check size={13} /> Transparência e previsibilidade</li>
                <li><Check size={13} /> Cancelamento simplificado</li>
              </ul>
            </div>

            <div className="pricing-card pricing-card--featured">
              <div className="plan-badge">MAIS POPULAR</div>
              <h3 className="plan-name">PLANO COMPLETO</h3>
              <div className="plan-sub">Preço por colaborador/mês</div>
              <div className="plan-price">R$ 20,00</div>
              <div className="plan-price-note">fixo por colaborador cadastrado • Tudo incluso</div>
              <ul className="plan-features">
                <li><Check size={13} /> Acesso completo a todos os recursos</li>
                <li><Check size={13} /> Aplicativo Android &amp; iPhone</li>
                <li><Check size={13} /> Painel Web Administrativo</li>
                <li><Check size={13} /> Biometria Facial &amp; Geolocalização</li>
                <li><Check size={13} /> Banco de Horas Automático</li>
                <li><Check size={13} /> Suporte Técnico via WhatsApp</li>
              </ul>
              <a
                href="https://wa.me/5515996988518"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-plan-cta"
              >
                <WhatsAppIcon size={16} /> Contratar Agora
              </a>
            </div>

            <div className="pricing-card">
              <h3 className="plan-name">EQUIPES 50+</h3>
              <div className="plan-sub">Médias e Grandes Operações</div>
              <div className="plan-price" style={{ fontSize: '1.6rem' }}>Sob Medida</div>
              <div className="plan-price-note">Condições especiais e integrações dedicadas</div>
              <ul className="plan-features">
                <li><Check size={13} /> Faturamento diferenciado</li>
                <li><Check size={13} /> Suporte prioritário com SLA</li>
                <li><Check size={13} /> Integração via API com outros sistemas</li>
                <li><Check size={13} /> Gerente de conta exclusivo</li>
                <li><Check size={13} /> Onboarding dedicado para o RH</li>
              </ul>
              <a
                href="https://wa.me/5515996988518"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-plan-outline"
              >
                Consultar Condições
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== VANTAGENS ===================== */}
      <section className="section section-dark" id="vantagens">
        <div className="section-inner">
          <div className="section-tag section-tag--light">Por que nós?</div>
          <h2 className="section-title section-title--light">
            Vantagens <span>Competitivas</span>
          </h2>
          <div className="advantages-grid">
            <div className="advantage-item">
              <div className="advantage-icon"><CheckCircle size={20} /></div>
              <div>
                <h4>Implantação Rápida e Simplificada</h4>
                <p>Comece a usar em minutos. Sem instalações complexas ou necessidade de TI.</p>
              </div>
            </div>
            <div className="advantage-item">
              <div className="advantage-icon"><CheckCircle size={20} /></div>
              <div>
                <h4>Sem Investimento em Hardware</h4>
                <p>Utilize os smartphones dos colaboradores. Zero custo com relógios físicos.</p>
              </div>
            </div>
            <div className="advantage-item">
              <div className="advantage-icon"><CheckCircle size={20} /></div>
              <div>
                <h4>100% em Nuvem</h4>
                <p>Alta disponibilidade, backup automático diário e total escalabilidade.</p>
              </div>
            </div>
            <div className="advantage-item">
              <div className="advantage-icon"><CheckCircle size={20} /></div>
              <div>
                <h4>Atualizações Gratuitas</h4>
                <p>Novas funcionalidades entregues automaticamente, sem custo adicional.</p>
              </div>
            </div>
            <div className="advantage-item">
              <div className="advantage-icon"><CheckCircle size={20} /></div>
              <div>
                <h4>Suporte Técnico via WhatsApp</h4>
                <p>Atendimento especializado direto no WhatsApp. Rápido, simples e eficiente.</p>
              </div>
            </div>
            <div className="advantage-item">
              <div className="advantage-icon"><CheckCircle size={20} /></div>
              <div>
                <h4>Conformidade com a LGPD</h4>
                <p>Dados protegidos e armazenados com segurança conforme a legislação vigente.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== TESTE GRATUITO / FORM ===================== */}
      <section className="section section-white" id="teste">
        <div className="section-inner">
          <div className="section-tag">Degustação</div>
          <h2 className="section-title">
            Experimente a <span>Plataforma</span>
          </h2>
          <div className="trial-layout">
            <div className="trial-info">
              <div className="trial-big-badge">21 DIAS DE TESTE GRÁTIS</div>
              <h3 className="trial-headline">Simplifique o seu Controle de Ponto Hoje</h3>
              <ul className="trial-list">
                <li><CheckCircle size={18} /> Sem necessidade de cadastrar cartão de crédito</li>
                <li><CheckCircle size={18} /> Sem qualquer fidelidade ou carência obrigatória</li>
                <li><CheckCircle size={18} /> Sem taxa de implantação ou ativação de conta</li>
              </ul>
              <p className="trial-desc">
                Descubra na prática como a PONTEK simplifica as marcações dos funcionários e
                economiza valiosas horas de trabalho administrativo do seu time de Recursos
                Humanos.
              </p>
              <a
                href="https://wa.me/5515996988518"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary btn-whatsapp"
              >
                <WhatsAppIcon size={18} /> Iniciar Teste Gratuito
              </a>
            </div>

            <div className="trial-form-card">
              {formSubmitted ? (
                <div className="form-success">
                  <div className="success-icon"><CheckCircle size={40} /></div>
                  <h4>Demonstração Solicitada!</h4>
                  <p>
                    Olá <strong>{formData.nome}</strong>, recebemos o cadastro da empresa{' '}
                    <strong>{formData.empresa}</strong>. Nosso especialista entrará em contato em
                    breve.
                  </p>
                  <button className="btn-reset" onClick={handleResetForm}>
                    Solicitar novo contato
                  </button>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleFormSubmit}>
                  <h3 className="form-title">Solicitar Demonstração</h3>
                  <div className="form-field">
                    <label htmlFor="nome">Nome Completo *</label>
                    <input
                      type="text"
                      id="nome"
                      placeholder="Ex: Carlos Silva"
                      required
                      value={formData.nome}
                      onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                    />
                  </div>
                  <div className="form-row">
                    <div className="form-field">
                      <label htmlFor="empresa">Nome da Empresa *</label>
                      <input
                        type="text"
                        id="empresa"
                        placeholder="Ex: Minha Empresa Ltda"
                        required
                        value={formData.empresa}
                        onChange={(e) => setFormData({ ...formData, empresa: e.target.value })}
                      />
                    </div>
                    <div className="form-field">
                      <label htmlFor="colaboradores">Nº de Colaboradores</label>
                      <select
                        id="colaboradores"
                        value={formData.colaboradores}
                        onChange={(e) => setFormData({ ...formData, colaboradores: e.target.value })}
                      >
                        <option value="1-10">1 a 10 funcionários</option>
                        <option value="11-20">11 a 20 funcionários</option>
                        <option value="21-50">21 a 50 funcionários</option>
                        <option value="50+">Mais de 50 funcionários</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-field">
                      <label htmlFor="whatsapp">WhatsApp / Telefone</label>
                      <input
                        type="tel"
                        id="whatsapp"
                        placeholder="(15) 99698-8518"
                        value={formData.whatsapp}
                        onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                      />
                    </div>
                    <div className="form-field">
                      <label htmlFor="email">E-mail Corporativo *</label>
                      <input
                        type="email"
                        id="email"
                        placeholder="carlos@empresa.com"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                  </div>
                  <button type="submit" className="btn-submit">
                    SOLICITAR DEMONSTRAÇÃO GRATUITA
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ===================== CONTATO ===================== */}
      <section className="section section-tinted" id="contato">
        <div className="section-inner">
          <div className="section-tag">Entre em Contato</div>
          <h2 className="section-title">
            Modernize o seu <span>Controle de Jornada</span>
          </h2>
          <p className="section-desc">
            A PONTEK oferece tecnologia integrada, total conformidade legal e a praticidade
            necessária para empresas que buscam modernizar sua gestão de jornada com segurança e
            eficiência operacional.
          </p>

          <div className="contact-grid">
            <a href="tel:+5515996988518" className="contact-card">
              <div className="contact-icon"><Phone size={22} /></div>
              <div>
                <div className="contact-label">Telefone</div>
                <div className="contact-value">(15) 99698-8518</div>
              </div>
            </a>

            <a
              href="https://wa.me/5515996988518"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card contact-card--whatsapp"
            >
              <div className="contact-icon contact-icon--green"><WhatsAppIcon size={22} /></div>
              <div>
                <div className="contact-label">WhatsApp Comercial</div>
                <div className="contact-value">(15) 99698-8518</div>
              </div>
            </a>

            <a href="mailto:contato@pontek.com.br" className="contact-card">
              <div className="contact-icon"><Mail size={22} /></div>
              <div>
                <div className="contact-label">E-mail Comercial</div>
                <div className="contact-value">contato@pontek.com.br</div>
              </div>
            </a>

            <a
              href="https://www.pontek.com.br"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card"
            >
              <div className="contact-icon"><Globe size={22} /></div>
              <div>
                <div className="contact-label">Nosso Website</div>
                <div className="contact-value">www.pontek.com.br</div>
              </div>
            </a>

            <a
              href="https://instagram.com/pontek.tecnologia"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card"
            >
              <div className="contact-icon"><InstagramIcon size={22} /></div>
              <div>
                <div className="contact-label">Instagram Oficial</div>
                <div className="contact-value">@pontek.tecnologia</div>
              </div>
            </a>

            <a
              href="https://linkedin.com/company/pontek"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card"
            >
              <div className="contact-icon"><LinkedinIcon size={22} /></div>
              <div>
                <div className="contact-label">LinkedIn Corporativo</div>
                <div className="contact-value">company/pontek</div>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* ===================== FOOTER ===================== */}
      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-logo">
            <div className="logo-icon">P</div>
            <span className="logo-text">PONTEK<span className="logo-dot">.</span></span>
          </div>
          <p className="footer-tagline">Sistema Inteligente de Controle de Jornada</p>
          <p className="footer-copy">
            © {new Date().getFullYear()} PONTEK. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
