import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, BookOpen, FlaskConical, Lightbulb, UserRound } from "lucide-react";

export const Route = createFileRoute("/biblioteca")({
  head: () => ({
    meta: [
      { title: "Biblioteca — Pulso" },
      {
        name: "description",
        content: "Um espaço para conhecer médicos, descobertas e invenções que marcaram a história da medicina.",
      },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500;1,600&display=swap",
      },
    ],
  }),
  component: LibraryPage,
});

const collections = [
  {
    number: "01",
    title: "Grandes médicos",
    description: "Pessoas que transformaram a prática e o pensamento médico ao longo dos séculos.",
    icon: UserRound,
    href: "#grandes-medicos",
    status: "6 PERFIS",
  },
  {
    number: "02",
    title: "Descobertas marcantes",
    description: "Ideias e evidências que mudaram a forma de compreender, prevenir e tratar doenças.",
    icon: FlaskConical,
    status: "CONTEÚDOS EM PREPARAÇÃO",
  },
  {
    number: "03",
    title: "Invenções da medicina",
    description: "Instrumentos e tecnologias que abriram novos caminhos para o cuidado em saúde.",
    icon: Lightbulb,
    status: "CONTEÚDOS EM PREPARAÇÃO",
  },
];

const commonsFileUrl = (filename: string) =>
  `https://commons.wikimedia.org/w/index.php?title=Special:Redirect/file/${encodeURIComponent(filename)}&width=900`;

const medicalPioneers = [
  {
    name: "Hipócrates",
    dates: "c. 460–370 a.C.",
    place: "Grécia antiga",
    initials: "H",
    imageUrl: commonsFileUrl("Hippocrates.png"),
    imageAlt: "Gravura de 1881 de um busto tradicionalmente identificado como Hipócrates; não é um retrato contemporâneo.",
    imageCredit: "Gravura de 1881 · domínio público",
    imageSource: "https://commons.wikimedia.org/wiki/File:Hippocrates.png",
    biography: "Médico associado à escola de Cós, conhecido por uma tradição que valorizava a observação do corpo e o registro dos sinais da doença.",
    contribution: "O conjunto de escritos conhecido como Corpus Hipocrático abordou diagnóstico, epidemias, cirurgia, nutrição e ética. Foi produzido por vários autores ao longo de séculos, não apenas por Hipócrates.",
    source: "National Library of Medicine — medicina grega",
    url: "https://www.nlm.nih.gov/hmd/topics/greek-medicine/index.html",
  },
  {
    name: "Galeno",
    dates: "129–c. 216 d.C.",
    place: "Império Romano",
    initials: "G",
    imageUrl: commonsFileUrl("Galenus.jpg"),
    imageAlt: "Gravura do século XVIII que representa Galeno; não é um retrato contemporâneo.",
    imageCredit: "Georg Paul Busch · domínio público",
    imageSource: "https://commons.wikimedia.org/wiki/File:Galenus.jpg",
    biography: "Médico nascido em Pérgamo, na Ásia Menor. Trabalhou como cirurgião de gladiadores antes de atuar em Roma e escrever extensa obra médica.",
    contribution: "Defendeu observação e experimentação, inclusive em estudos sobre rins e medula espinhal. Seus textos moldaram o ensino médico no Oriente Médio e na Europa por muitos séculos, embora algumas conclusões anatômicas estivessem erradas.",
    source: "National Library of Medicine — medicina grega",
    url: "https://www.nlm.nih.gov/hmd/topics/greek-medicine/index.html",
  },
  {
    name: "Avicena (Ibn Sina)",
    dates: "980–1037",
    place: "Mundo islâmico medieval",
    initials: "AS",
    imageUrl: commonsFileUrl("Portrait of Avicenna.jpg"),
    imageAlt: "Gravura de Avicena feita por André Thevet em 1584, séculos depois de sua vida.",
    imageCredit: "André Thevet · 1584 · domínio público",
    imageSource: "https://commons.wikimedia.org/wiki/File:Portrait_of_Avicenna.jpg",
    biography: "Médico, filósofo e estudioso persa, nascido perto de Bucara, na atual Ásia Central, em uma época de intenso intercâmbio intelectual.",
    contribution: "Seu Cânone da Medicina organizou conhecimentos médicos de várias tradições, incluindo a grega e a árabe, junto de observações próprias. Traduzido para o latim, tornou-se referência em escolas médicas europeias por séculos.",
    source: "National Library of Israel — medicina islâmica",
    url: "https://www.nli.org.il/en/discover/islam/science-in-islam/medicine",
  },
  {
    name: "Andreas Vesalius",
    dates: "1514–1564",
    place: "Europa renascentista",
    initials: "AV",
    imageUrl: commonsFileUrl("Andreas Vesalius.jpg"),
    imageAlt: "Gravura histórica de Andreas Vesalius, publicada após sua vida.",
    imageCredit: "Johann Theodor de Bry · CC0",
    imageSource: "https://commons.wikimedia.org/wiki/File:Andreas_Vesalius.jpg",
    biography: "Médico e anatomista nascido em Bruxelas. Foi professor em Pádua e estudou o corpo humano por meio de dissecações diretas.",
    contribution: "Em 1543 publicou De humani corporis fabrica, obra ilustrada de anatomia baseada em observações próprias. Ao comparar corpos dissecados com textos antigos, corrigiu erros que haviam sido repetidos por gerações.",
    source: "National Library of Medicine — biografia de Vesalius",
    url: "https://www.nlm.nih.gov/exhibition/historicalanatomies/vesalius_bio.html",
  },
  {
    name: "William Harvey",
    dates: "1578–1657",
    place: "Inglaterra, séc. XVII",
    initials: "WH",
    imageUrl: commonsFileUrl("Portrait of William Harvey (1578 - 1657), surgeon Wellcome V0002604ELa.jpg"),
    imageAlt: "Gravura de William Harvey publicada em 1739, atribuída a W. von Bemmel após Jacobus Houbraken.",
    imageCredit: "Wellcome Collection · W. von Bemmel · CC BY 4.0",
    imageSource: "https://commons.wikimedia.org/wiki/File:Portrait_of_William_Harvey_(1578_-_1657),_surgeon_Wellcome_V0002604ELa.jpg",
    biography: "Médico inglês formado em Cambridge e na Universidade de Pádua, onde estudou anatomia e fisiologia.",
    contribution: "Em 1628 publicou suas experiências e argumentos de que o coração impulsiona o sangue em um circuito pelo corpo. Seu trabalho ajudou a estabelecer a fisiologia circulatória experimental.",
    source: "National Library of Medicine — revisão histórica",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2776239/",
  },
  {
    name: "Edward Jenner",
    dates: "1749–1823",
    place: "Inglaterra, séc. XVIII–XIX",
    initials: "EJ",
    imageUrl: commonsFileUrl("Edward Jenner.jpg"),
    imageAlt: "Gravura de Edward Jenner feita por John Raphael Smith.",
    imageCredit: "John Raphael Smith · domínio público",
    imageSource: "https://commons.wikimedia.org/wiki/File:Edward_Jenner.jpg",
    biography: "Médico e cirurgião inglês que investigou relatos de que pessoas expostas à varíola bovina pareciam protegidas contra a varíola humana.",
    contribution: "Em 1796 testou e descreveu a inoculação com varíola bovina, contribuindo para estabelecer a vacinação contra a varíola. A prática veio após formas mais antigas de variolação e observações de outros pesquisadores.",
    source: "History of Vaccines — Edward Jenner",
    url: "https://historyofvaccines.org/history/edward-jenner-frs-frcpe/overview/",
  },
];

function LibraryPage() {
  return (
    <main className="news-page library-page min-h-screen">
      <header className="news-header">
        <a className="news-brand" href="/" aria-label="Pulso, início">
          <span className="brand-mark">p</span>pulso<span className="brand-period">.</span>
        </a>
        <nav className="news-nav" aria-label="Navegação principal">
          <a href="/#noticias">Explorar</a>
          <a href="/#categorias">Temas</a>
          <a href="/#historia">História</a>
          <a className="nav-current" href="/biblioteca" aria-current="page">Biblioteca</a>
          <a href="/#sobre">Sobre o Pulso</a>
        </nav>
        <a className="header-link" href="/#noticias">Últimas notícias <ArrowRight size={15} /></a>
      </header>

      <section className="library-hero">
        <a className="library-back" href="/"><ArrowLeft size={14} /> Voltar ao Pulso</a>
        <div className="library-hero-copy">
          <span className="eyebrow"><BookOpen size={13} /> CONHECIMENTO EM PERSPECTIVA</span>
          <h1>Biblioteca da<br /><em>medicina.</em></h1>
          <p>Um espaço para reunir histórias de grandes médicos, descobertas e invenções que marcaram a medicina — e ajudaram a transformar o cuidado ao longo do tempo.</p>
        </div>
        <div className="library-hero-mark" aria-hidden="true"><BookOpen size={42} strokeWidth={1.1} /><span>ARQUIVO<br />PULSO</span></div>
      </section>

      <section className="pioneers-section" id="grandes-medicos">
        <div className="pioneers-heading">
          <div><span className="eyebrow">PESSOAS QUE MUDARAM O CUIDADO</span><h2>Grandes Médicos da História</h2></div>
          <p>Uma pequena seleção de médicos e pesquisadores cujas ideias marcaram diferentes épocas. A medicina foi construída por muitas outras pessoas, culturas e equipes.</p>
        </div>
        <div className="pioneers-grid">
          {medicalPioneers.map((pioneer, index) => (
            <article className="pioneer-card" key={pioneer.name}>
              <a className="pioneer-image-slot" href={pioneer.imageSource} target="_blank" rel="noreferrer" aria-label={`Abrir fonte da imagem de ${pioneer.name}`}>
                <img src={pioneer.imageUrl} alt={pioneer.imageAlt} loading="lazy" />
                <span className="pioneer-image-label">{pioneer.imageCredit}</span>
                <span className="pioneer-index">{String(index + 1).padStart(2, "0")}</span>
              </a>
              <div className="pioneer-content">
                <div className="pioneer-meta"><span>{pioneer.dates}</span><span>{pioneer.place}</span></div>
                <h3>{pioneer.name}</h3>
                <p className="pioneer-bio">{pioneer.biography}</p>
                <div className="pioneer-contribution"><span>CONTRIBUIÇÃO</span><p>{pioneer.contribution}</p></div>
                <a className="pioneer-source" href={pioneer.url} target="_blank" rel="noreferrer">Fonte: {pioneer.source} <ArrowRight size={12} /></a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="library-collections">
        <div className="library-section-heading">
          <div><span className="eyebrow">EXPLORE AS COLEÇÕES</span><h2>Uma história em construção.</h2></div>
          <span className="collection-count">03 COLEÇÕES</span>
        </div>
        <div className="library-collection-grid">
          {collections.map(({ number, title, description, icon: Icon, href, status }) => (
            <article className="library-collection-card" key={number}>
              <div className="collection-card-top"><span>{number} / COLEÇÃO</span><Icon size={19} strokeWidth={1.5} /></div>
              <h3>{title}</h3>
              <p>{description}</p>
              {href ? <a className="collection-placeholder collection-available" href={href}><span className="placeholder-rule" /><span>{status}</span><ArrowRight size={12} /></a> : <div className="collection-placeholder"><span className="placeholder-rule" /><span>{status}</span></div>}
            </article>
          ))}
        </div>
        <div className="library-note"><span className="note-mark">i</span><p>Novos verbetes e histórias serão adicionados a estas coleções. Cada conteúdo trará contexto histórico e fontes para continuar a leitura.</p></div>
      </section>

      <footer className="news-footer">
        <a className="news-brand" href="/"><span className="brand-mark">p</span>pulso<span className="brand-period">.</span></a>
        <span>Ciência em movimento. Informação com contexto.</span>
        <a href="/#inicio">Voltar ao topo ↑</a>
      </footer>
    </main>
  );
}
