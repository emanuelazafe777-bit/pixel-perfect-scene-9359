import type { Article } from "./types";

/*
 * Every item below summarises a real announcement or paper. Facts come only from the linked
 * sources; texts are original summaries in Portuguese. Never add an item without a source URL.
 */
export const articles: Article[] = [
  {
    slug: "transplante-pulmonar-duplo-robotico-pediatrico-nyu",
    title: "NYU Langone relata o primeiro transplante duplo de pulmão assistido por robô em paciente pediátrico",
    summary:
      "Adolescente de 17 anos, com os pulmões danificados após tratamento de leucemia, recebeu os dois órgãos em cirurgia assistida por robô em Nova York.",
    category: "cirurgias-e-procedimentos",
    topic: "Cirurgias robóticas",
    date: "2026-12-02",
    institution: "NYU Langone Health (Hassenfeld Children's Hospital)",
    country: "Estados Unidos",
    stage: "humanos-inicial",
    image: "nyu",
    editorPick: true,
    body: [
      "O NYU Langone Health informou que uma equipe multidisciplinar do Hassenfeld Children's Hospital realizou, em 9 de março, o que descreve como o primeiro transplante duplo de pulmão assistido por robô em um paciente pediátrico. O paciente, Jayden Amaya, tinha 17 anos na data da cirurgia.",
      "Segundo o hospital, Jayden foi diagnosticado com leucemia aos 12 anos, passou por quimioterapia e por um transplante de medula óssea e, depois, desenvolveu doença do enxerto contra o hospedeiro, complicação que causou dano progressivo e irreversível aos pulmões. Ele dependia de oxigênio suplementar para respirar.",
      "O procedimento dá continuidade ao trabalho da instituição em transplante pulmonar robótico, iniciado em adultos em 2024, e foi aplicado a um paciente pediátrico cuidadosamente selecionado. De acordo com o comunicado, o jovem, hoje com 18 anos, frequenta a faculdade e voltou a praticar atividades como basquete.",
    ],
    status:
      "Trata-se do relato de um único caso, divulgado pelo próprio hospital. A técnica não é rotina em transplantes pediátricos e ainda não há estudos comparativos publicados citados no comunicado.",
    sources: [
      {
        label: "World's First Robotic-Assisted Pediatric Double Lung Transplant Performed at NYU Langone Health",
        publisher: "NYU Langone News",
        url: "https://nyulangone.org/news/worlds-first-robotic-assisted-pediatric-double-lung-transplant-performed-nyu-langone-health-helps-long-island-teen-reclaim-his-independence",
      },
    ],
    surgery: {
      procedure: "Transplante duplo de pulmão assistido por robô em paciente pediátrico",
      hospital: "Hassenfeld Children's Hospital at NYU Langone, Nova York",
      technology: "Cirurgia robótica minimamente invasiva",
      goal: "Substituir os dois pulmões danificados por doença do enxerto contra o hospedeiro",
      results: "Segundo o hospital, o paciente deixou de depender de oxigênio suplementar e retomou os estudos e atividades físicas.",
      importance: "Estende a pacientes pediátricos selecionados uma abordagem robótica até então relatada em adultos.",
    },
  },
  {
    slug: "sobrevida-cancer-de-mama-leptomeningeo-northwestern",
    title: "Tratamento experimental prolonga a sobrevida em câncer de mama que atinge o líquido cefalorraquidiano",
    summary:
      "Ensaio de fase 2 com 30 mulheres combinou radioterapia e dois medicamentos aplicados diretamente no líquido que envolve o cérebro e a medula.",
    category: "pesquisas-e-descobertas",
    topic: "Ensaios clínicos",
    date: "2026-12-07",
    institution: "Northwestern University, Moffitt Cancer Center e University of Utah",
    country: "Estados Unidos",
    stage: "ensaio-clinico",
    image: "northwestern",
    body: [
      "Um ensaio clínico de fase 2 publicado na revista The Lancet Oncology testou uma nova abordagem para mulheres com câncer de mama HER2-positivo que se espalhou para o líquido cefalorraquidiano, condição conhecida como doença leptomeníngea.",
      "As 30 participantes receberam radioterapia combinada com injeções de dois medicamentos já existentes, trastuzumabe e pertuzumabe, aplicados diretamente no líquido cefalorraquidiano em vez da corrente sanguínea. A estratégia busca contornar as barreiras de proteção do cérebro, que dificultam a chegada de remédios às células tumorais.",
      "As participantes tiveram sobrevida mediana de cerca de três anos, contra uma mediana histórica de apenas quatro meses, segundo a Northwestern.",
    ],
    status:
      "Resultado de fase 2, com 30 pacientes e comparação com dados históricos, não com um grupo controle sorteado. Os autores descrevem o tratamento como experimental; estudos maiores são necessários para confirmar o benefício.",
    sources: [
      {
        label: "Metastatic Breast Cancer Patients Survive Years Longer After Experimental Treatment",
        publisher: "Northwestern University Feinberg School of Medicine",
        url: "https://news.feinberg.northwestern.edu/2026/12/07/metastatic-breast-cancer-patients-survive-years-longer-after-experimental-treatment/",
      },
    ],
  },
  {
    slug: "vacina-malaria-pfspz-larc2-fase-1",
    title: "Vacina experimental contra a malária protege 87% dos voluntários em estudo de fase 1",
    summary:
      "Em teste com exposição controlada ao parasita, 13 de 15 vacinados não se infectaram; todos os sete que receberam placebo adoeceram e foram tratados.",
    category: "pesquisas-e-descobertas",
    topic: "Pesquisas sobre doenças",
    date: "2026-11-19",
    institution: "UW Medicine, com Sanaria e NIAID/NIH",
    country: "Estados Unidos",
    stage: "ensaio-clinico",
    image: "malaria",
    body: [
      "A vacina PfSPZ-LARC2, feita com o parasita inteiro geneticamente atenuado, atingiu eficácia de 87% na prevenção da infecção em um ensaio de fase 1, informou a UW Medicine.",
      "Entre 22 participantes expostos a um desafio controlado com malária de 12 a 16 semanas após a última dose, todos os sete que receberam placebo se infectaram, contra apenas dois dos 15 vacinados. Todos os infectados foram tratados prontamente, e a vacina foi considerada segura e bem tolerada.",
      "O estudo foi patrocinado pelo Instituto Nacional de Alergia e Doenças Infecciosas (NIAID), dos Institutos Nacionais de Saúde dos EUA, e começou a recrutar voluntários em meados de 2025.",
    ],
    status:
      "Resultados preliminares de fase 1, com poucos participantes, apresentados em congresso (reunião anual da American Society of Tropical Medicine and Hygiene). A vacina ainda precisa de estudos maiores, inclusive em regiões onde a malária é endêmica.",
    sources: [
      {
        label: "Malaria vaccine shows 87% efficacy in clinical trial",
        publisher: "UW Medicine Newsroom",
        url: "https://newsroom.uw.edu/news-releases/malaria-vaccine-shows-87-efficacy-in-clinical-trial",
      },
    ],
  },
  {
    slug: "edicao-genetica-ctx310-triglicerides-cleveland-clinic",
    title: "Terapia de edição genética em dose única reduz triglicerídeos em estudo inicial",
    summary:
      "Dez adultos com hipertrigliceridemia grave receberam uma infusão de CTX310; em 30 dias, a queda média dos triglicerídeos foi de 63%.",
    category: "pesquisas-e-descobertas",
    topic: "Terapias genéticas",
    date: "2026-11-09",
    institution: "Cleveland Clinic",
    country: "Estados Unidos",
    stage: "ensaio-clinico",
    image: "cleveland",
    body: [
      "Um ensaio de fase 1b conduzido pela Cleveland Clinic testou a CTX310, terapia baseada em CRISPR-Cas9 que desliga o gene ANGPTL3, um regulador do metabolismo de gorduras associado a níveis elevados de triglicerídeos.",
      "Trinta dias após uma única infusão intravenosa, os dez participantes tiveram redução média de 63% nos triglicerídeos, com quedas de até 85%, e diminuição de mais de 65% nos níveis de ANGPTL3. Outros marcadores, como o colesterol não HDL e a apolipoproteína B, também caíram.",
      "A hipertrigliceridemia grave aumenta o risco de pancreatite e de doença cardiovascular. Os pesquisadores esperam que a abordagem ofereça benefício duradouro sem medicação contínua.",
    ],
    status:
      "Dados iniciais, de dez pessoas e 30 dias de acompanhamento, apresentados no congresso da American Heart Association. Segundo os próprios autores, ainda é preciso pesquisar quanto tempo o efeito dura e a segurança em longo prazo.",
    sources: [
      {
        label: "Gene Editing Therapy Trial Dramatically Lowers Dangerous Blood Fat Levels",
        publisher: "Cleveland Clinic Newsroom",
        url: "https://newsroom.clevelandclinic.org/2026/11/09/gene-editing-therapy-trial-dramatically-lowers-dangerous-blood-fat-levels",
      },
    ],
  },
  {
    slug: "transplante-renal-robotico-incisao-unica-bellvitge",
    title: "Hospital de Bellvitge faz o primeiro transplante renal robótico por incisão única da Europa",
    summary:
      "Rim de doador vivo foi implantado por uma única incisão de 7 centímetros com a plataforma Da Vinci SP; o paciente já recebeu alta.",
    category: "cirurgias-e-procedimentos",
    topic: "Cirurgias minimamente invasivas",
    date: "2026-10-20",
    institution: "Hospital Universitari de Bellvitge",
    country: "Espanha",
    stage: "humanos-inicial",
    image: "bellvitge",
    body: [
      "A equipe de Urologia do Hospital de Bellvitge realizou, em setembro, o primeiro transplante de rim de doador vivo da Europa com a plataforma robótica Da Vinci SP (single-port), informou a instituição. Até então, só havia precedentes desse procedimento nos Estados Unidos.",
      "A plataforma permite introduzir três instrumentos microarticulados e um endoscópio 3D por uma única incisão e um único braço robótico. No transplante, o rim foi implantado por uma incisão de 7 centímetros.",
      "O paciente já teve alta, e o hospital realizou outros dois transplantes de doador vivo com o mesmo robô nos dias seguintes. Segundo o chefe do serviço, Òscar Buisan, a técnica deixa uma única cicatriz, reduz a dor pós-operatória e acelera a recuperação funcional.",
    ],
    status:
      "Primeiros casos divulgados pelo hospital, que já havia superado 300 transplantes renais robóticos com a plataforma de múltiplas incisões. Não há, no comunicado, dados comparativos de longo prazo para a técnica de incisão única.",
    sources: [
      {
        label: "Bellvitge Hospital performs Europe's first single-incision robotic kidney transplant",
        publisher: "Hospital Universitari de Bellvitge",
        url: "https://bellvitgehospital.cat/en/news/news/bellvitge-hospital-performs-europes-first-single-incision-robotic-kidney-transplant",
      },
    ],
    surgery: {
      procedure: "Transplante renal de doador vivo por incisão única",
      hospital: "Hospital Universitari de Bellvitge",
      technology: "Plataforma robótica Da Vinci SP (single-port)",
      goal: "Implantar o rim com o menor acesso cirúrgico possível",
      results: "Paciente recebeu alta; outros dois transplantes foram feitos em seguida com a mesma técnica.",
      importance: "Primeiro caso europeu de uma técnica antes restrita aos Estados Unidos, segundo o hospital.",
    },
  },
  {
    slug: "transplante-robotico-figado-rim-washu",
    title: "Equipe em St. Louis relata o primeiro transplante robótico combinado de fígado e rim",
    summary:
      "Paciente com falência dos dois órgãos por cirrose recebeu fígado e rim em cirurgia robótica na WashU Medicine e no Barnes-Jewish Transplant Center.",
    category: "cirurgias-e-procedimentos",
    topic: "Transplantes",
    date: "2026-09-02",
    institution: "WashU Medicine e Barnes-Jewish Transplant Center",
    country: "Estados Unidos",
    stage: "humanos-inicial",
    image: "washu",
    body: [
      "Cirurgiões da WashU Medicine e do Barnes-Jewish Transplant Center realizaram o que descrevem como o primeiro transplante robótico combinado de fígado e rim já relatado no mundo. O paciente, Darrell Bosworth, do estado do Missouri, foi operado em maio após desenvolver falência dos dois órgãos em consequência de doença hepática avançada e cirrose.",
      "A cirurgia foi conduzida por Adeel Khan e Jessica Lindemann. Khan realizou em 2020 um dos primeiros transplantes renais robóticos dos Estados Unidos e, em 2023, o primeiro transplante robótico de fígado do país, ambos no Barnes-Jewish Hospital.",
      "Segundo Khan, pacientes que precisam de fígado e rim ao mesmo tempo estão entre os mais graves e frágeis, e a cirurgia aberta tradicional pode ser particularmente difícil para eles.",
    ],
    status:
      "Caso único. Os autores afirmam que a abordagem robótica 'pode ser viável' para pacientes cuidadosamente selecionados que precisam de múltiplos órgãos; não é um procedimento padrão.",
    sources: [
      {
        label: "WashU Medicine and Barnes-Jewish Transplant Center perform breakthrough robotic liver-kidney transplant",
        publisher: "WashU Medicine",
        url: "https://medicine.washu.edu/news/washu-medicine-and-barnes-jewish-transplant-center-perform-breakthrough-robotic-liver-kidney-transplant/",
      },
    ],
    surgery: {
      procedure: "Transplante combinado de fígado e rim por via robótica",
      hospital: "Barnes-Jewish Hospital, St. Louis",
      technology: "Cirurgia robótica minimamente invasiva",
      goal: "Tratar a falência simultânea de fígado e rim com menor agressão cirúrgica",
      results: "Transplante dos dois órgãos concluído em maio de 2026, segundo a instituição.",
      importance: "Indica que a via robótica pode ser estendida a transplantes de múltiplos órgãos em casos selecionados.",
    },
  },
  {
    slug: "lutecio-psma-cancer-de-prostata-psmaddition",
    title: "Terapia com radioligante usada mais cedo retarda o avanço do câncer de próstata metastático",
    summary:
      "Estudo de fase 3 publicado na The Lancet mostrou redução de 28% no risco de progressão ou morte; a FDA aprovou o uso precoce do medicamento.",
    category: "pesquisas-e-descobertas",
    topic: "Novos tratamentos",
    date: "2026-08-07",
    institution: "Weill Cornell Medicine, NewYork-Presbyterian e Memorial Sloan Kettering",
    country: "Estados Unidos",
    stage: "aprovado",
    image: "cornell",
    body: [
      "O ensaio clínico de fase 3 PSMAddition avaliou o acréscimo do lutécio-177 PSMA-617, uma terapia com radionuclídeo dirigida ao antígeno PSMA, ao tratamento de base do câncer de próstata metastático, formado por um inibidor da via do receptor de andrógeno e terapia de privação androgênica.",
      "Em pacientes com tumores PSMA-positivos, a combinação reduziu em 28% o risco de progressão da doença em exames de imagem ou de morte, quando administrada logo após o diagnóstico de câncer metastático. Segundo o autor principal, Scott Tagawa, cerca de nove em cada dez pacientes com câncer de próstata metastático têm tumores positivos para PSMA.",
      "Os resultados foram publicados em 6 de agosto na The Lancet. O estudo foi financiado pela Novartis.",
    ],
    status:
      "De acordo com a Weill Cornell, a agência reguladora dos EUA (FDA) aprovou no fim de julho de 2026 o uso precoce do medicamento em câncer de próstata metastático PSMA-positivo. A disponibilidade em outros países depende das agências locais.",
    sources: [
      {
        label: "Breakthrough may change treatment for metastatic prostate cancer",
        publisher: "Cornell Chronicle / Weill Cornell Medicine",
        url: "https://news.cornell.edu/stories/2026/08/breakthrough-may-change-treatment-metastatic-prostate-cancer",
      },
    ],
  },
  {
    slug: "transplante-figado-robotico-porta-unica-kfshrc",
    title: "Hospital saudita faz transplante de fígado por incisão robótica única em criança de seis anos",
    summary:
      "O pai doou parte do fígado ao filho, portador de uma síndrome hereditária rara; o hospital relata boa recuperação inicial e ausência de complicações.",
    category: "cirurgias-e-procedimentos",
    topic: "Novas técnicas cirúrgicas",
    date: "2026-07-20",
    institution: "King Faisal Specialist Hospital and Research Centre",
    country: "Arábia Saudita",
    stage: "humanos-inicial",
    image: "davinci-xi",
    body: [
      "O King Faisal Specialist Hospital and Research Centre (KFSHRC) anunciou ter realizado o primeiro transplante de fígado do mundo com um sistema robótico de porta única. O paciente é um menino de seis anos com síndrome de Wolcott-Rallison, doença hereditária rara que causa diabetes de início precoce e episódios recorrentes de insuficiência hepática aguda.",
      "O pai doou o lobo esquerdo do fígado. No sistema de porta única, os instrumentos e uma câmera 3D de alta definição entram por uma só incisão pequena, ao contrário da cirurgia robótica convencional, que exige vários pontos de acesso.",
      "Em janeiro de 2026, o mesmo hospital já havia divulgado um transplante de fígado totalmente robótico com dois lobos esquerdos de dois doadores vivos aparentados, dentro de um programa que superou 100 transplantes hepáticos robóticos.",
    ],
    status:
      "Caso único divulgado pelo hospital, com boa recuperação inicial e enxerto funcionando. A criança seguirá em acompanhamento pela doença genética de base e pelo diabetes associado.",
    sources: [
      {
        label: "Six-Year-Old Becomes First Patient to Receive a Liver Transplant Through a Single Robotic Incision",
        publisher: "KFSHRC",
        url: "https://www.kfshrc.edu.sa/en/news/2026/07/20/12/24/single-port-robotic-liver",
      },
      {
        label: "KFSHRC Achieves Global First with Fully Robotic Living-donor Liver Transplant",
        publisher: "KFSHRC",
        url: "https://www.kfshrc.edu.sa/en/news/2026/01/kfshrc-achieves-global-first-with-fully-robotic-living-donor-liver-transplant",
      },
    ],
    surgery: {
      procedure: "Transplante de fígado de doador vivo por porta robótica única",
      hospital: "King Faisal Specialist Hospital and Research Centre",
      technology: "Sistema robótico de porta única com câmera 3D",
      goal: "Tratar episódios recorrentes de insuficiência hepática aguda em criança",
      results: "Boa recuperação inicial, enxerto funcionando e nenhuma complicação observada, segundo o hospital.",
      importance: "Leva a cirurgia robótica de incisão única ao transplante pediátrico de órgãos.",
    },
  },
  {
    slug: "terapia-crispr-personalizada-bebe-kj-um-ano",
    title: "Um ano após terapia CRISPR feita sob medida, bebê KJ anda, fala e precisa de menos remédios",
    summary:
      "Criança com deficiência grave de CPS1 foi a primeira pessoa a receber uma terapia de edição genética criada só para ela. Médicos ressaltam: não é uma cura.",
    category: "pesquisas-e-descobertas",
    topic: "Terapias genéticas",
    date: "2026-02-24",
    institution: "Children's Hospital of Philadelphia e Penn Medicine",
    country: "Estados Unidos",
    stage: "humanos-inicial",
    image: "chop",
    editorPick: true,
    body: [
      "KJ nasceu com deficiência grave de carbamoil fosfato sintetase 1 (CPS1), uma doença metabólica rara, e passou os primeiros meses de vida no hospital, em dieta muito restritiva. Em fevereiro de 2025, com seis a sete meses de idade, recebeu a primeira dose de uma terapia de edição genética desenvolvida especificamente para a sua variante, por equipes do Children's Hospital of Philadelphia (CHOP) e da Penn Medicine.",
      "O tratamento usa um editor de bases levado ao fígado por nanopartículas lipídicas para corrigir a variante do gene CPS1. O caso foi descrito em maio de 2025 no New England Journal of Medicine.",
      "Um ano depois, o CHOP informou que KJ recebeu três infusões entre fevereiro e abril de 2025, tolerou bem o tratamento, sem efeitos colaterais graves, consegue ingerir mais proteína, precisa de menos medicação e teve melhor controle da amônia durante resfriados. Ele alcançou marcos como andar e falar.",
    ],
    status:
      "Caso de um único paciente. Segundo a médica Rebecca Ahrens-Nicklas, do CHOP, o tratamento 'não é uma cura', e KJ continuará sendo monitorado para acompanhar os resultados de longo prazo.",
    sources: [
      {
        label: "Patient-Specific In Vivo Gene Editing to Treat a Rare Genetic Disease",
        publisher: "New England Journal of Medicine",
        url: "https://www.nejm.org/doi/full/10.1056/NEJMoa2504747",
      },
      {
        label: "One-Year Anniversary of World's First Personalized CRISPR Gene Therapy",
        publisher: "Children's Hospital of Philadelphia",
        url: "https://www.chop.edu/news/one-year-anniversary-worlds-first-personalized-crispr-gene-therapy-child-rare-genetic-disease",
      },
      {
        label: "World's first patient treated with personalized CRISPR gene editing therapy",
        publisher: "Penn Medicine",
        url: "https://www.pennmedicine.org/news/worlds-first-patient-treated-with-personalized-crispr-therapy",
      },
    ],
  },
  {
    slug: "inteligencia-artificial-mamografia-estudo-masai",
    title: "Resultados finais do estudo MASAI: IA no rastreamento por mamografia não aumenta cânceres de intervalo",
    summary:
      "Ensaio sueco com cerca de 106 mil mulheres mostrou maior sensibilidade com apoio de inteligência artificial e 44% menos carga de leitura para radiologistas.",
    category: "tecnologia-hospitalar",
    topic: "Inteligência artificial na medicina",
    date: "2026-01-30",
    institution: "Universidade de Lund",
    country: "Suécia",
    stage: "ensaio-clinico",
    image: "mammo",
    editorPick: true,
    body: [
      "O estudo MASAI (Mammography Screening with Artificial Intelligence), da Universidade de Lund, sorteou 105.915 mulheres entre abril de 2021 e dezembro de 2022 para rastreamento com apoio de inteligência artificial ou para a leitura dupla tradicional por radiologistas. A IA foi usada para triar os exames para leitura simples ou dupla e como apoio à detecção.",
      "Os resultados finais, publicados na The Lancet, avaliaram os cânceres de intervalo, aqueles diagnosticados entre duas rodadas de rastreamento e que costumam ser mais agressivos. A taxa foi de 1,55 por mil participantes no grupo com IA, contra 1,76 por mil no grupo controle, resultado que atende ao critério de não inferioridade.",
      "A sensibilidade foi de 80,5% com IA e de 73,8% no grupo controle, com a mesma especificidade (98,5%). Relatórios anteriores do estudo já haviam mostrado 29% mais cânceres detectados e redução de 44% na carga de leitura dos radiologistas.",
    ],
    status:
      "Ensaio clínico randomizado concluído, feito em um programa de rastreamento na Suécia. A adoção em outros sistemas de saúde depende de avaliação local dos programas de rastreamento.",
    sources: [
      {
        label: "Interval cancer, sensitivity, and specificity comparing AI-supported mammography screening with standard double reading (MASAI)",
        publisher: "The Lancet",
        url: "https://www.thelancet.com/journals/lancet/article/PIIS0140-6736%2825%2902464-X/fulltext",
      },
      {
        label: "AI support in breast cancer screening: Fewer missed cancer cases",
        publisher: "Lund University, Faculty of Medicine",
        url: "https://www.medicine.lu.se/article/ai-support-breast-cancer-screening-fewer-missed-cancer-cases",
      },
    ],
  },
  {
    slug: "implante-prima-restaura-leitura-degeneracao-macular",
    title: "Implante sem fio na retina devolve a capacidade de leitura a pessoas com degeneração macular avançada",
    summary:
      "Em ensaio publicado no NEJM, 27 de 32 participantes voltaram a ler um ano após receber o chip PRIMA, usado com óculos de realidade aumentada.",
    category: "inovacoes-medicas",
    topic: "Dispositivos médicos inteligentes",
    date: "2025-10-20",
    institution: "Stanford Medicine, Universidade de Bonn, Moorfields Eye Hospital/UCL e Universidade de Pittsburgh",
    country: "Internacional (17 centros em 5 países europeus)",
    stage: "ensaio-clinico",
    image: null,
    editorPick: true,
    body: [
      "O dispositivo PRIMA combina um minúsculo chip sem fio implantado sob a retina com óculos equipados com uma câmera, que captura as imagens e as projeta para o implante. Ele foi testado em pessoas com atrofia geográfica causada por degeneração macular relacionada à idade, condição sem tratamento que afeta cerca de 5 milhões de pessoas no mundo.",
      "O ensaio clínico envolveu 38 pacientes em 17 hospitais de cinco países. Um ano após o implante, 27 dos 32 participantes avaliados (84%) haviam recuperado a capacidade de ler letras, números e palavras com o olho tratado. Em média, conseguiram ler cinco linhas a mais na tabela de visão, e, com recursos digitais como zoom e aumento de contraste, alguns atingiram acuidade equivalente a 20/42.",
      "Segundo Daniel Palanker, de Stanford, tentativas anteriores com próteses visuais ofereciam basicamente sensibilidade à luz, e não visão de formas.",
    ],
    status:
      "Resultado de ensaio clínico publicado no New England Journal of Medicine. As fontes consultadas não informam aprovação regulatória; a visão obtida é protética e depende do uso dos óculos.",
    sources: [
      {
        label: "Subretinal Photovoltaic Implant to Restore Vision in Geographic Atrophy Due to AMD",
        publisher: "New England Journal of Medicine",
        url: "https://www.nejm.org/doi/full/10.1056/NEJMoa2501396",
      },
      {
        label: "Eye prosthesis is the first to restore sight lost to macular degeneration",
        publisher: "Stanford Medicine",
        url: "https://med.stanford.edu/news/all-news/2025/10/eye-prosthesis.html",
      },
      {
        label: "Pioneering eye device restores reading vision to blind eyes",
        publisher: "UCL News",
        url: "https://www.ucl.ac.uk/news/2025/oct/pioneering-eye-device-restores-reading-vision-blind-eyes",
      },
    ],
  },
  {
    slug: "delphi-2m-ia-preve-risco-de-mil-doencas",
    title: "Modelo de IA Delphi-2M estima o risco de mais de mil doenças com anos de antecedência",
    summary:
      "Treinado com dados de 400 mil pessoas do UK Biobank e validado em 1,9 milhão de dinamarqueses, o modelo ainda não está pronto para uso clínico.",
    category: "tecnologia-hospitalar",
    topic: "Diagnósticos automatizados",
    date: "2025-09-17",
    institution: "EMBL (Laboratório Europeu de Biologia Molecular) e parceiros",
    country: "Europa (dados do Reino Unido e da Dinamarca)",
    stage: "laboratorio",
    image: "embl",
    body: [
      "Pesquisadores adaptaram a arquitetura GPT, a mesma usada em grandes modelos de linguagem, para modelar a progressão de doenças humanas. O modelo, chamado Delphi-2M, foi treinado com dados anonimizados de 400 mil participantes do UK Biobank e validado, sem ajustes, em dados de 1,9 milhão de pessoas do registro nacional de pacientes da Dinamarca.",
      "Segundo o artigo publicado na Nature, o Delphi-2M prevê as taxas de mais de mil doenças com base no histórico de cada indivíduo, com precisão comparável à de modelos existentes para doenças isoladas, e gera trajetórias sintéticas de saúde para até 20 anos.",
      "Para Ewan Birney, do EMBL, o modelo é uma prova de conceito de que a IA pode aprender muitos dos padrões de saúde de longo prazo.",
    ],
    status:
      "Pesquisa computacional. O próprio EMBL afirma que o modelo não está pronto para uso clínico direto; por ora, serve para estudar doenças e orientar estratégias de saúde.",
    sources: [
      {
        label: "Learning the natural history of human disease with generative transformers",
        publisher: "Nature",
        url: "https://www.nature.com/articles/s41586-025-09529-3",
      },
      {
        label: "AI model forecasts disease risk decades in advance",
        publisher: "EMBL",
        url: "https://www.embl.org/news/science-technology/ai-model-forecasts-disease-risk-decades-in-advance/",
      },
    ],
  },
  {
    slug: "estetoscopio-com-ia-detecta-doencas-cardiacas",
    title: "Estetoscópio com IA ajuda clínicos gerais a detectar três doenças cardíacas em 15 segundos",
    summary:
      "Em estudo com mais de 200 consultórios de Londres, pacientes examinados com o aparelho tiveram o dobro de diagnósticos de insuficiência cardíaca.",
    category: "tecnologia-hospitalar",
    topic: "Monitoramento inteligente de pacientes",
    date: "2025-09-02",
    institution: "Imperial College London e Imperial College Healthcare NHS Trust",
    country: "Reino Unido",
    stage: "ensaio-clinico",
    image: null,
    body: [
      "Um estudo financiado pelo NIHR e liderado por pesquisadores do Imperial College London avaliou um estetoscópio com inteligência artificial em mais de 200 consultórios de clínica geral no noroeste de Londres. O aparelho foi usado em pacientes com sintomas de insuficiência cardíaca, como falta de ar, fadiga ou inchaço nas pernas.",
      "Os pacientes examinados com o estetoscópio tiveram duas vezes mais chance de receber o diagnóstico de insuficiência cardíaca, cerca de 3,5 vezes mais chance de diagnóstico de fibrilação atrial e quase o dobro de chance de diagnóstico de doença das válvulas cardíacas.",
      "O exame leva 15 segundos: o dispositivo registra sinais do coração e a IA devolve rapidamente um resultado indicando a possível presença das três condições.",
    ],
    status:
      "Resultado de estudo conduzido na atenção primária do sistema público britânico (NHS). O resultado da IA indica suspeita e não substitui os exames de confirmação.",
    sources: [
      {
        label: "AI stethoscope can detect 3 heart conditions in 15 seconds",
        publisher: "NIHR (National Institute for Health and Care Research)",
        url: "https://www.nihr.ac.uk/news/ai-stethoscope-can-detect-3-heart-conditions-15-seconds",
      },
      {
        label: "TRICORDER: Triple Cardiovascular Disease Detection with Artificial Intelligence-enabled Stethoscope",
        publisher: "NHS Health Research Authority",
        url: "https://www.hra.nhs.uk/planning-and-improving-research/application-summaries/research-summaries/tricorder/",
      },
    ],
  },
  {
    slug: "xenotransplante-pulmao-de-porco-receptor-morte-cerebral",
    title: "Pesquisadores na China transplantam pulmão de porco geneticamente modificado em receptor com morte cerebral",
    summary:
      "O órgão permaneceu viável por 216 horas, sem rejeição hiperaguda, mas sofreu edema e sinais de rejeição mediada por anticorpos.",
    category: "medicina-do-futuro",
    topic: "Tecnologias experimentais",
    date: "2025-08-25",
    institution: "Equipe de pesquisa em Guangzhou",
    country: "China",
    stage: "humanos-inicial",
    image: null,
    body: [
      "Um artigo publicado na Nature Medicine descreve o primeiro xenotransplante de pulmão de porco para um ser humano. O pulmão esquerdo de um porco com seis modificações genéticas foi transplantado em um homem de 39 anos com morte cerebral após uma hemorragia no cérebro.",
      "O enxerto manteve viabilidade e função ao longo das 216 horas de monitoramento, sem sinais de rejeição hiperaguda nem de infecção. No entanto, 24 horas após o transplante surgiu edema grave, e a rejeição mediada por anticorpos pareceu contribuir para danos ao órgão no terceiro e no sexto dias, com recuperação parcial no nono.",
      "Um cirurgião do NYU Langone não envolvido no trabalho classificou o estudo como promissor, mas um 'sucesso com ressalvas': segundo ele, esses pulmões não seriam capazes de sustentar sozinhos um paciente.",
    ],
    status:
      "Experimento de pesquisa com um único receptor em morte cerebral, não um tratamento. Os autores apontam 'desafios substanciais' antes que o xenotransplante de pulmão possa ser feito com segurança em pacientes.",
    sources: [
      {
        label: "Pig-to-human lung xenotransplantation into a brain-dead recipient",
        publisher: "Nature Medicine",
        url: "https://www.nature.com/articles/s41591-025-03861-x",
      },
      {
        label: "Surgeons transplant pig lung into brain dead human recipient for first time",
        publisher: "The Guardian",
        url: "https://www.theguardian.com/science/2025/aug/25/surgeons-transplant-pig-lung-into-brain-dead-human-recipient-for-first-time",
      },
    ],
  },
  {
    slug: "oms-recomenda-lenacapavir-prevencao-hiv",
    title: "OMS recomenda o lenacapavir injetável, aplicado duas vezes ao ano, para prevenir o HIV",
    summary:
      "Nova diretriz inclui o medicamento de longa duração como opção adicional de profilaxia pré-exposição (PrEP).",
    category: "pesquisas-e-descobertas",
    topic: "Novos tratamentos",
    date: "2025-07-14",
    institution: "Organização Mundial da Saúde (OMS)",
    country: "Suíça (anúncio feito em Kigali, Ruanda)",
    stage: "aprovado",
    image: "who",
    body: [
      "A Organização Mundial da Saúde publicou diretrizes que recomendam o lenacapavir injetável, aplicado duas vezes por ano, como opção adicional de profilaxia pré-exposição (PrEP) ao HIV. O anúncio foi feito na 13ª Conferência da International AIDS Society (IAS 2025), em Kigali.",
      "Primeiro produto de PrEP injetável semestral, o lenacapavir é uma alternativa de longa duração aos comprimidos diários, especialmente para pessoas que enfrentam dificuldades de adesão, estigma ou acesso aos serviços de saúde. Nos estudos, o medicamento preveniu quase todas as infecções entre pessoas em risco, segundo o diretor-geral da OMS.",
      "A diretriz chega em um momento de estagnação: houve 1,3 milhão de novas infecções por HIV em 2024. A OMS também passou a recomendar testes rápidos para quem inicia ou continua a PrEP injetável.",
    ],
    status:
      "Recomendação oficial da OMS, publicada pouco depois da aprovação do medicamento pela agência reguladora dos EUA (FDA). O acesso em cada país depende de registro local, preço e oferta.",
    sources: [
      {
        label: "WHO recommends injectable lenacapavir for HIV prevention",
        publisher: "Organização Mundial da Saúde",
        url: "https://www.who.int/news/item/14-07-2025-who-recommends-injectable-lenacapavir-for-hiv-prevention",
      },
      {
        label: "Guidelines on lenacapavir for HIV prevention and testing strategies for long-acting injectable PrEP",
        publisher: "Organização Mundial da Saúde",
        url: "https://www.who.int/publications/i/item/9789240111608",
      },
    ],
  },
  {
    slug: "robo-srt-h-cirurgia-autonoma-johns-hopkins",
    title: "Robô treinado com vídeos de cirurgias executa etapa de remoção de vesícula sem ajuda humana",
    summary:
      "O sistema SRT-H, da Johns Hopkins, operou órgãos de porco fora do corpo do animal. Acertou todas as tentativas, mas foi mais lento que um cirurgião.",
    category: "cirurgias-e-procedimentos",
    topic: "Cirurgias experimentais",
    date: "2025-07-09",
    institution: "Johns Hopkins University",
    country: "Estados Unidos",
    stage: "laboratorio",
    image: null,
    body: [
      "Pesquisadores da Johns Hopkins University apresentaram na revista Science Robotics o SRT-H, um sistema robótico treinado com vídeos de cirurgias que realizou de forma autônoma uma longa etapa da remoção de vesícula biliar. Durante o procedimento, o robô respondeu a comandos de voz da equipe e aprendeu com eles.",
      "O sistema usa duas camadas: uma planeja as tarefas em linguagem natural e emite instruções ou correções; a outra gera os movimentos. Segundo a agência Reuters, o robô foi testado em oito conjuntos de vesículas e fígados de porco já retirados dos animais e atingiu 100% de acerto, embora tenha demorado mais que um cirurgião humano.",
      "Em 2022, um robô anterior do mesmo grupo, o STAR, havia feito a primeira cirurgia robótica autônoma em um animal vivo, mas dependia de tecidos marcados e de um plano cirúrgico rígido.",
    ],
    status:
      "Pesquisa laboratorial em órgãos de porco fora do corpo (ex vivo). O sistema não foi testado em pacientes e não está aprovado para uso clínico.",
    sources: [
      {
        label: "SRT-H: A hierarchical framework for autonomous surgery via language-conditioned imitation learning",
        publisher: "Science Robotics",
        url: "https://www.science.org/doi/10.1126/scirobotics.adt5254",
      },
      {
        label: "Robot Performs First Realistic Surgery Without Human Help",
        publisher: "Johns Hopkins Whiting School of Engineering",
        url: "https://engineering.jhu.edu/news/robot-performs-first-realistic-surgery-without-human-help/",
      },
      {
        label: "Experimental surgical robot performs gallbladder procedure autonomously",
        publisher: "Reuters",
        url: "https://www.reuters.com/business/healthcare-pharmaceuticals/experimental-surgical-robot-performs-gallbladder-procedure-autonomously-2025-07-09/",
      },
    ],
  },
  {
    slug: "zimislecel-ilhotas-de-celulas-tronco-diabetes-tipo-1",
    title: "Ilhotas produzidas a partir de células-tronco voltam a fabricar insulina em pessoas com diabetes tipo 1",
    summary:
      "Estudo de fase 1–2 com a terapia zimislecel foi publicado no NEJM. O tratamento exige medicamentos imunossupressores.",
    category: "inovacoes-medicas",
    topic: "Medicina regenerativa",
    date: "2025-06-20",
    institution: "Grupo de estudo FORWARD (patrocinado pela Vertex Pharmaceuticals)",
    country: "Internacional (estudo multicêntrico)",
    stage: "ensaio-clinico",
    image: null,
    body: [
      "O zimislecel é uma terapia com ilhotas pancreáticas derivadas de células-tronco de doador, administrada em infusão única na veia porta do fígado. Todos os participantes do estudo receberam também imunossupressão sem glicocorticoides.",
      "O estudo de fase 1–2, publicado no New England Journal of Medicine e apresentado no congresso da American Diabetes Association, incluiu pessoas com diabetes tipo 1 com episódios recorrentes de hipoglicemia grave. Segundo o portal Medscape, dez participantes permaneciam independentes de insulina mais de um ano após o tratamento.",
      "Para Michael Rickels, da Universidade da Pensilvânia e investigador do estudo, é importante dispor de uma fonte consistente e escalável de tecido produtor de insulina.",
    ],
    status:
      "Resultado de fase 1–2, com poucos participantes e patrocínio da indústria. A necessidade de imunossupressão contínua limita, por enquanto, o perfil de pacientes que podem se beneficiar.",
    sources: [
      {
        label: "Stem Cell–Derived, Fully Differentiated Islets for Type 1 Diabetes",
        publisher: "New England Journal of Medicine",
        url: "https://www.nejm.org/doi/full/10.1056/NEJMoa2506549",
      },
      {
        label: "Stem Cell-Derived Islets Still Producing Insulin at 1 Year",
        publisher: "Medscape",
        url: "https://www.medscape.com/viewarticle/stem-cell-derived-islets-still-producing-insulin-1-year-2025a1000glb",
      },
    ],
  },
  {
    slug: "primeiro-transplante-de-bexiga-em-humano-ucla-usc",
    title: "Cirurgiões de Los Angeles realizam o primeiro transplante de bexiga em um ser humano",
    summary:
      "Paciente que havia perdido a maior parte da bexiga e os dois rins recebeu um rim e uma bexiga em cirurgia de oito horas.",
    category: "cirurgias-e-procedimentos",
    topic: "Transplantes",
    date: "2025-05-18",
    institution: "UCLA Health e Keck Medicine of USC",
    country: "Estados Unidos",
    stage: "humanos-inicial",
    image: "ucla",
    editorPick: true,
    body: [
      "Cirurgiões da UCLA Health e da Keck Medicine of USC realizaram, em 4 de maio de 2025, o primeiro transplante de bexiga em um ser humano, no Ronald Reagan UCLA Medical Center. A equipe foi liderada por Nima Nassiri (UCLA) e Inderbir Gill (USC), que desenvolveram a técnica ao longo de mais de quatro anos.",
      "O paciente, Oscar Larrainzar, de 41 anos, havia perdido a maior parte da bexiga na retirada de um tumor e teve os dois rins removidos por câncer; estava em diálise havia sete anos. Na cirurgia, de cerca de oito horas, a equipe transplantou primeiro um rim e, em seguida, a bexiga.",
      "O procedimento faz parte de um ensaio clínico. Segundo Nassiri, por causa da necessidade de imunossupressão em longo prazo, os melhores candidatos hoje são pessoas que já usam esses medicamentos ou que precisarão deles em breve.",
    ],
    status:
      "Primeiro caso de um ensaio clínico em andamento. Os principais riscos são a rejeição do órgão e os efeitos dos imunossupressores; resultados de longo prazo ainda não são conhecidos.",
    sources: [
      {
        label: "USC, UCLA team up for the world's first-in-human bladder transplant",
        publisher: "Keck Medicine of USC",
        url: "https://news.keckmedicine.org/usc-ucla-team-up-for-the-worlds-first-in-human-bladder-transplant/",
      },
      {
        label: "First human bladder transplant performed at UCLA",
        publisher: "UCLA Health",
        url: "https://www.uclahealth.org/news/release/first-human-bladder-transplant-performed-ucla",
      },
    ],
    surgery: {
      procedure: "Transplante de bexiga, combinado com transplante de rim",
      hospital: "Ronald Reagan UCLA Medical Center, Los Angeles",
      technology: "Técnica cirúrgica nova, desenvolvida em pesquisa prévia das duas instituições",
      goal: "Oferecer alternativa a pacientes com bexiga sem função",
      results: "Cirurgia concluída com sucesso em 4 de maio de 2025, segundo as instituições.",
      importance: "Acrescenta a bexiga à lista de órgãos que podem ser transplantados.",
    },
  },
  {
    slug: "fda-libera-exame-de-sangue-para-alzheimer",
    title: "FDA libera o primeiro exame de sangue para auxiliar no diagnóstico da doença de Alzheimer",
    summary:
      "O teste mede duas proteínas no plasma e é indicado para adultos a partir de 55 anos com sinais e sintomas da doença.",
    category: "medicina-do-futuro",
    topic: "Novos métodos de diagnóstico",
    date: "2025-05-16",
    institution: "FDA (agência reguladora dos EUA) e Fujirebio",
    country: "Estados Unidos",
    stage: "aprovado",
    image: "fda2",
    body: [
      "A agência reguladora dos Estados Unidos (FDA) liberou para comercialização o primeiro dispositivo de diagnóstico in vitro que usa sangue para auxiliar no diagnóstico da doença de Alzheimer. O teste Lumipulse G pTau217/β-Amiloide 1-42 Plasma Ratio, da Fujirebio, é indicado para a detecção precoce de placas amiloides em adultos com 55 anos ou mais que apresentam sinais e sintomas da doença.",
      "O exame mede duas proteínas no plasma, pTau217 e β-amiloide 1-42, e calcula a razão entre elas, que se relaciona à presença de placas amiloides no cérebro, uma das marcas do Alzheimer.",
      "Até então, essas placas eram identificadas principalmente por tomografia por emissão de pósitrons (PET), exame caro, demorado e que expõe o paciente à radiação.",
    ],
    status:
      "Liberado pela FDA para uso nos Estados Unidos. O teste auxilia o diagnóstico e deve ser interpretado junto com outras avaliações clínicas; não é um exame de rastreamento para pessoas sem sintomas.",
    sources: [
      {
        label: "FDA Clears First Blood Test Used in Diagnosing Alzheimer's Disease",
        publisher: "U.S. Food and Drug Administration",
        url: "https://www.fda.gov/news-events/press-announcements/fda-clears-first-blood-test-used-diagnosing-alzheimers-disease",
      },
      {
        label: "Fujirebio Receives Marketing Clearance for Lumipulse G pTau 217/β-Amyloid 1-42 Plasma Ratio",
        publisher: "Fujirebio",
        url: "https://www.fujirebio.com/en-us/news-events/fujirebio-receives-marketing-clearance-for-lumipulser-g-ptau-217bamyloid-142-plasma-0",
      },
    ],
  },
  {
    slug: "fda-aprova-suzetrigina-analgesico-nao-opioide",
    title: "FDA aprova a suzetrigina, primeiro analgésico de uma nova classe não opioide para dor aguda",
    summary:
      "O medicamento Journavx age em canais de sódio do sistema nervoso periférico, antes que o sinal de dor chegue ao cérebro.",
    category: "pesquisas-e-descobertas",
    topic: "Novos tratamentos",
    date: "2025-01-30",
    institution: "FDA (agência reguladora dos EUA)",
    country: "Estados Unidos",
    stage: "aprovado",
    image: "fda",
    body: [
      "A FDA aprovou o Journavx (suzetrigina), comprimido oral de 50 miligramas para o tratamento da dor aguda moderada a grave em adultos. É o primeiro medicamento aprovado em uma nova classe de analgésicos não opioides.",
      "O remédio reduz a dor ao atuar em uma via de sinalização que envolve canais de sódio no sistema nervoso periférico, antes que os sinais cheguem ao cérebro. A eficácia foi avaliada em dois ensaios randomizados e duplo-cegos de dor aguda, um após abdominoplastia e outro após cirurgia de joanete; em ambos, a redução da dor foi superior à do placebo.",
      "As reações adversas mais comuns foram coceira, espasmos musculares, aumento da creatina fosfoquinase no sangue e erupção cutânea. Segundo a fabricante, a Vertex, é a primeira nova classe de medicamentos para dor aprovada em mais de 20 anos.",
    ],
    status:
      "Aprovado nos Estados Unidos para dor aguda em adultos. O uso é contraindicado junto com inibidores fortes da enzima CYP3A; a disponibilidade em outros países depende das agências locais.",
    sources: [
      {
        label: "FDA Approves Novel Non-Opioid Treatment for Moderate to Severe Acute Pain",
        publisher: "U.S. Food and Drug Administration",
        url: "https://www.fda.gov/news-events/press-announcements/fda-approves-novel-non-opioid-treatment-moderate-severe-acute-pain",
      },
      {
        label: "Vertex Announces FDA Approval of JOURNAVX (suzetrigine)",
        publisher: "Vertex Pharmaceuticals",
        url: "https://news.vrtx.com/news-releases/news-release-details/vertex-announces-fda-approval-journavxtm-suzetrigine-first-class",
      },
    ],
  },
  {
    slug: "primeiro-transplante-duplo-de-pulmao-totalmente-robotico",
    title: "NYU Langone realiza o primeiro transplante duplo de pulmão totalmente robótico do mundo",
    summary:
      "Mulher de 57 anos com DPOC recebeu os dois pulmões por pequenas incisões entre as costelas, com o sistema Da Vinci Xi em todas as etapas.",
    category: "cirurgias-e-procedimentos",
    topic: "Cirurgias robóticas",
    date: "2024-11-21",
    institution: "NYU Langone Health",
    country: "Estados Unidos",
    stage: "humanos-inicial",
    image: "davinci-console",
    body: [
      "Uma equipe do NYU Langone Health, liderada pela cirurgiã Stephanie H. Chang, realizou em 22 de outubro de 2024 o primeiro transplante duplo de pulmão totalmente robótico do mundo. A paciente, Cheryl Mehrkar, de 57 anos, tinha doença pulmonar obstrutiva crônica (DPOC) e foi operada apenas quatro dias depois de entrar na lista de transplante.",
      "A equipe usou o sistema robótico Da Vinci Xi em todas as etapas: pequenas incisões foram feitas entre as costelas, e o robô foi usado para remover cada pulmão, preparar o local e implantar o novo órgão. O procedimento durou cerca de sete horas.",
      "Um mês antes, em 10 de setembro, o mesmo instituto havia feito o primeiro transplante de pulmão totalmente robótico dos Estados Unidos.",
    ],
    status:
      "Caso pioneiro divulgado pelo hospital. Espera-se que as incisões menores acelerem a recuperação e reduzam o tempo de internação, mas isso ainda depende de confirmação em mais pacientes.",
    sources: [
      {
        label: "NYU Langone Performs World's First Fully Robotic Double Lung Transplant",
        publisher: "NYU Langone News",
        url: "https://nyulangone.org/news/nyu-langone-performs-worlds-first-fully-robotic-double-lung-transplant",
      },
      {
        label: "NYU Langone's Lung Transplant Program Completes World's First Fully Robotic Double Lung Transplant",
        publisher: "NYU Langone News",
        url: "https://nyulangone.org/news/nyu-langones-lung-transplant-program-completes-worlds-first-fully-robotic-double-lung-transplant",
      },
    ],
    surgery: {
      procedure: "Transplante duplo de pulmão totalmente robótico",
      hospital: "NYU Langone Health, Nova York",
      technology: "Sistema robótico Da Vinci Xi",
      goal: "Substituir os dois pulmões de paciente com DPOC por via minimamente invasiva",
      results: "Os dois pulmões foram transplantados com técnica robótica em cirurgia de cerca de sete horas.",
      importance: "Mostrou que todas as etapas do transplante pulmonar podem ser feitas com robô.",
    },
  },
  {
    slug: "celulas-ips-epitelio-da-cornea-universidade-de-osaka",
    title: "Lâminas de córnea feitas com células iPS melhoram a visão de quatro pacientes no Japão",
    summary:
      "Primeiro estudo em humanos, publicado na The Lancet, não registrou tumores nem rejeição em dois anos de acompanhamento.",
    category: "inovacoes-medicas",
    topic: "Medicina regenerativa",
    date: "2024-11-08",
    institution: "Universidade de Osaka",
    country: "Japão",
    stage: "humanos-inicial",
    image: "osaka",
    body: [
      "O grupo do professor Kohji Nishida, da Universidade de Osaka, transplantou lâminas de epitélio da córnea produzidas a partir de células-tronco pluripotentes induzidas (iPS) de doador em quatro pacientes com deficiência de células-tronco do limbo, doença em que a córnea é recoberta por tecido da conjuntiva.",
      "Durante os dois anos de observação, não ocorreram eventos adversos graves, como formação de tumores ou rejeição clínica. Um ano após a cirurgia, todos os pacientes apresentaram melhora do estágio da doença e redução da opacidade da córnea; a acuidade visual corrigida aumentou nos quatro casos, por exemplo de 0,03 para 0,3 e de 0,15 para 0,7.",
      "Dois pacientes receberam imunossupressores por via oral e dois não.",
    ],
    status:
      "Primeiro estudo em humanos, com apenas quatro pacientes e sem grupo controle. O grupo pretende avançar para ensaios clínicos formais antes que a técnica possa se tornar um tratamento padrão.",
    sources: [
      {
        label: "Induced pluripotent stem-cell-derived corneal epithelium for transplant surgery: a first-in-human interventional study in Japan",
        publisher: "The Lancet",
        url: "https://www.thelancet.com/journals/lancet/article/PIIS0140-6736%2824%2901764-1/fulltext",
      },
      {
        label: "Comunicado da Universidade de Osaka (em japonês)",
        publisher: "ResOU, Universidade de Osaka",
        url: "https://resou.osaka-u.ac.jp/ja/research/2024/20241108_4",
      },
    ],
  },
  {
    slug: "interface-cerebro-computador-devolve-a-fala-uc-davis",
    title: "Interface cérebro-computador traduz sinais cerebrais em fala com até 97% de precisão",
    summary:
      "Homem com esclerose lateral amiotrófica voltou a se comunicar minutos depois de o sistema ser ativado, relata estudo no NEJM.",
    category: "medicina-do-futuro",
    topic: "Interfaces cérebro-computador",
    date: "2024-08-14",
    institution: "UC Davis Health",
    country: "Estados Unidos",
    stage: "humanos-inicial",
    image: "ucdavis",
    editorPick: true,
    body: [
      "Pesquisadores da UC Davis Health implantaram quatro matrizes de microeletrodos, com 256 eletrodos no total, em uma área do cérebro ligada à fala de um homem de 45 anos com esclerose lateral amiotrófica (ELA) e fala gravemente comprometida.",
      "O sistema interpreta os sinais cerebrais quando o usuário tenta falar e os transforma em texto, lido em voz alta por um software ajustado para soar como a voz dele antes da doença. No primeiro dia de uso, 25 dias após a cirurgia, a precisão foi de 99,6% com um vocabulário de 50 palavras; no conjunto do estudo, a precisão chegou a 97%.",
      "Segundo o neurocirurgião David Brandman, trata-se da neuroprótese de fala mais precisa já relatada. O estudo foi publicado no New England Journal of Medicine.",
    ],
    status:
      "Resultado obtido em um único participante de um estudo clínico. A tecnologia exige neurocirurgia e ainda não é um dispositivo aprovado para uso geral.",
    sources: [
      {
        label: "An Accurate and Rapidly Calibrating Speech Neuroprosthesis",
        publisher: "New England Journal of Medicine",
        url: "https://www.nejm.org/doi/full/10.1056/NEJMoa2314132",
      },
      {
        label: "New brain-computer interface allows man with ALS to 'speak' again",
        publisher: "UC Davis Health",
        url: "https://health.ucdavis.edu/news/headlines/new-brain-computer-interface-allows-man-with-als-to-speak-again/2024/08",
      },
    ],
  },
  {
    slug: "coracao-artificial-total-bivacor-primeiro-implante",
    title: "Coração artificial total BiVACOR é implantado pela primeira vez em um paciente",
    summary:
      "A bomba de titânio com rotor de levitação magnética manteve o paciente por oito dias, até a chegada de um coração de doador.",
    category: "inovacoes-medicas",
    topic: "Órgãos artificiais",
    date: "2024-07-25",
    institution: "The Texas Heart Institute e Baylor St. Luke's Medical Center",
    country: "Estados Unidos",
    stage: "ensaio-clinico",
    image: "thi",
    body: [
      "O Texas Heart Institute e a empresa BiVACOR anunciaram o primeiro implante em humano do coração artificial total BiVACOR, realizado em 9 de julho de 2024 no Baylor St. Luke's Medical Center, em Houston, dentro de um estudo inicial de viabilidade autorizado pela FDA.",
      "O dispositivo é uma bomba rotativa de titânio com uma única peça móvel, um rotor que levita magneticamente e substitui os dois ventrículos do coração doente. O estudo avalia a segurança e o desempenho do aparelho como ponte para o transplante em pacientes com insuficiência cardíaca grave.",
      "Oito dias após o implante, em 17 de julho, um coração de doador ficou disponível e foi transplantado no paciente, com a retirada do dispositivo.",
    ],
    status:
      "Dispositivo em estudo inicial de viabilidade, com previsão de inclusão de outros quatro pacientes. É avaliado como ponte temporária até o transplante, não como substituto definitivo do coração.",
    sources: [
      {
        label: "The Texas Heart Institute Implants BiVACOR Total Artificial Heart",
        publisher: "The Texas Heart Institute",
        url: "https://www.texasheart.org/the-texas-heart-institute-implants-bivacor-total-artificial-heart/",
      },
      {
        label: "The Texas Heart Institute Provides BiVACOR Total Artificial Heart Patient Update",
        publisher: "The Texas Heart Institute",
        url: "https://www.texasheart.org/the-texas-heart-institute-provides-bivacor-total-artificial-heart-patient-update/",
      },
    ],
  },
  {
    slug: "protese-bionica-controlada-pelo-sistema-nervoso-mit",
    title: "Prótese de perna controlada pelo sistema nervoso permite caminhar de forma mais natural",
    summary:
      "Sete pessoas operadas com uma nova técnica de amputação andaram mais rápido e superaram obstáculos e escadas, mostra estudo do MIT.",
    category: "inovacoes-medicas",
    topic: "Próteses biônicas",
    date: "2024-07-01",
    institution: "MIT e Brigham and Women's Hospital",
    country: "Estados Unidos",
    stage: "ensaio-clinico",
    image: "mit",
    body: [
      "Pesquisadores do MIT, em colaboração com o Brigham and Women's Hospital, mostraram que é possível obter uma marcha natural com uma prótese de perna totalmente comandada pelo sistema nervoso do próprio usuário, e não por algoritmos de marcha predefinidos.",
      "A abordagem combina uma cirurgia de amputação que reconecta pares de músculos no membro residual, devolvendo ao paciente a percepção da posição da prótese no espaço, com eletrodos que captam os sinais musculares.",
      "No estudo publicado na Nature Medicine, com sete pessoas com amputação abaixo do joelho, a velocidade máxima de caminhada foi 41% maior que a de um grupo comparável sem a técnica, e os participantes se adaptaram a rampas, escadas e caminhos com obstáculos.",
    ],
    status:
      "Estudo clínico pequeno, com sete participantes. A abordagem depende de uma cirurgia específica de amputação e de uma prótese de pesquisa; não é um produto comercial.",
    sources: [
      {
        label: "Continuous neural control of a bionic limb restores biomimetic gait after amputation",
        publisher: "Nature Medicine",
        url: "https://www.nature.com/articles/s41591-024-02994-9",
      },
      {
        label: "A prosthesis driven by the nervous system helps people with amputation walk naturally",
        publisher: "MIT News",
        url: "https://news.mit.edu/2024/prosthesis-helps-people-with-amputation-walk-naturally-0701",
      },
    ],
  },
  {
    slug: "ressonancia-iseult-11-7-teslas-primeiras-imagens-do-cerebro",
    title: "Aparelho de ressonância magnética mais potente do mundo revela as primeiras imagens do cérebro humano",
    summary:
      "Com 11,7 teslas, o Iseult, do CEA francês, obteve em cerca de quatro minutos imagens com resolução de 0,2 milímetro.",
    category: "tecnologia-hospitalar",
    topic: "Equipamentos de imagem",
    date: "2024-04-02",
    institution: "CEA (Comissariado de Energia Atômica e Energias Alternativas)",
    country: "França",
    stage: "humanos-inicial",
    image: "mri",
    body: [
      "O CEA divulgou as primeiras imagens do cérebro humano vivo obtidas com o Iseult, aparelho de ressonância magnética com campo de 11,7 teslas, o mais potente do mundo. O projeto consumiu mais de 20 anos de pesquisa e desenvolvimento.",
      "Em cerca de quatro minutos, o equipamento gerou imagens com resolução de 0,2 milímetro no plano e 1 milímetro de espessura de corte, volume equivalente a alguns milhares de neurônios. Segundo o CEA, a mesma qualidade exigiria horas nos aparelhos de 1,5 ou 3 teslas disponíveis nos hospitais.",
      "O ímã supercondutor pesa 132 toneladas. Os resultados com voluntários, incluindo as avaliações de segurança, foram publicados depois na revista Nature Methods.",
    ],
    status:
      "Equipamento de pesquisa, usado em estudos com voluntários. Não é um aparelho de uso hospitalar; o objetivo é estudar o cérebro saudável e doente com resolução inédita.",
    sources: [
      {
        label: "A world premiere: the living brain imaged with unrivaled clarity thanks to the world's most powerful MRI machine",
        publisher: "CEA",
        url: "https://www.cea.fr/english/Pages/News/world-premiere-living-brain-imaged-with-unrivaled-clarity-thanks-to-world-most-powerful-MRI-machine.aspx",
      },
      {
        label: "In vivo imaging of the human brain with the Iseult 11.7-T MRI scanner",
        publisher: "Nature Methods",
        url: "https://www.nature.com/articles/s41592-024-02472-7",
      },
    ],
  },
  {
    slug: "transplante-de-rim-de-porco-em-paciente-vivo-mgh",
    title: "Massachusetts General Hospital faz o primeiro transplante de rim de porco geneticamente editado em paciente vivo",
    summary:
      "Homem de 62 anos com doença renal terminal recebeu um rim com 69 edições genômicas. Ele morreu cerca de dois meses depois; o hospital não vê relação com o transplante.",
    category: "cirurgias-e-procedimentos",
    topic: "Transplantes",
    date: "2024-03-21",
    institution: "Massachusetts General Hospital",
    country: "Estados Unidos",
    stage: "humanos-inicial",
    image: "mgh",
    body: [
      "Cirurgiões do Massachusetts General Hospital (MGH) transplantaram, em 16 de março de 2024, um rim de porco geneticamente editado em Richard Slayman, de 62 anos, que vivia com doença renal em estágio terminal. A cirurgia durou quatro horas.",
      "O rim, fornecido pela empresa eGenesis, tinha 69 edições genômicas feitas com a tecnologia CRISPR-Cas9: genes suínos nocivos foram removidos, genes humanos foram adicionados para melhorar a compatibilidade e os retrovírus endógenos do porco foram inativados. O procedimento foi autorizado pela FDA pela via de acesso expandido, usada quando não há outras opções terapêuticas.",
      "Em 11 de maio de 2024, o hospital comunicou a morte de Slayman e afirmou não ter indicação de que ela tenha sido resultado do transplante.",
    ],
    status:
      "Procedimento experimental, autorizado caso a caso. O xenotransplante de rim não é um tratamento aprovado e segue em pesquisa.",
    sources: [
      {
        label: "World's First Genetically-Edited Pig Kidney Transplant into Living Recipient Performed at Massachusetts General Hospital",
        publisher: "Mass General Brigham",
        url: "https://news.massgeneralbrigham.org/en/worlds-first-genetically-edited-pig-kidney-transplant-into-living-recipient",
      },
      {
        label: "First-ever transplant of pig kidney to patient a success",
        publisher: "Harvard Gazette",
        url: "https://news.harvard.edu/gazette/story/2024/03/first-ever-transplant-of-pig-kidney-to-patient-a-success/",
      },
      {
        label: "Comunicado do hospital sobre a morte do paciente",
        publisher: "Massachusetts General Hospital (LinkedIn)",
        url: "https://www.linkedin.com/feed/update/urn:li:activity:7195203915590565888",
      },
    ],
    surgery: {
      procedure: "Xenotransplante de rim de porco geneticamente editado",
      hospital: "Massachusetts General Hospital, Boston",
      technology: "Órgão suíno com 69 edições genômicas (CRISPR-Cas9)",
      goal: "Avaliar uma fonte alternativa de órgãos diante da escassez de doadores",
      results: "Cirurgia de quatro horas concluída; o paciente morreu cerca de dois meses depois, sem relação com o transplante segundo o hospital.",
      importance: "Primeiro transplante desse tipo em uma pessoa viva.",
    },
  },
  {
    slug: "ponte-digital-cerebro-medula-permite-andar-epfl-chuv",
    title: "Ponte digital entre cérebro e medula permite que homem com paralisia volte a andar",
    summary:
      "Implantes no cérebro e na medula espinhal restabeleceram a comunicação interrompida por uma lesão, relata estudo publicado na Nature.",
    category: "medicina-do-futuro",
    topic: "Interfaces cérebro-computador",
    date: "2023-05-24",
    institution: "EPFL, CHUV e UNIL, com CEA e CHU Grenoble",
    country: "Suíça e França",
    stage: "humanos-inicial",
    image: "chuv",
    body: [
      "Neurocientistas e neurocirurgiões da EPFL, do CHUV e da Universidade de Lausanne, em parceria com o CEA francês, criaram uma interface sem fio que liga o cérebro à medula espinhal. O participante, Gert-Jan, de 40 anos, havia ficado paralisado após um acidente de bicicleta.",
      "Dois tipos de implante são usados: dispositivos colocados sobre a região do cérebro que controla os movimentos das pernas registram a atividade neural, e um sistema de estimulação elétrica atua nas regiões da medula envolvidas na marcha. Com a interface, ele voltou a ficar em pé, caminhar e subir escadas com controle natural dos movimentos.",
      "A confiabilidade do sistema se manteve por um ano, inclusive em casa, e a reabilitação com a interface melhorou a recuperação neurológica: o participante passou a caminhar com muletas mesmo com o sistema desligado.",
    ],
    status:
      "Demonstração em um único participante. A abordagem exige duas cirurgias de implante e segue em pesquisa clínica.",
    sources: [
      {
        label: "Walking naturally after spinal cord injury using a brain–spine interface",
        publisher: "Nature",
        url: "https://www.nature.com/articles/s41586-023-06094-5",
      },
      {
        label: "Brain Computer Interface (BCI) enables thought-controlled walking after spinal cord injury",
        publisher: "CHUV",
        url: "https://www.chuv.ch/en/journalistes/detail/brain-computer-interface-bci-enables-thought-controlled-walking-after-spinal-cord-injury",
      },
    ],
  },
  {
    slug: "invikafusp-alfa-imunoterapia-tumores-resistentes-nih",
    title: "Imunoterapia experimental estabiliza tumores resistentes em estudo inicial",
    summary:
      "Em um grupo de 27 participantes tratado na dose selecionada, a doença não avançou em 16; quatro tiveram redução superior a 30% nos tumores avaliados.",
    category: "pesquisas-e-descobertas",
    topic: "Novos tratamentos",
    date: "2026-10-23",
    institution: "National Cancer Institute (NIH), Mass General Brigham e Memorial Sloan Kettering",
    country: "Estados Unidos",
    stage: "ensaio-clinico",
    image: null,
    body: [
      "O estudo de fase 1/2 avaliou o invikafusp alfa, também chamado invika, em pessoas com tumores sólidos avançados, muitos deles resistentes à imunoterapia padrão. O medicamento foi desenvolvido para estimular seletivamente grupos específicos de células T que combatem tumores.",
      "Entre os 27 participantes tratados na dose selecionada pelos pesquisadores, 16 (59,3%) não tiveram progressão da doença durante a avaliação relatada. Quatro tiveram redução superior a 30% nos tumores-alvo; em dois casos, havia câncer colorretal metastático resistente a tratamentos anteriores.",
      "A FDA concedeu ao medicamento designação Fast Track, que pode acelerar sua avaliação. Essa designação não é aprovação: o estudo continua em andamento e os resultados ainda são iniciais.",
    ],
    status:
      "Resultados iniciais de fase 1/2, com 27 participantes na dose selecionada e diferentes tipos de tumor. O medicamento segue em estudo clínico e não é um tratamento aprovado.",
    sources: [
      {
        label: "A precision T-cell therapy stalls treatment-resistant cancers in clinical trial",
        publisher: "National Institutes of Health (NIH)",
        url: "https://www.nih.gov/news-events/news-releases/precision-t-cell-therapy-stalls-treatment-resistant-cancers-clinical-trial",
      },
      {
        label: "Bispecific dual T cell agonist invikafusp alfa in solid tumors: the phase 1/2 START-001 trial",
        publisher: "Nature Medicine",
        url: "https://www.nature.com/articles/s41591-026-04711-0",
      },
    ],
  },
  {
    slug: "interface-ia-monitoramento-epilepsia-pacientes-nih",
    title: "Sistema de monitoramento de epilepsia aprende com respostas dos pacientes",
    summary:
      "Em um estudo hospitalar com 13 pessoas, a colaboração entre pacientes e o sistema reduziu em 80% os alertas falsos de convulsão ao longo do estudo.",
    category: "tecnologia-hospitalar",
    topic: "Monitoramento inteligente de pacientes",
    date: "2026-10-13",
    institution: "University of Pennsylvania, com financiamento do NIH",
    country: "Estados Unidos",
    stage: "ensaio-clinico",
    image: null,
    body: [
      "Pesquisadores conectaram dados de eletroencefalograma em tempo real a uma interface de conversa usada por pessoas internadas para monitoramento de epilepsia. Os participantes podiam perguntar sobre os próprios dados e informar se os alertas correspondiam ao que haviam sentido.",
      "As 13 pessoas trocaram mais de 1.300 mensagens com o sistema durante a internação. Ele respondeu corretamente a mais de 92% das perguntas avaliadas sobre atividade cerebral; as respostas dos pacientes também ajudaram a ajustar o detector de crises, reduzindo em cerca de 80% os falsos alarmes ao longo do estudo.",
      "O trabalho foi feito em uma unidade hospitalar por poucos dias. A equipe planeja estudos maiores para avaliar se a abordagem pode funcionar fora do hospital.",
    ],
    status:
      "Estudo de prova de conceito com 13 pacientes em ambiente hospitalar. O sistema ainda precisa ser avaliado em estudos maiores e não é uma ferramenta de uso geral aprovada.",
    sources: [
      {
        label: "Patients engage with epilepsy monitor in real time, improving seizure detection",
        publisher: "National Institutes of Health (NIH)",
        url: "https://www.nih.gov/news-events/news-releases/patients-engage-epilepsy-monitor-real-time-improving-seizure-detection",
      },
      {
        label: "Human-AI Collaboration for Co-Managing Epilepsy in Real Time",
        publisher: "Nature Medicine",
        url: "https://www.nature.com/articles/s41591-026-04680-4",
      },
    ],
  },
  {
    slug: "unidades-moveis-integradas-prevencao-hiv-tratamento-nih",
    title: "Unidades móveis de saúde foram associadas a menos mortes em ensaio sobre prevenção do HIV",
    summary:
      "Em cinco cidades dos EUA, o grupo atendido em unidades móveis teve redução de 71% nas mortes por qualquer causa em comparação com encaminhamento a serviços comunitários.",
    category: "pesquisas-e-descobertas",
    topic: "Pesquisas sobre doenças",
    date: "2026-11-04",
    institution: "HIV Prevention Trials Network, com financiamento do NIH",
    country: "Estados Unidos",
    stage: "ensaio-clinico",
    image: null,
    body: [
      "O ensaio HPTN 094 incluiu 409 adultos sem HIV que injetavam drogas e tinham transtorno por uso de opioides. Em cinco cidades, um grupo recebeu navegação por pares e serviços integrados de prevenção do HIV e tratamento de dependência em unidades móveis; o grupo de comparação recebeu navegação para serviços comunitários.",
      "Os pesquisadores relataram 71% menos mortes por qualquer causa no grupo das unidades móveis. Não encontraram diferença entre os grupos no uso de PrEP oral diária ou de medicamentos para transtorno por uso de opioides, e destacaram que o resultado de mortalidade precisa ser replicado.",
      "O estudo sugere que levar serviços até as pessoas pode ajudar a superar barreiras de acesso, mas não demonstra que cada componente isolado da intervenção causou a diferença observada.",
    ],
    status:
      "Ensaio clínico realizado em cinco cidades dos EUA. A redução de mortalidade foi um resultado secundário e os autores pedem replicação; o estudo não encontrou diferença no uso de PrEP ou de medicamentos para opioides.",
    sources: [
      {
        label: "Integrated health service delivery through medical mobile units helped to reduce deaths",
        publisher: "National Institutes of Health (NIH)",
        url: "https://www.nih.gov/news-events/news-releases/integrated-health-service-delivery-through-medical-mobile-units-helped-reduce-deaths-among-individuals-risk-hiv-who-also-inject-drugs",
      },
      {
        label: "Mobile Units for Integrated Addiction and Prevention Services for People Who Inject Drugs",
        publisher: "JAMA Psychiatry",
        url: "https://doi.org/10.1001/jamapsychiatry.2026.3644",
      },
    ],
  },
  {
    slug: "daraxonrasib-aprovado-cancer-pancreatico-metastatico-fda",
    title: "FDA aprova terapia-alvo para adultos com câncer pancreático metastático",
    summary:
      "No ensaio que embasou a decisão, a sobrevida mediana foi de 13,2 meses com daraxonrasib e 6,7 meses com quimioterapia padrão.",
    category: "pesquisas-e-descobertas",
    topic: "Novos tratamentos",
    date: "2026-08-26",
    institution: "U.S. Food and Drug Administration (FDA)",
    country: "Estados Unidos",
    stage: "aprovado",
    image: null,
    body: [
      "A FDA aprovou o daraxonrasib (Rasonque) para adultos com adenocarcinoma pancreático metastático que já receberam ao menos uma terapia sistêmica, ou que não são candidatos a combinações de múltiplos medicamentos.",
      "A decisão se baseou no estudo randomizado RASolute 302, com 500 participantes. Na população total, a sobrevida mediana foi de 13,2 meses no grupo que recebeu daraxonrasib e de 6,7 meses no grupo de quimioterapia escolhida pelo médico; a FDA também observou melhora na sobrevida sem progressão e na resposta tumoral.",
      "A aprovação é da FDA e se aplica à indicação descrita nos Estados Unidos. A disponibilidade e as decisões regulatórias podem variar em outros países.",
    ],
    status:
      "Aprovado pela FDA dos Estados Unidos para uma indicação específica em adultos com doença metastática. A aprovação não significa que o medicamento esteja automaticamente disponível ou aprovado em outros países.",
    sources: [
      {
        label: "FDA approves daraxonrasib for metastatic pancreatic adenocarcinoma",
        publisher: "U.S. Food and Drug Administration (FDA)",
        url: "https://www.fda.gov/drugs/cancer-approvals/fda-approves-daraxonrasib-metastatic-pancreatic-adenocarcinoma",
      },
    ],
  },
  {
    slug: "paxlovid-nao-melhora-sintomas-covid-longa-ensaio-recouver",
    title: "Ensaio clínico não encontrou melhora da covid longa com antiviral por até 25 dias",
    summary:
      "Entre 959 adultos acompanhados em 69 centros, nirmatrelvir com ritonavir não melhorou os sintomas em comparação com placebo.",
    category: "pesquisas-e-descobertas",
    topic: "Ensaios clínicos",
    date: "2026-09-29",
    institution: "RECOVER-VITAL, iniciativa financiada pelo NIH",
    country: "Estados Unidos",
    stage: "ensaio-clinico",
    image: null,
    body: [
      "O ensaio RECOVER-VITAL avaliou 959 adultos com covid longa em 69 centros nos Estados Unidos. Os participantes foram agrupados conforme o principal perfil de sintomas — cognitivos, de regulação autonômica ou de intolerância ao exercício — e distribuídos aleatoriamente entre os grupos de tratamento.",
      "O estudo comparou esquemas de nirmatrelvir com ritonavir por 15 ou 25 dias com placebo. Os sintomas melhoraram em ritmo semelhante nos grupos, sem benefício mensurável do antiviral nos perfis avaliados; os pesquisadores também não identificaram novos sinais de segurança relevantes.",
      "O resultado não responde se outros tratamentos podem ajudar subgrupos de pacientes. Os pesquisadores ainda analisam amostras para investigar se a persistência viral pode estar relacionada à resposta de algumas pessoas.",
    ],
    status:
      "Ensaio de fase 2, randomizado e controlado por placebo, com 959 participantes. Não encontrou benefício do nirmatrelvir com ritonavir para os sintomas avaliados; outras hipóteses e tratamentos continuam em estudo.",
    sources: [
      {
        label: "Antiviral drug did not improve Long COVID symptoms",
        publisher: "National Institutes of Health (NIH)",
        url: "https://www.nih.gov/news-events/nih-research-matters/antiviral-drug-did-not-improve-long-covid-symptoms",
      },
      {
        label: "Nirmatrelvir–ritonavir targeting viral persistence in post-COVID-19 condition (RECOVER-VITAL)",
        publisher: "The Lancet Infectious Diseases",
        url: "https://doi.org/10.1016/S1473-3099(26)00406-8",
      },
    ],
  },
];
