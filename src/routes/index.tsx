import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowDown, ArrowRight, Bookmark, Clock3, Search, Sparkles } from "lucide-react";
import { articles } from "@/data/articles";
import { categories } from "@/data/categories";
import { images } from "@/data/images";
import type { CategorySlug } from "@/data/types";

// Artigos sem foto própria usam uma imagem editorial contextual, sempre identificada
// como ilustração para não sugerir que a foto documenta o estudo citado.
const illustrativeImages: Record<string, keyof typeof images> = {
  "implante-prima-restaura-leitura-degeneracao-macular": "ucla",
  "delphi-2m-ia-preve-risco-de-mil-doencas": "embl",
  "estetoscopio-com-ia-detecta-doencas-cardiacas": "mammo",
  "xenotransplante-pulmao-de-porco-receptor-morte-cerebral": "mgh",
  "robo-srt-h-cirurgia-autonoma-johns-hopkins": "davinci-console",
  "zimislecel-ilhotas-de-celulas-tronco-diabetes-tipo-1": "chop",
  "invikafusp-alfa-imunoterapia-tumores-resistentes-nih": "cleveland",
  "interface-ia-monitoramento-epilepsia-pacientes-nih": "mri",
  "unidades-moveis-integradas-prevencao-hiv-tratamento-nih": "ucla",
  "daraxonrasib-aprovado-cancer-pancreatico-metastatico-fda": "northwestern",
  "paxlovid-nao-melhora-sintomas-covid-longa-ensaio-recouver": "who",
};

const medicineTimeline = [
  {
    period: "c. 1600 a.C.",
    title: "Observar e registrar",
    text: "O Papiro Cirúrgico de Edwin Smith preserva 48 casos de ferimentos, com exame, diagnóstico, prognóstico e tratamento. É um registro antigo de raciocínio clínico, ainda misturado aos conhecimentos e crenças de sua época.",
    source: "The Metropolitan Museum of Art",
    url: "https://www.metmuseum.org/exhibitions/listings/2005/medicine-in-ancient-egypt",
  },
  {
    period: "séc. V–IV a.C.",
    title: "Escolas hipocráticas",
    text: "Textos médicos gregos passaram a descrever doenças por sinais, sintomas e ambiente. O Corpus Hipocrático é uma coleção escrita por diferentes autores ao longo do tempo; não é obra de uma única pessoa.",
    source: "National Library of Medicine",
    url: "https://www.ncbi.nlm.nih.gov/books/NBK458/",
  },
  {
    period: "séc. IX–XI",
    title: "Conhecimento circula e se amplia",
    text: "Estudiosos em centros de língua árabe traduziram e reuniram saberes de várias tradições. Al-Razi descreveu diferenças entre varíola e sarampo; Ibn Sina (Avicena) organizou conhecimentos e observações no Cânone da Medicina.",
    source: "National Library of Medicine",
    url: "https://www.nlm.nih.gov/hmd/medieval/introduction.html",
  },
  {
    period: "1543–1628",
    title: "Anatomia e circulação sob revisão",
    text: "Andreas Vesalius publicou estudos de anatomia humana baseados em dissecações. Mais tarde, William Harvey descreveu a circulação do sangue, desafiando explicações antigas com observação e investigação.",
    source: "National Library of Medicine",
    url: "https://www.ncbi.nlm.nih.gov/books/NBK458/",
  },
  {
    period: "1796–1867",
    title: "Vacinas e prevenção de infecções",
    text: "Edward Jenner documentou a proteção contra a varíola usando material relacionado à varíola bovina. No século XIX, Ignaz Semmelweis mostrou que a higiene das mãos reduzia infecções puerperais; Joseph Lister desenvolveu práticas de cirurgia antisséptica.",
    source: "History of Vaccines · OMS",
    url: "https://historyofvaccines.org/history/vaccine-timeline/overview/",
  },
  {
    period: "séc. XX–hoje",
    title: "Tratamentos testados em colaboração",
    text: "Antibióticos, anestesia, exames de imagem, transplantes, genômica e cirurgias menos invasivas ampliaram as possibilidades de cuidado. Ensaios clínicos e acompanhamento de segurança ajudam a distinguir promessas de benefícios demonstrados.",
    source: "Nobel Prize · National Human Genome Research Institute",
    url: "https://www.genome.gov/human-genome-project",
  },
];

const medicineMyths = [
  {
    myth: "A medicina começou com Hipócrates.",
    truth: "Muitas civilizações já tinham práticas médicas muito antes. O Egito antigo deixou registros clínicos; Hipócrates e outros autores gregos foram influentes, mas não fundaram sozinhos a medicina.",
    source: "Metropolitan Museum · National Library of Medicine",
    url: "https://www.metmuseum.org/exhibitions/listings/2005/medicine-in-ancient-egypt",
  },
  {
    myth: "Jenner inventou a vacinação do nada.",
    truth: "A variolação contra a varíola já era praticada antes dele. Jenner estudou e documentou uma forma de proteção usando varíola bovina, que ajudou a estabelecer a vacinação como método mais seguro.",
    source: "History of Vaccines",
    url: "https://historyofvaccines.org/history/vaccine-timeline/overview/",
  },
  {
    myth: "Semmelweis já conhecia os micróbios que causavam infecções.",
    truth: "Ele observou que lavar as mãos com solução clorada reduzia mortes após o parto, antes de a teoria microbiana estar estabelecida. A explicação que propôs era diferente da que a microbiologia confirmou depois.",
    source: "OMS · National Library of Medicine",
    url: "https://www.ncbi.nlm.nih.gov/books/NBK144018/",
  },
  {
    myth: "Alexander Fleming desenvolveu a penicilina sozinho.",
    truth: "Fleming observou o efeito antibacteriano do fungo; Howard Florey, Ernst Chain e suas equipes ajudaram a purificar, testar e transformar a penicilina em tratamento. Os três dividiram o Nobel de 1945.",
    source: "Nobel Prize",
    url: "https://www.nobelprize.org/prizes/medicine/1945/summary/",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500;1,600&display=swap" },
    ],
    meta: [
      { title: "Pulso — avanços da medicina, com contexto" },
      { name: "description", content: "Notícias e pesquisas médicas explicadas com clareza, fontes e estágio da evidência." },
    ],
  }),
  component: Index,
});

function Index() {
  const [activeCategory, setActiveCategory] = useState<CategorySlug | "todas">("todas");
  const [query, setQuery] = useState("");
  const [saved, setSaved] = useState<string[]>([]);
  const featured = articles.find((article) => article.editorPick) ?? articles[0]!;
  const filteredArticles = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("pt-BR");
    return articles
      .filter((article) => article.slug !== featured.slug)
      .filter((article) => activeCategory === "todas" || article.category === activeCategory)
      .filter((article) => !normalizedQuery || [article.title, article.summary, article.institution, article.topic]
        .some((value) => value.toLocaleLowerCase("pt-BR").includes(normalizedQuery)))
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [activeCategory, featured.slug, query]);

  const formatDate = (date: string) => new Intl.DateTimeFormat("pt-BR", {
    day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));

  return (
    <main className="news-page min-h-screen">
      <header className="news-header">
        <a className="news-brand" href="#inicio" aria-label="Pulso, início"><span className="brand-mark">p</span>pulso<span className="brand-period">.</span></a>
        <nav className="news-nav" aria-label="Navegação principal">
          <a className="nav-current" href="#noticias">Explorar</a>
          <a href="#categorias">Temas</a>
          <a href="#historia">História</a>
          <a href="/biblioteca">Biblioteca</a>
          <a href="#sobre">Sobre o Pulso</a>
        </nav>
        <a className="header-link" href="#noticias">Últimas notícias <ArrowRight size={15} /></a>
      </header>

      <section className="news-hero" id="inicio">
        <div className="hero-copy">
          <span className="eyebrow"><span className="live-dot" /> CIÊNCIA PARA A VIDA REAL</span>
          <h1>A medicina está<br />sempre <em>avançando.</em></h1>
          <p>Descubra o que há de novo na saúde — explicado com clareza, contexto e fontes confiáveis.</p>
          <a className="hero-cta" href="#noticias">Explorar novidades <ArrowDown size={16} /></a>
        </div>
        <div className="hero-aside" aria-hidden="true">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="hero-spark"><Sparkles size={22} /></div>
          <span className="orbit-label label-top">PESQUISA</span><span className="orbit-label label-bottom">POSSIBILIDADE</span>
          <span className="hero-index">01 — 05</span>
        </div>
      </section>

      <section className="featured-wrap" aria-label="Destaque editorial">
        <div className="section-kicker"><span>EM DESTAQUE</span><span className="kicker-line" /><span>01 / HISTÓRIA</span></div>
        <article className="featured-card">
          <a className="featured-image" href={featured.sources[0]?.url} target="_blank" rel="noreferrer" aria-label={`Abrir fonte: ${featured.title}`}>
            {featured.image && <img src={images[featured.image].url} alt={images[featured.image].alt} />}
            {featured.image && <span className="image-credit">FOTO: {images[featured.image].author} · {images[featured.image].license}</span>}
          </a>
          <div className="featured-content">
            <span className="article-category">{categories.find((category) => category.slug === featured.category)?.name}</span>
            <h2>{featured.title}</h2>
            <p>{featured.summary}</p>
            <div className="article-meta"><span>{featured.institution}</span><span className="meta-dot">·</span><span><Clock3 size={13} /> {formatDate(featured.date)}</span></div>
            <a className="text-link" href={featured.sources[0]?.url} target="_blank" rel="noreferrer">Leia a notícia <ArrowRight size={15} /></a>
          </div>
        </article>
      </section>

      <section className="discover-section" id="noticias">
        <div className="discover-heading"><div><span className="eyebrow">O QUE ESTÁ ACONTECENDO</span><h2>Novidades que <em>importam.</em></h2></div>
          <label className="search-box"><Search size={17} /><input aria-label="Buscar notícias" placeholder="Buscar notícia ou tema" value={query} onChange={(event) => setQuery(event.target.value)} />{query && <button type="button" onClick={() => setQuery("")} aria-label="Limpar busca">×</button>}</label>
        </div>
        <div className="category-tabs" id="categorias" aria-label="Filtrar por categoria">
          <button className={activeCategory === "todas" ? "category-tab selected" : "category-tab"} onClick={() => setActiveCategory("todas")}>Todas as notícias</button>
          {categories.map((category) => <button key={category.slug} className={activeCategory === category.slug ? "category-tab selected" : "category-tab"} onClick={() => setActiveCategory(category.slug)}>{category.short}</button>)}
        </div>
        {filteredArticles.length ? <div className="article-grid">
          {filteredArticles.map((article) => {
            const imageKey = article.image ?? illustrativeImages[article.slug];
            const isIllustrative = !article.image && Boolean(imageKey);
            const image = imageKey ? images[imageKey] : null;
            return <article className="article-card" key={article.slug}>
              <div className="card-image">{image ? <img src={image.url} alt={isIllustrative ? `Imagem ilustrativa: ${image.alt}` : image.alt} loading="lazy" /> : <div className="image-placeholder"><Sparkles /></div>}
                <button className={saved.includes(article.slug) ? "save-button saved" : "save-button"} aria-label={saved.includes(article.slug) ? "Remover dos salvos" : "Salvar notícia"} aria-pressed={saved.includes(article.slug)} onClick={() => setSaved((items) => items.includes(article.slug) ? items.filter((item) => item !== article.slug) : [...items, article.slug])}><Bookmark size={16} fill={saved.includes(article.slug) ? "currentColor" : "none"} /></button>
                {isIllustrative && <span className="illustrative-chip">IMAGEM ILUSTRATIVA</span>}
                {image && <a className="image-attribution" href={image.sourceUrl} target="_blank" rel="noreferrer" aria-label={`Crédito da imagem: ${image.author}, ${image.license}`}>{image.author} · {image.license}</a>}
                <span className="stage-chip">{article.stage === "humanos-inicial" ? "PRIMEIROS CASOS" : article.stage === "ensaio-clinico" ? "ENSAIO CLÍNICO" : article.stage === "aprovado" ? "APROVADO" : article.stage === "animais" ? "TESTES EM ANIMAIS" : "LABORATÓRIO"}</span>
              </div>
              <div className="card-content"><div className="card-topline"><span>{categories.find((category) => category.slug === article.category)?.short}</span><span>{formatDate(article.date)}</span></div>
                <h3>{article.title}</h3><p>{article.summary}</p>
                <a className="card-source" href={article.sources[0]?.url} target="_blank" rel="noreferrer">Ver fonte <ArrowRight size={14} /></a>
              </div>
            </article>;
          })}
        </div> : <div className="empty-state"><Search size={24} /><h3>Nenhuma notícia encontrada</h3><p>Tente outra busca ou escolha uma categoria diferente.</p><button onClick={() => { setQuery(""); setActiveCategory("todas"); }}>Limpar filtros</button></div>}
      </section>

      <section className="history-section" id="historia">
        <div className="history-inner">
          <div className="history-heading"><span className="eyebrow">UMA HISTÓRIA FEITA EM CONJUNTO</span><h2>Da antiguidade à medicina<br /><em>que continua evoluindo.</em></h2><p>Novas descobertas não surgem do nada: cada geração observa, testa e amplia o conhecimento construído por muitas culturas e equipes.</p></div>
          <div className="history-timeline" aria-label="Linha do tempo da medicina">
            {medicineTimeline.map((item, index) => <article className="history-card" key={item.period}>
              <div className="history-card-top"><span className="history-number">{String(index + 1).padStart(2, "0")}</span><span className="history-period">{item.period}</span></div>
              <h3>{item.title}</h3><p>{item.text}</p>
              <a href={item.url} target="_blank" rel="noreferrer">Fonte: {item.source} <ArrowRight size={12} /></a>
            </article>)}
          </div>
          <div className="myths-heading"><span className="eyebrow">HISTÓRIA SEM ATALHOS</span><h3>Mitos e verdades</h3><p>Algumas histórias famosas têm um fundo real, mas ficaram simplificadas com o tempo.</p></div>
          <div className="myths-grid">
            {medicineMyths.map((item) => <article className="myth-card" key={item.myth}>
              <span className="myth-label">MITO</span><h4>{item.myth}</h4>
              <span className="truth-label">O QUE SABEMOS</span><p>{item.truth}</p>
              <a href={item.url} target="_blank" rel="noreferrer">Fonte: {item.source} <ArrowRight size={12} /></a>
            </article>)}
          </div>
          <p className="history-note">A história da medicina não é uma marcha reta nem obra de poucos “gênios”: ela reúne conhecimentos de diferentes épocas, regiões, profissionais e pacientes — e também revisa erros à medida que surgem evidências melhores.</p>
        </div>
      </section>

      <section className="evidence-band" id="sobre"><span className="evidence-icon"><Sparkles size={18} /></span><p><strong>Informação médica merece contexto.</strong> Cada notícia mostra em que etapa a pesquisa está e de onde vêm os dados.</p><a href="#noticias">Saiba mais sobre as evidências <ArrowRight size={14} /></a></section>
      <footer className="news-footer"><a className="news-brand" href="#inicio"><span className="brand-mark">p</span>pulso<span className="brand-period">.</span></a><span>Ciência em movimento. Informação com contexto.</span><a href="#inicio">Voltar ao topo ↑</a></footer>
    </main>
  );
}
