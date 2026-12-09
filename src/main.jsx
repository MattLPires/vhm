import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import './styles.css';

import carouselArchitecture from '../assets-carroussel/Espaço Tech VHM com Arquitetura em Destaque.png';
import carouselMonitoring from '../assets-carroussel/Central de Monitoramento em Neon.png';
import carouselBusinessIntel from '../assets-carroussel/Dashboard de Business Intelligence em Neon Teal.png';
import carouselOrcaFacil from '../assets-carroussel/Painel OrçaFácil em Workspace Moderno.png';
import carouselInfrastructure from '../assets-carroussel/Rack de Servidores com Iluminação Ciano.png';
import carouselStudio from '../assets-carroussel/Estúdio Tech VHM em Tons de Ciano.png';
import awsLogo from '../assets-tools/aws.webp';
import azureLogo from '../assets-tools/azure.png';
import ciscoLogo from '../assets-tools/cisco logo png.webp';
import datadogLogo from '../assets-tools/datadog.png';
import grafanaLogo from '../assets-tools/grafana.webp';
import kubernetesLogo from '../assets-tools/kubernetes.webp';
import splunkLogo from '../assets-tools/splunk.jpg';
import zabbixLogo from '../assets-tools/Zabbix_logo.png';

const slides = [
  { image: carouselStudio, title: 'Soluções digitais para impulsionar o seu negócio', alt: 'Materiais e soluções digitais da VHM Tech' },
  { image: carouselArchitecture, title: 'Arquitetura pensada para crescer', alt: 'Arquitetura de solução VHM Tech em um ambiente de trabalho' },
  { image: carouselMonitoring, title: 'Observabilidade para operações confiáveis', alt: 'Painel de monitoramento de infraestrutura e aplicações' },
  { image: carouselBusinessIntel, title: 'Dados que apoiam decisões melhores', alt: 'Dashboard de Business Intelligence da VHM Tech' },
  { image: carouselOrcaFacil, title: 'Sistemas sob medida para o seu negócio', alt: 'Painel de gestão OrçaFácil em um workspace' },
  { image: carouselInfrastructure, title: 'Infraestrutura estável e segura', alt: 'Rack de servidores e equipamentos de rede' },
];

const services = [
  {
    name: 'Desenvolvimento sob medida',
    summary: 'ERP, SaaS, aplicações web, APIs e aplicativos.',
    challenge: 'Processos manuais e ferramentas desconectadas aumentam retrabalho e dificultam a evolução do negócio.',
    stages: [
      { title: 'Descoberta e escopo', description: 'Mapeamos o fluxo de trabalho e definimos uma solução adequada à operação.', includes: ['Levantamento de requisitos e integrações', 'Desenho técnico e plano de entregas', 'Escopo e investimento acordados antes do início'] },
      { title: 'Construção e implantação', description: 'Desenvolvemos, validamos e publicamos com acompanhamento próximo.', includes: ['Aplicações, APIs, ERP ou SaaS sob medida', 'Testes e esteira de entrega contínua', 'Documentação e orientação para uso'] },
    ],
    ideal: 'Negócios que precisam automatizar processos ou lançar um produto digital com espaço para crescer.',
  },
  {
    name: 'Infraestrutura, Redes & Cloud',
    summary: 'Redes Cisco, servidores Linux, Kubernetes e AWS.',
    challenge: 'Uma infraestrutura sem inventário, documentação ou estratégia de recuperação torna mudanças e incidentes mais arriscados.',
    stages: [
      { title: 'Inventário e arquitetura', description: 'Entendemos como os componentes atuais se conectam e onde estão os riscos.', includes: ['Mapeamento de redes, servidores e dependências', 'Análise de capacidade, segurança e backups', 'Arquitetura compatível com a operação e o orçamento'] },
      { title: 'Configuração e evolução', description: 'Implementamos melhorias com mudanças planejadas e documentadas.', includes: ['Redes Cisco, Linux, Kubernetes e AWS', 'Hardening, SSL/TLS e rotinas de backup', 'Plano de implantação e documentação técnica'] },
    ],
    ideal: 'Operações que precisam modernizar, estabilizar ou preparar a infraestrutura para crescer.',
  },
  {
    name: 'Observabilidade e performance',
    summary: 'Monitoramento, métricas, logs e desempenho.',
    challenge: 'Quando o ambiente cresce, a visibilidade nem sempre acompanha. Servidores, aplicações e links podem estar respondendo sem que a equipe consiga correlacionar a causa de uma lentidão ou indisponibilidade.',
    risks: ['Detecção tardia: alertas genéricos avisam depois que o usuário já sente o problema.', 'Causa sem contexto: ferramentas isoladas mostram sinais, mas não o caminho entre eles.', 'Custo imprevisível: coleta sem critério gera ruído, consumo irregular e pouco retorno operacional.'],
    stages: [
      { title: 'Diagnóstico de monitoramento e observabilidade', description: 'Mapeamos o ambiente e as lacunas de visibilidade antes de recomendar ferramentas.', includes: ['Inventário de rede, servidores, aplicações e dependências', 'Mapeamento de fluxos de dados e pontos críticos', 'Avaliação do monitoramento atual e relatório priorizado'] },
      { title: 'Implementação e configuração', description: 'Configuramos uma stack adequada e deixamos a operação documentada.', includes: ['Instrumentação de métricas, logs e trilhas quando aplicável', 'Dashboards por serviço e alertas calibrados para a operação', 'Documentação de uso e repasse para a equipe'] },
    ],
    ideal: 'Times que querem reduzir o tempo de diagnóstico, entender causa e efeito e controlar o ruído de alertas.',
  },
  {
    name: 'Dados, BI & arquitetura',
    summary: 'Análise de dados, dashboards, Power BI e arquitetura.',
    challenge: 'Dados espalhados e sem contexto dificultam acompanhar resultados e tomar decisões com confiança.',
    stages: [
      { title: 'Análise e organização dos dados', description: 'Identificamos fontes, qualidade e indicadores que ajudam a responder às perguntas do negócio.', includes: ['Análise exploratória e organização de dados', 'Definição de métricas e indicadores-chave', 'Modelagem e integração de fontes de dados'] },
      { title: 'Dashboards e arquitetura', description: 'Transformamos os dados em visões claras e sustentáveis para o dia a dia.', includes: ['Criação de dashboards e relatórios em Power BI', 'Visualização de indicadores por área e objetivo', 'Otimização de consultas e documentação da solução'] },
    ],
    ideal: 'Equipes que precisam analisar resultados, consolidar fontes e acompanhar indicadores com dashboards úteis.',
  },
  {
    name: 'Design e comunicação digital',
    summary: 'Peças publicitárias, pôsteres, e-mail marketing e carrosséis.',
    challenge: 'Uma comunicação visual inconsistente pode dificultar que campanhas, produtos e serviços se destaquem nos canais digitais.',
    stages: [
      { title: 'Direção visual e campanha', description: 'Alinhamos objetivo, público e identidade antes de criar as peças.', includes: ['Conceito visual para campanhas e divulgações', 'Criação de anúncios e pôsteres digitais', 'Adaptação de formatos para diferentes canais'] },
      { title: 'Conteúdo para canais digitais', description: 'Preparamos peças organizadas para publicação e comunicação com o público.', includes: ['Carrosséis para redes sociais', 'Layouts visuais para e-mail marketing', 'Arquivos finais organizados por formato e canal'] },
    ],
    ideal: 'Marcas e profissionais que precisam comunicar campanhas e novidades com consistência visual.',
  },
  {
    name: 'Consultoria e suporte',
    summary: 'Análise técnica e suporte especializado.',
    challenge: 'Dúvidas técnicas sem uma visão externa independente podem alongar incidentes e deixar decisões importantes sem validação.',
    stages: [
      { title: 'Diagnóstico e orientação', description: 'Investigamos o cenário e apresentamos opções com riscos e prioridades claros.', includes: ['Revisão de arquitetura, código e segurança', 'Análise de incidentes e gargalos técnicos', 'Recomendações priorizadas por impacto'] },
      { title: 'Acompanhamento técnico', description: 'Apoiamos a equipe na execução das mudanças combinadas.', includes: ['Mentoria e suporte remoto', 'Automação de deploy e práticas CI/CD', 'Plano de ação documentado e próximos passos'] },
    ],
    ideal: 'Empresas e profissionais que precisam de uma segunda opinião ou apoio para uma entrega técnica.',
  },
];

const tools = [
  { name: 'Datadog', category: 'Observabilidade · APM', description: 'Tracing distribuído, métricas de infraestrutura e alertas em tempo real.', logo: datadogLogo },
  { name: 'Grafana', category: 'Observabilidade · Métricas', description: 'Dashboards operacionais, visualização de séries temporais e SLOs.', logo: grafanaLogo },
  { name: 'Splunk', category: 'Observabilidade · Logs', description: 'Indexação de logs, correlação de eventos e investigação de incidentes.', logo: splunkLogo },
  { name: 'Zabbix', category: 'Monitoramento de infraestrutura', description: 'Monitoramento de servidores, switches, links SNMP e disponibilidade.', logo: zabbixLogo },
  { name: 'AWS', category: 'Arquitetura cloud', description: 'EC2, ECS, S3, RDS, IAM, VPC e arquiteturas cloud resilientes.', logo: awsLogo },
  { name: 'Kubernetes', category: 'Orquestração · K8s', description: 'Orquestração de containers, auto-scaling, ingress e alta disponibilidade.', logo: kubernetesLogo },
  { name: 'Cisco', category: 'Redes · Segurança', description: 'Roteamento, switching, VLANs, firewalls e redes corporativas.', logo: ciscoLogo },
  { name: 'Azure Pipelines', category: 'CI/CD · Automação', description: 'Esteiras de build, testes e deploy contínuo.', logo: azureLogo },
];

const projects = [
  { category: 'Software', name: 'Simplatec', description: 'ERP modular e PDV com emissão fiscal (NFC-e via Sefaz), controle de estoque, fluxo de caixa e gestão multi-tenant.', area: 'Software e dados' },
  { category: 'Software', name: 'Tô na Escola', description: 'Plataforma SaaS de frequência escolar com reconhecimento facial (OpenCV) e painéis analíticos de BI.', area: 'Software e IA' },
  { category: 'Cloud', name: 'AnatomyIA', description: 'Processamento de documentos e exames, simulados e checkout integrado em infraestrutura AWS com CI/CD automatizado.', area: 'SaaS e cloud' },
  { category: 'Architecture', name: 'Sistemas financeiros e meios de pagamento', description: 'Arquiteturas de alta escala em Kubernetes e AWS, mensageria assíncrona, observabilidade e terminais POS Linux.', area: 'Arquitetura e observabilidade' },
];

const steps = [
  ['Diagnóstico', 'Reunião online ou visita técnica na Grande SP para mapear o cenário atual.'],
  ['Arquitetura e proposta', 'Escopo fechado, cronograma e orçamento transparente com Nota Fiscal.'],
  ['Execução', 'Desenvolvimento iterativo, automação CI/CD e comunicação direta.'],
  ['Implantação e suporte', 'Publicação em produção, monitoramento ativo e acompanhamento.'],
];

const reasons = [
  ['Escopo antes da ferramenta', 'A recomendação parte do diagnóstico da operação — não de uma plataforma escolhida de antemão.'],
  ['Investimento previsível', 'Etapas, entregas e valores são alinhados antes da execução, sem surpresas na fatura.'],
  ['Alertas que fazem sentido', 'Métricas e alertas priorizam impacto real para a operação, com menos ruído.'],
  ['Documentação e autonomia', 'As decisões e configurações ficam documentadas para sua equipe dar continuidade.'],
];

const faqs = [
  ['Precisamos fazer um diagnóstico antes da implementação?', 'Recomendamos começar pelo diagnóstico para que a implementação seja definida com base no ambiente real. Se o escopo já estiver claro, podemos avaliar o início direto pela execução.'],
  ['Vocês trabalham com a infraestrutura que já temos?', 'Sim. Na maioria dos casos, o trabalho começa avaliando a stack existente. Só sugerimos ferramentas novas quando elas resolvem melhor o problema mapeado.'],
  ['O diagnóstico interfere na operação em produção?', 'A etapa de diagnóstico é observacional: levantamos configurações, métricas e logs sem alterar o funcionamento do ambiente. Qualquer mudança é combinada antes.'],
  ['A implementação inclui treinamento da equipe interna?', 'Inclui documentação e repasse da solução. Treinamento contínuo pode ser contratado à parte, conforme a necessidade da equipe.'],
  ['Como funciona a contratação e o pagamento?', 'Após entender o cenário, alinhamos escopo, entregas, prazo e investimento. O trabalho pode ser por projeto ou sob demanda, com emissão de Nota Fiscal.'],
  ['O atendimento é feito fora de São Paulo?', 'Sim. O atendimento é remoto em todo o Brasil. Também podemos combinar visitas presenciais na Grande São Paulo.'],
];

const routes = [
  ['/', 'Início'],
  ['/frentes', 'Soluções'],
  ['/ferramentas', 'Ferramentas'],
  ['/cases', 'Cases'],
  ['/operacao', 'Processo'],
  ['/lideranca', 'Por que VHM?'],
  ['/duvidas', 'Dúvidas'],
  ['/contato', 'Contato'],
];

function Header() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('vhm-theme') || 'light';
    } catch {
      return 'light';
    }
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    document.documentElement.dataset.theme = theme === 'dark' ? 'dark' : 'light';
    try {
      localStorage.setItem('vhm-theme', theme);
    } catch {
      // Theme still works for the current page if storage is unavailable.
    }
  }, [theme]);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="brand" aria-label="VHM Tech, início"><span>VHM</span><small>TECH</small></Link>
        <button className="icon-button mobile-menu" type="button" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18" /></svg>
        </button>
        <nav className={`route-nav${menuOpen ? ' open' : ''}`} aria-label="Navegação principal">
          {routes.map(([path, label]) => (
            <NavLink key={path} to={path} end={path === '/'}>{label}</NavLink>
          ))}
        </nav>
        <div className="header-actions">
          <button className="icon-button theme-toggle" type="button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Alternar tema">
            {theme === 'dark' ? '☼' : '☾'}
          </button>
          <Link className="button header-cta" to="/contato">Iniciar contato</Link>
        </div>
      </div>
    </header>
  );
}

function Carousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = window.setInterval(() => setActive((current) => (current + 1) % slides.length), 5500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const select = (step) => setActive((active + step + slides.length) % slides.length);

  return (
    <section className="hero-carousel" aria-label="Apresentação dos serviços VHM Tech" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
    }}>
      {slides.map((slide, index) => (
        <img key={slide.image} className={`carousel-image${index === active ? ' active' : ''}`} src={slide.image} alt={slide.alt} aria-hidden={index !== active} />
      ))}
      <div className="carousel-shade" />
      <div className="carousel-copy">
        <p className="eyebrow">VHM TECH</p>
        <h1>{slides[active].title}</h1>
        <p>Engenharia de software, infraestrutura e dados para operações que não podem parar.</p>
        <Link to="/frentes" className="button">Conheça nossas soluções <span aria-hidden="true">→</span></Link>
      </div>
      <div className="carousel-controls">
        <div className="carousel-dots" aria-label="Selecionar apresentação">
          {slides.map((slide, index) => <button key={slide.image} type="button" aria-label={`Mostrar apresentação ${index + 1}`} aria-current={index === active} onClick={() => setActive(index)} />)}
        </div>
        <button type="button" className="carousel-arrow" aria-label="Imagem anterior" onClick={() => select(-1)}>‹</button>
        <button type="button" className="carousel-arrow" aria-label="Próxima imagem" onClick={() => select(1)}>›</button>
      </div>
    </section>
  );
}

function HomePage() {
  return (
    <>
      <Carousel />
      <section className="section home-intro">
        <div className="container">
          <div className="intro-copy">
            <p className="eyebrow">TECNOLOGIA COM PROPÓSITO</p>
            <h2>Engenharia confiável para o próximo passo do seu negócio.</h2>
            <p>A VHM Tech desenvolve sistemas, organiza infraestrutura, implementa observabilidade e transforma dados em análises e dashboards para empresas e profissionais. Também cria materiais visuais para campanhas e canais digitais, com soluções dimensionadas ao momento do negócio.</p>
            <Link to="/contato" className="text-link">Converse com um especialista <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>
      <section className="section section-tint">
        <div className="container">
          <div className="section-heading"><div><p className="eyebrow">O QUE FAZEMOS</p><h2>Frentes que trabalham juntas</h2></div><Link to="/frentes" className="text-link">Ver frentes de atuação <span aria-hidden="true">→</span></Link></div>
          <div className="service-preview">{services.map((service, index) => <article key={service.name}><span className="card-number">0{index + 1}</span><h3>{service.name}</h3><p>{service.summary}</p></article>)}</div>
          <div className="why-preview">
            <div><p className="eyebrow">POR QUE A VHM TECH?</p><h3>Decisões técnicas com clareza do início ao handover.</h3></div>
            <Link to="/lideranca" className="text-link">Conheça nosso jeito de trabalhar <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}

function PageIntro({ eyebrow, title, description }) {
  return <div className="page-intro"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1>{description && <p>{description}</p>}</div>;
}

function ServicesPage() {
  const [open, setOpen] = useState(0);
  return (
    <main className="page-main">
      <div className="container">
        <PageIntro eyebrow="SOLUÇÕES VHM TECH" title="O que a VHM Tech entrega" description="Soluções que se combinam para resolver desafios técnicos e de comunicação, de ponta a ponta." />
        <div className="service-list">{services.map((service, index) => (
          <article className={`service-item${open === index ? ' expanded' : ''}`} key={service.name}>
            <button type="button" aria-expanded={open === index} onClick={() => setOpen(open === index ? -1 : index)}>
              <span className="card-number">0{index + 1}</span><span className="service-title">{service.name}<small>{service.summary}</small></span><span className="plus" aria-hidden="true">{open === index ? '−' : '+'}</span>
            </button>
            {open === index && <div className="service-detail">
              <div className="service-challenge"><p className="eyebrow">O DESAFIO</p><p>{service.challenge}</p>{service.risks && <ul className="risk-list">{service.risks.map((risk) => <li key={risk}>{risk}</li>)}</ul>}</div>
              <div className="service-stages">{service.stages.map((stage, stageIndex) => <article className="service-stage" key={stage.title}>
                <span className="card-number">0{stageIndex + 1} · ETAPA</span><h3>{stage.title}</h3><p>{stage.description}</p>
                <h4>Escopo incluído</h4><ul>{stage.includes.map((item) => <li key={item}>{item}</li>)}</ul>
              </article>)}</div>
              <p className="service-ideal"><strong>Ideal para</strong>{service.ideal}</p>
            </div>}
          </article>
        ))}</div>
        <section className="audiences"><article><h2>Para empresas</h2><p>Automação de processos, implantação de ERP e PDV, organização de redes Cisco e servidores, pipelines de deploy e monitoramento contínuo.</p></article><article><h2>Para pessoas e autônomos</h2><p>Sites profissionais, aplicativos, sistemas sob medida para novos negócios, configuração de infraestrutura e mentoria técnica.</p></article></section>
      </div>
    </main>
  );
}

function ToolsPage() {
  return (
    <main className="page-main section-tint">
      <div className="container">
        <PageIntro eyebrow="STACK · INFRAESTRUTURA · OBSERVABILIDADE · CI/CD" title="Ferramentas e tecnologias" description="Plataformas padrão de mercado aplicadas em monitoramento, orquestração cloud, redes corporativas e entrega contínua." />
        <div className="tool-grid">{tools.map((tool) => <article className="tool-card" key={tool.name}><div className="tool-card-top"><div className="tool-logo"><img src={tool.logo} alt={`${tool.name} logo`} loading="lazy" /></div><span className="tool-category">{tool.category}</span></div><h2>{tool.name}</h2><p>{tool.description}</p></article>)}</div>
      </div>
    </main>
  );
}

function CasesPage() {
  const [filter, setFilter] = useState('Todos');
  const filters = ['Todos', 'Software', 'Cloud', 'Arquitetura'];
  const visible = projects.filter((project) => filter === 'Todos' || project.category === (filter === 'Arquitetura' ? 'Architecture' : filter));
  return (
    <main className="page-main section-tint">
      <div className="container">
        <PageIntro eyebrow="EXPERIÊNCIA EM PRODUÇÃO" title="Projetos entregues" description="Soluções desenvolvidas para problemas reais, com atenção à escala, confiabilidade e manutenção." />
        <div className="filter-list" role="group" aria-label="Filtrar projetos">{filters.map((item) => <button type="button" key={item} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}</div>
        <div className="project-list">{visible.map((project) => <article className="project-row" key={project.name}><span className="card-number">0{projects.indexOf(project) + 1}</span><div><h2>{project.name}</h2><p>{project.description}</p></div><span className="project-area">{project.area}</span></article>)}</div>
      </div>
    </main>
  );
}

function OperationPage() {
  return <main className="page-main"><div className="container"><PageIntro eyebrow="PROCESSO CLARO, ENTREGA CONFIÁVEL" title="Como o trabalho acontece" description="Da primeira conversa à operação, você fala diretamente com quem projeta e executa." /><ol className="steps">{steps.map(([title, description], index) => <li key={title}><span className="step-number">0{index + 1}</span><h2>{title}</h2><p>{description}</p></li>)}</ol></div></main>;
}

function WhyPage() {
  return <main className="page-main section-tint"><div className="container">
    <PageIntro eyebrow="CLAREZA TÉCNICA, SEM COMPLICAÇÃO" title="Por que a VHM Tech?" description="Experiência em ambientes críticos, comunicação direta e uma solução dimensionada para o que sua operação realmente precisa." />
    <div className="reason-grid">{reasons.map(([title, description], index) => <article key={title}><span className="card-number">0{index + 1}</span><h2>{title}</h2><p>{description}</p></article>)}</div>
    <div className="leadership"><div><p className="eyebrow">QUEM ESTÁ À FRENTE</p><h2>Matheus Pires</h2><p className="lead">Fundador e engenheiro de software</p></div><div className="leadership-copy"><h3>Lastro de Engenharia Crítica</h3><p>Antes de fundar a VHM Tech, Matheus Pires atuou por mais de 8 anos na linha de frente de sistemas financeiros e de meios de pagamento de alta criticidade — <strong>participando de entregas para grandes players do setor bancário e de adquirência</strong> (como <strong>BTG Pactual, Rede/Itaú, Mercado Pago, Getnet e Banco Safra</strong>) por meio de consultorias e fabricantes de terminais POS. Hoje, todo esse rigor técnico em arquitetura, segurança e observabilidade é aplicado diretamente nos projetos da VHM Tech.</p><p>Você fala direto com quem executa, sem intermediário comercial. A experiência em sistemas financeiros e terminais de pagamento abrange desde redes Cisco e servidores Linux até Kubernetes, AWS e pipelines automatizados.</p><p>Técnico em Redes de Computadores (ETEC), Tecnólogo em ADS (FATEC) e Pós-graduado em Engenharia de Software (PUC Minas).</p><p>Atuação em fintech, investment banking, varejo e SaaS. Projetos sob demanda, com escopo fechado ou consultoria; atendimento remoto em todo o Brasil e presencial na Grande São Paulo.</p></div></div>
  </div></main>;
}

function FaqPage() {
  const [open, setOpen] = useState(0);
  return <main className="page-main"><div className="container faq-layout">
    <PageIntro eyebrow="DÚVIDAS" title="Perguntas frequentes." description="Informações para você entender como começamos e o que esperar de cada etapa." />
    <div className="faq-list">{faqs.map(([question, answer], index) => <article className="faq-item" key={question}>
      <button type="button" aria-expanded={open === index} onClick={() => setOpen(open === index ? -1 : index)}><span>{question}</span><span aria-hidden="true">{open === index ? '−' : '+'}</span></button>
      {open === index && <p>{answer}</p>}
    </article>)}</div>
  </div></main>;
}

function ContactPage() {
  const [error, setError] = useState('');
  const handleSubmit = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get('name') || '').trim();
    const email = String(form.get('email') || '').trim();
    const description = String(form.get('description') || '').trim();
    if (!name || !email || !description) {
      setError('Preencha nome, e-mail corporativo e contexto da operação.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Confira o e-mail informado antes de enviar.');
      return;
    }
    setError('');
    const message = `Olá, Matheus! Vim pelo site da VHM Tech.\n\nNome: ${name}\nE-mail: ${email}\nEmpresa: ${String(form.get('company') || '').trim() || '—'}\nTelefone: ${String(form.get('phone') || '').trim() || '—'}\nAssunto: ${form.get('interest')}\nPorte da operação: ${form.get('size')}\n\nContexto da operação: ${description}`;
    window.open(`https://wa.me/5511930342036?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };
  return (
    <main className="page-main contact-page"><div className="container contact-layout">
      <div className="contact-form-column">
        <PageIntro eyebrow="FORMULÁRIO" title="Descreva seu cenário e receba uma avaliação inicial." description="Compartilhe o contexto da operação para entendermos por onde começar." />
        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <label>Nome<input name="name" autoComplete="name" placeholder="Como devemos chamar você" /></label>
          <label>E-mail corporativo<input name="email" type="email" autoComplete="email" placeholder="nome@empresa.com.br" /></label>
          <label>Empresa<input name="company" autoComplete="organization" placeholder="Nome da organização" /></label>
          <label>Telefone<input name="phone" type="tel" autoComplete="tel" placeholder="Opcional" /></label>
          <label>Assunto<select name="interest">{services.map((service) => <option key={service.name}>{service.name}</option>)}</select></label>
          <label>Porte da operação<select name="size"><option>Até 20 servidores</option><option>21 a 100 servidores</option><option>Mais de 100 servidores</option><option>Não sei informar</option></select></label>
          <label className="form-context">Contexto da operação<textarea name="description" rows="4" placeholder="O que roda hoje, qual é o ponto crítico e onde falta visibilidade?" /></label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="form-submit"><button type="submit" className="button">Enviar solicitação</button><span>Os dados são usados apenas para retornar sobre esta solicitação.</span></div>
        </form>
      </div>
      <aside className="contact-sidebar">
        <div className="contact-panel">
          <p className="eyebrow">CANAIS DIRETOS</p>
          <dl>
            <div><dt>E-mail</dt><dd><a href="mailto:matheus.lpiress@gmail.com">matheus.lpiress@gmail.com</a></dd></div>
            <div><dt>WhatsApp</dt><dd><a href="https://wa.me/5511930342036" target="_blank" rel="noreferrer">+55 (11) 93034-2036</a></dd></div>
            <div><dt>Atendimento</dt><dd>Remoto em todo o Brasil · presencial na Grande São Paulo</dd></div>
            <div><dt>Próximo passo</dt><dd>Entendemos o contexto e retornamos com uma proposta de conversa e avaliação.</dd></div>
          </dl>
        </div>
        <div className="contact-note"><h2>Antes de escrever</h2><p>Conte qual é o ambiente atual, o impacto do problema e o resultado que espera. Não envie senhas, chaves ou outros dados de acesso pelo formulário.</p></div>
      </aside>
    </div></main>
  );
}

function Footer() {
  return <footer className="site-footer"><div className="container">
    <div className="footer-main">
      <div className="footer-about"><Link to="/" className="brand"><span>VHM</span><small>TECH</small></Link><p>Engenharia de software, infraestrutura, dados e comunicação visual para o seu negócio.</p><span className="footer-tagline">TECNOLOGIA CONSTRUÍDA PARA A SUA OPERAÇÃO</span></div>
      <div className="footer-column"><h2>Navegação</h2><Link to="/">Início</Link><Link to="/frentes">Soluções</Link><Link to="/cases">Projetos</Link><Link to="/operacao">Como funciona</Link><Link to="/lideranca">Por que VHM?</Link><Link to="/duvidas">Dúvidas</Link></div>
      <div className="footer-column footer-services"><h2>Soluções</h2>{services.map((service) => <Link key={service.name} to="/frentes"><strong>{service.name}</strong><small>{service.summary}</small></Link>)}</div>
      <div className="footer-column footer-contact"><h2>Contato</h2><a href="mailto:matheus.lpiress@gmail.com">matheus.lpiress@gmail.com</a><a href="https://wa.me/5511930342036" target="_blank" rel="noreferrer">+55 (11) 93034-2036</a><span>Cotia, Grande São Paulo</span><span>Remoto em todo o Brasil</span></div>
    </div>
    <div className="footer-bottom"><span>© 2026 VHM Tech. Todos os direitos reservados.</span><span className="footer-location">Brasil — atendimento remoto em todo o país</span></div>
  </div></footer>;
}

function WhatsAppButton() {
  const message = encodeURIComponent('Olá! Vim através do site da VHM TECH.');
  return <a className="whatsapp-float" href={`https://wa.me/5511930342036?text=${message}`} target="_blank" rel="noreferrer" aria-label="Fale com a VHM Tech pelo WhatsApp" title="Fale pelo WhatsApp" data-tooltip="Fale pelo WhatsApp">
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path className="whatsapp-bubble" d="M12 2.25a9.75 9.75 0 0 0-8.34 14.8l.25.4-.97 3.62 3.7-.97.38.22A9.75 9.75 0 1 0 12 2.25Z" />
      <g transform="translate(4 4) scale(.67)"><path className="whatsapp-phone" d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.56 3.58.56a1 1 0 0 1 1 1v3.49a1 1 0 0 1-1 1A17.5 17.5 0 0 1 2.5 4.5a1 1 0 0 1 1-1H7a1 1 0 0 1 1 1c0 1.25.19 2.46.56 3.58a1 1 0 0 1-.25 1.02l-2.19 2.19Z" /></g>
    </svg>
  </a>;
}

function App() {
  const location = useLocation();
  useEffect(() => {
    const pageTitle = routes.find(([path]) => path === location.pathname)?.[1] || 'Início';
    document.title = `${pageTitle} — VHM Tech`;
  }, [location.pathname]);

  return <><Header /><Routes><Route path="/" element={<HomePage />} /><Route path="/frentes" element={<ServicesPage />} /><Route path="/ferramentas" element={<ToolsPage />} /><Route path="/cases" element={<CasesPage />} /><Route path="/operacao" element={<OperationPage />} /><Route path="/lideranca" element={<WhyPage />} /><Route path="/duvidas" element={<FaqPage />} /><Route path="/contato" element={<ContactPage />} /><Route path="*" element={<HomePage />} /></Routes><Footer /><WhatsAppButton /></>;
}

const appRoot = globalThis.__vhmReactRoot || createRoot(document.getElementById('root'));
globalThis.__vhmReactRoot = appRoot;
appRoot.render(<StrictMode><HashRouter><App /></HashRouter></StrictMode>);
