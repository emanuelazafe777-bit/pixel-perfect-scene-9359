// Fotografias reais do Wikimedia Commons. A rota __l5e existe apenas no CDN do Lovable;
// use o redirecionamento público do Commons para as imagens também carregarem localmente.
import img_bellvitge from "@/assets/news/bellvitge.jpg.asset.json";
import img_chop from "@/assets/news/chop.jpg.asset.json";
import img_chuv from "@/assets/news/chuv.jpg.asset.json";
import img_cleveland from "@/assets/news/cleveland.jpg.asset.json";
import img_cornell from "@/assets/news/cornell.jpg.asset.json";
import img_davinci_console from "@/assets/news/davinci-console.jpg.asset.json";
import img_davinci_xi from "@/assets/news/davinci-xi.jpg.asset.json";
import img_embl from "@/assets/news/embl.jpg.asset.json";
import img_fda from "@/assets/news/fda.jpg.asset.json";
import img_fda2 from "@/assets/news/fda2.jpg.asset.json";
import img_malaria from "@/assets/news/malaria.jpg.asset.json";
import img_mammo from "@/assets/news/mammo.jpg.asset.json";
import img_mgh from "@/assets/news/mgh.jpg.asset.json";
import img_mit from "@/assets/news/mit.jpg.asset.json";
import img_mri from "@/assets/news/mri.jpg.asset.json";
import img_northwestern from "@/assets/news/northwestern.jpg.asset.json";
import img_nyu from "@/assets/news/nyu.jpg.asset.json";
import img_osaka from "@/assets/news/osaka.jpg.asset.json";
import img_thi from "@/assets/news/thi.jpg.asset.json";
import img_ucdavis from "@/assets/news/ucdavis.jpg.asset.json";
import img_ucla from "@/assets/news/ucla.jpg.asset.json";
import img_washu from "@/assets/news/washu.jpg.asset.json";
import img_who from "@/assets/news/who.jpg.asset.json";

export interface NewsImage {
  url: string;
  alt: string;
  author: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
}

function commonsImageUrl(sourceUrl: string): string {
  const title = new URL(sourceUrl).pathname.split("/wiki/")[1];
  const filename = decodeURIComponent(title ?? "").replace(/^File:/, "");
  return `https://commons.wikimedia.org/w/index.php?title=Special:Redirect/file/${encodeURIComponent(filename)}&width=1200`;
}

const imageAssets = {
  "bellvitge": { url: img_bellvitge.url, alt: "Hospital Universitari de Bellvitge, na região de Barcelona", author: "pere prlpz", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Hospital_de_Bellvitge_P1480838.jpg" },
  "chop": { url: img_chop.url, alt: "Children's Hospital of Philadelphia", author: "Jeffrey M. Vinocur", license: "CC BY 2.5", licenseUrl: "https://creativecommons.org/licenses/by/2.5", sourceUrl: "https://commons.wikimedia.org/wiki/File:Children%27s_Hospital_of_Philadelphia.jpg" },
  "chuv": { url: img_chuv.url, alt: "Entrada principal do CHUV, em Lausanne", author: "Odrade123", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Centre_hospitalier_universitaire_vaudois_(CHUV),_entr%C3%A9e_principale.jpg" },
  "cleveland": { url: img_cleveland.url, alt: "Entrada da Cleveland Clinic", author: "Mutaz Albar", license: "CC BY 3.0", licenseUrl: "https://creativecommons.org/licenses/by/3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Cleveland_Clinic_entrance_(111095553).jpg" },
  "cornell": { url: img_cornell.url, alt: "NewYork-Presbyterian/Weill Cornell Medical Center, em Nova York", author: "Kenneth C. Zirkel", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:NewYork-Presbyterian-Weill_Cornell_Medical_Center,_68th_street_facade.jpg" },
  "davinci-console": { url: img_davinci_console.url, alt: "Console de um sistema cirúrgico da Vinci em demonstração pública (imagem ilustrativa)", author: "Cmglee", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Cmglee_Cambridge_Science_Festival_2015_da_Vinci_console.jpg" },
  "davinci-xi": { url: img_davinci_xi.url, alt: "Robô cirúrgico Da Vinci Xi (imagem ilustrativa; não é o equipamento usado neste procedimento)", author: "Alvarogarciamd", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:New_Da_Vinci_Xi.jpg" },
  "embl": { url: img_embl.url, alt: "Edifício principal do EMBL-EBI, em Hinxton (Reino Unido)", author: "Jeff Dowling/EMBL-EBI", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:EMBL-EBI_Main_Building.jpg" },
  "fda": { url: img_fda.url, alt: "Edifício da FDA, agência reguladora dos EUA", author: "The U.S. Food and Drug Administration", license: "Public domain", licenseUrl: "", sourceUrl: "https://commons.wikimedia.org/wiki/File:FDA_Bldg_64_-_Exterior_(5161375466).jpg" },
  "fda2": { url: img_fda2.url, alt: "Entrada de edifício da FDA, agência reguladora dos EUA", author: "The U.S. Food and Drug Administration", license: "Public domain", licenseUrl: "", sourceUrl: "https://commons.wikimedia.org/wiki/File:FDA_Entrance_(16792957331).jpg" },
  "malaria": { url: img_malaria.url, alt: "Esfregaço de sangue com Plasmodium falciparum visto ao microscópio", author: "Paulo Henrique Orlandi Mourao", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Plasmodium_falciparum_smear_2010-02-08.JPG" },
  "mammo": { url: img_mammo.url, alt: "Aparelho de mamografia (imagem ilustrativa)", author: "Bill Branson (Photographer)", license: "Public domain", licenseUrl: "", sourceUrl: "https://commons.wikimedia.org/wiki/File:Mammography_machine.jpg" },
  "mgh": { url: img_mgh.url, alt: "Edifício Bulfinch do Massachusetts General Hospital, em Boston", author: "Kenneth C. Zirkel", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Bulfinch_Building_at_Massachusetts_General_Hospital,_2024.jpg" },
  "mit": { url: img_mit.url, alt: "Edifício do MIT Media Lab, em Cambridge (EUA)", author: "Unmadindu", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:MIT_Media_Lab_new_building.jpg" },
  "mri": { url: img_mri.url, alt: "Ressonância magnética de 3 teslas no centro NeuroSpin (imagem ilustrativa; não é o aparelho Iseult de 11,7 T)", author: "MeunierAurelia", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:IRM_3T_clinique_NeuroSpin.jpg" },
  "northwestern": { url: img_northwestern.url, alt: "Northwestern Memorial Hospital, em Chicago", author: "Ken Lund from Reno, Nevada, USA", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Northwestern_Memorial_Hospital,_Streeterville,_Chicago,_Illinois_(11004419686).jpg" },
  "nyu": { url: img_nyu.url, alt: "Complexo do NYU Langone Medical Center visto do East River, em Nova York", author: "Joe Mabel", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:New_York_University_Medical_Center_from_the_East_River_01.jpg" },
  "osaka": { url: img_osaka.url, alt: "Hospital da Universidade de Osaka, no Japão", author: "ignis", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Osaka_University_Hospital.jpg" },
  "thi": { url: img_thi.url, alt: "Entrada do Baylor St. Luke's Medical Center, em Houston", author: "Kenneth C. Zirkel", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Baylor_St._Luke%27s_Medical_Center_(BSLMC)_entrance.jpg" },
  "ucdavis": { url: img_ucdavis.url, alt: "UC Davis Medical Center, em Sacramento", author: "Coolcaesar at en.wikipedia", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:UC_Davis_Medical_Center.jpg" },
  "ucla": { url: img_ucla.url, alt: "Ronald Reagan UCLA Medical Center, em Los Angeles", author: "Coolcaesar", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Ronald_Reagan_UCLA_Medical_Center.jpg" },
  "washu": { url: img_washu.url, alt: "Barnes-Jewish Hospital, em St. Louis (EUA)", author: "David Bagely Ebertz", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Barnes-Jewish_Hospital_in_St_Louis.jpg" },
  "who": { url: img_who.url, alt: "Sede da Organização Mundial da Saúde, em Genebra", author: "Yann Forget", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:World_Health_Organisation_headquarters,_Geneva,_north_and_west_sides_2007.jpg" },
} satisfies Record<string, NewsImage>;

export const images = Object.fromEntries(
  Object.entries(imageAssets).map(([key, image]) => [
    key,
    { ...image, url: commonsImageUrl(image.sourceUrl) },
  ]),
) as typeof imageAssets;

export type ImageKey = keyof typeof images;
