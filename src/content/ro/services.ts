// Service copy. Every claim here must stay verifiable: no results, clients or credentials
// that have not happened.

export type ServiceSlug = "automatizari-ai" | "dezvoltare-web" | "tururi-virtuale-360" | "social-media";

export type Faq = { q: string; a: string };

export type Service = {
  slug: ServiceSlug;
  name: string;
  /** The name as it reads mid-sentence: "Află mai multe despre …". */
  nameInSentence: string;
  /** One word between asterisks is set in italic (components/emphasis.tsx). */
  headline: string;
  summary: string;
  metaTitle: string;
  metaDescription: string;
  valueProposition: string;
  problems: string[];
  deliverables: { title: string; detail: string }[];
  process: { title: string; detail: string }[];
  limits?: { title: string; body: string };
  pricing?: {
    title: string;
    groups: { title: string; detail: string; tiers: { label: string; price: string }[] }[];
    notes: string[];
  };
  faq: Faq[];
  cta: { title: string; body: string };
};

export const services: Service[] = [
  {
    slug: "automatizari-ai",
    name: "Automatizări AI",
    nameInSentence: "automatizările AI",
    headline: "Munca repetitivă se face *singură*.",
    summary:
      "Agenți AI și fluxuri automate care răspund clienților, califică cererile, programează întâlniri și țin CRM-ul la zi.",
    metaTitle: "Automatizări AI și agenți conversaționali",
    metaDescription:
      "Agenți AI, chatboți și automatizări de procese pentru firme din România: răspuns la clienți, calificarea cererilor, programări și integrare cu CRM-ul.",
    valueProposition:
      "Construim asistenți AI și fluxuri automate în jurul aplicațiilor pe care le folosești deja, ca echipa ta să se ocupe de clienți, nu de copiat date dintr-un loc în altul.",
    problems: [
      "Mesajele primite seara sau în weekend rămân fără răspuns până a doua zi.",
      "Aceleași întrebări primesc același răspuns, scris de mână, de zeci de ori pe săptămână.",
      "Datele clienților sunt copiate manual între email, formulare, foi de calcul și CRM.",
      "Cererile nepotrivite îți ocupă la fel de mult timp ca cele bune.",
    ],
    deliverables: [
      {
        title: "Asistent AI pe site sau pe WhatsApp",
        detail: "Răspunde din informațiile firmei tale și predă conversația unui om când nu știe.",
      },
      {
        title: "Calificarea cererilor și programări",
        detail: "Întrebările potrivite înainte de întâlnire, apoi o programare direct în calendar.",
      },
      {
        title: "Integrare cu CRM-ul tău",
        detail: "Contactele și conversațiile ajung singure acolo unde lucrezi deja.",
      },
      {
        title: "Fluxuri între aplicații",
        detail: "Email, formulare, foi de calcul și notificări legate între ele, fără copiat de mână.",
      },
      {
        title: "Sistem de recenzii",
        detail: "După vizită sau după lucrare, clientul primește singur invitația să lase o recenzie.",
      },
      {
        title: "Reamintiri și reprogramări pentru service-uri",
        detail: "Clientul primește un mesaj când i-a venit vremea reviziei sau a mentenanței și se poate reprograma direct.",
      },
      {
        title: "Documentație și predare",
        detail: "Știi ce face fiecare automatizare și cum o oprești sau o modifici.",
      },
    ],
    process: [
      { title: "Cartografiem procesul", detail: "Notăm pașii de azi și alegem unul singur de automatizat mai întâi." },
      { title: "Construim o primă versiune", detail: "O testezi pe cazuri reale, cu limite stabilite împreună." },
      { title: "Lansăm cu supraveghere", detail: "Urmărim primele conversații și ajustăm răspunsurile." },
      { title: "Extindem pas cu pas", detail: "Adăugăm următorul flux doar după ce primul merge bine." },
    ],
    faq: [
      {
        q: "Trebuie să schimb aplicațiile pe care le folosesc?",
        a: "Nu. Pornim de la ce ai deja și conectăm doar ce este necesar.",
      },
      {
        q: "Ce se întâmplă când asistentul nu știe răspunsul?",
        a: "Predă conversația unui om și te anunță. Stabilim împreună, înainte de lansare, la ce întrebări răspunde și la ce nu.",
      },
      {
        q: "Datele clienților mei ajung la terți?",
        a: "Îți spunem exact ce servicii procesează datele și alegem variante compatibile cu GDPR. Nimic nu se conectează fără acordul tău.",
      },
      {
        q: "Cât costă și cât durează?",
        a: "Depinde de câte sisteme conectăm. După prima discuție primești o estimare scrisă, cu etapele și calendarul.",
      },
    ],
    cta: {
      title: "Ce sarcină ai vrea să nu mai faci de mână?",
      body: "Spune-ne procesul și îți arătăm ce se poate automatiza în siguranță.",
    },
  },
  {
    slug: "dezvoltare-web",
    name: "Dezvoltare web",
    nameInSentence: "dezvoltarea web",
    headline: "Site-uri rapide, clare și ușor de *găsit*.",
    summary:
      "Website-uri de prezentare, landing page-uri și aplicații web, construite să se încarce repede și să aducă cereri.",
    metaTitle: "Dezvoltare web: website-uri, landing page-uri și aplicații",
    metaDescription:
      "Website-uri moderne, landing page-uri și aplicații web pentru firme: rapide pe telefon, optimizate pentru Google și construite cu securitatea inclusă.",
    valueProposition:
      "Construim site-uri care spun în câteva secunde ce oferi, se încarcă repede pe telefon și sunt ale tale: cod, domeniu și conturi pe numele firmei.",
    problems: [
      "Site-ul actual se încarcă greu pe telefon și vizitatorii pleacă.",
      "Cine intră pe site nu înțelege din primele secunde ce oferi.",
      "Nu poți schimba un text fără să suni pe cineva.",
      "Site-ul nu apare în Google pentru ceea ce faci de fapt.",
    ],
    deliverables: [
      { title: "Website de prezentare", detail: "Pagini clare, în română și, la cerere, în engleză." },
      { title: "Landing page-uri", detail: "O pagină, o ofertă, un singur pas următor pentru vizitator." },
      { title: "Aplicații web", detail: "Instrumente pe măsură, de la formulare inteligente la panouri interne." },
      { title: "Modernizarea unui site existent", detail: "Păstrăm ce funcționează și refacem ce te încurcă." },
      { title: "Viteză și SEO tehnic", detail: "Core Web Vitals, structură corectă și date pentru motoarele de căutare." },
    ],
    process: [
      { title: "Clarificăm obiectivul", detail: "Cui se adresează site-ul și ce trebuie să facă vizitatorul." },
      { title: "Structură și design", detail: "Vezi paginile înainte să scriem codul." },
      { title: "Construcție și verificări", detail: "Testăm pe telefon și desktop, viteza, accesibilitatea și securitatea." },
      { title: "Lansare și predare", detail: "Domeniu, HTTPS și accesul la tot, pe numele tău." },
    ],
    faq: [
      {
        q: "Pe ce tehnologie lucrați?",
        a: "De obicei Next.js și TypeScript, pentru viteză și securitate. Alegem tehnologia în funcție de proiect, nu invers.",
      },
      {
        q: "Îmi pot modifica singur textele?",
        a: "Da, dacă ai nevoie. Adăugăm un mod simplu de editare pentru paginile care se schimbă des.",
      },
      {
        q: "Al cui este site-ul la final?",
        a: "Al tău. Codul, domeniul și conturile de găzduire sunt pe numele tău.",
      },
      {
        q: "Vă ocupați și de mentenanță?",
        a: "Opțional. Putem actualiza periodic dependențele și verifica securitatea, sau îți predăm totul documentat.",
      },
    ],
    cta: {
      title: "Ai un site care nu te ajută?",
      body: "Trimite-ne linkul și îți spunem ce am schimba mai întâi.",
    },
  },
  {
    slug: "tururi-virtuale-360",
    name: "Tururi virtuale 360°",
    nameInSentence: "tururile virtuale 360°",
    headline: "Intră în casă. *Înainte* să intri în casă.",
    summary:
      "Tururi interactive 360°, prezentări de proprietăți și rezervări direct din tur, cu WhatsApp și apel la un click. Din fotografii, 150–200 lei; cu panorame 360° reale, de la 400 lei.",
    metaTitle: "Tururi virtuale 360° pentru imobiliare",
    metaDescription:
      "Tururi virtuale 360° interactive pentru agenții imobiliare și proprietari: prezentări digitale, planuri interactive și contact direct prin WhatsApp sau telefon.",
    valueProposition:
      "Cumpărătorul vede proprietatea cameră cu cameră, de pe telefon, și te contactează direct din tur când e pregătit pentru vizionare.",
    problems: [
      "Vizionările cu clienți nepotriviți îți consumă zile întregi.",
      "Pozele din anunț nu arată cum se leagă camerele între ele.",
      "Cumpărătorii din alt oraș sau din străinătate nu pot veni repede.",
      "Anunțul tău arată la fel ca zecile de anunțuri de lângă el.",
    ],
    deliverables: [
      { title: "Tur 360° interactiv", detail: "Te miști din cameră în cameră, pe telefon sau pe desktop." },
      { title: "Prezentare dedicată proprietății", detail: "O pagină proprie, cu detaliile care contează." },
      { title: "Plan interactiv", detail: "Planul locuinței, legat de camerele din tur." },
      { title: "WhatsApp și apel direct", detail: "Butoane de contact chiar din tur, la momentul potrivit." },
      { title: "Un link pentru oriunde", detail: "Îl pui în anunț, pe site, pe rețele sau îl trimiți pe WhatsApp." },
      {
        title: "Rezervări direct din tur",
        detail: "Pentru restaurante și spații de evenimente: clientul își alege masa sau locul din tur și rezervă pe loc.",
      },
    ],
    pricing: {
      title: "Prețuri",
      groups: [
        {
          title: "Tur cu panorame 360° reale",
          detail: "Fotografiem proprietatea cu o cameră 360°, iar vizitatorul se rotește liber în fiecare cameră.",
          tiers: [
            { label: "Sub 80 m²", price: "400 lei" },
            { label: "80 – 400 m²", price: "500 lei" },
            { label: "Peste 400 m²", price: "700 lei" },
          ],
        },
        {
          title: "Tur din fotografii",
          detail: "Pornim de la fotografii obișnuite ale proprietății și le legăm într-o prezentare interactivă, cameră cu cameră.",
          tiers: [{ label: "Prezentare din fotografii", price: "150–200 lei" }],
        },
      ],
      notes: [
        "Tururi cu panorame: 3 tururi în aceeași zi, iar prețul fiecăruia scade cu 50 lei.",
        "Unde venim cu camera: în București și până la 100 km în jur, de la un singur tur. În Slatina, Craiova, Pitești, Târgoviște, Ploiești, Giurgiu și alte orașe din afara Bucureștiului, de la 5 tururi într-o deplasare; în Constanța, de la peste 10 tururi. În restul țării, în funcție de comandă.",
        "Pachete personalizate (mai multe proprietăți, rezervări, recenzii): sună-ne și facem o ofertă.",
      ],
    },
    process: [
      { title: "Fotografiere", detail: "Stabilim ce camere intră în tur și cum se leagă." },
      { title: "Construim turul", detail: "Ordinea camerelor, legăturile dintre ele și punctele de contact." },
      { title: "Verificare pe telefon", detail: "Testăm pe ecrane mici, unde se uită cei mai mulți cumpărători." },
      { title: "Publicare", detail: "Primești linkul gata de pus în anunțuri." },
    ],
    faq: [
      {
        q: "Am nevoie de o cameră 360°?",
        a: "Nu. Turul din fotografii (150–200 lei) pornește de la poze obișnuite. Pentru turul cu panorame 360° reale (de la 400 lei) venim noi cu camera.",
      },
      {
        q: "Veniți și în alt oraș?",
        a: "Da. În București și până la 100 km în jur venim de la un singur tur. În alte orașe (Slatina, Craiova, Pitești, Târgoviște, Ploiești, Giurgiu și altele) venim de la 5 tururi într-o deplasare, în Constanța de la peste 10. În restul țării stabilim în funcție de comandă. Turul din fotografii îl facem de la distanță, oriunde ai fi.",
      },
      {
        q: "Unde se găzduiește turul?",
        a: "Pe un link propriu, care se deschide direct în browser, fără aplicații de instalat.",
      },
      {
        q: "Pot vedea un exemplu?",
        a: "Da. Mai jos sunt demonstrațiile noastre, inclusiv un restaurant cu rezervare la masă direct din tur.",
      },
      {
        q: "Merge pentru o casă, nu doar pentru apartamente?",
        a: "Da. Turul urmează proprietatea, oricât de multe niveluri sau camere are.",
      },
    ],
    cta: {
      title: "Ai o proprietate de prezentat?",
      body: "Trimite-ne câteva detalii și îți spunem cum ar arăta turul.",
    },
  },
  {
    slug: "social-media",
    name: "Clipuri și social media",
    nameInSentence: "clipurile și social media",
    headline: "Clipuri care îți aduc lumea la *ușă*.",
    summary:
      "Clipuri scurte verticale pentru Facebook, Instagram, TikTok și o a patra platformă la alegere, făcute din anunțurile și pozele tale, programate și urmărite de noi. De la 1.000 lei pe lună, la contract de la 2 luni în sus.",
    metaTitle: "Clipuri și social media pentru imobiliare și firme locale",
    metaDescription:
      "Clipuri verticale pentru Facebook, Instagram, TikTok și o a patra platformă la alegere, făcute din pozele și anunțurile tale: programare, răspuns la comentarii și raport lunar. De la 1.000 lei pe lună.",
    valueProposition:
      "Ne trimiți pozele sau linkul anunțului, iar noi facem clipurile, le postăm la ore bune, răspundem la comentarii și îți arătăm lunar cifrele. Tu nu filmezi și nu editezi nimic.",
    problems: [
      "Anunțurile tale stau doar pe un portal, unde sunt îngropate printre sute de altele.",
      "Nu ai timp să filmezi, să editezi și să postezi constant.",
      "Contul are postări rare, iar comentariile rămân fără răspuns zile întregi.",
      "Nu știi ce clipuri au ajuns la oameni și ce merită repetat.",
    ],
    deliverables: [
      {
        title: "Clipuri din pozele și anunțurile tale",
        detail: "Transformăm fiecare anunț într-un tur vertical scurt, fără să filmezi nimic.",
      },
      {
        title: "Text și muzică sau voce AI",
        detail: "Fiecare clip are text pe ecran și muzică sau o voce AI care spune ce contează.",
      },
      {
        title: "Programare la ore bune",
        detail: "Postăm când publicul tău este online, pe fiecare platformă aleasă.",
      },
      {
        title: "Răspunsuri la comentarii",
        detail: "Răspundem în numele tău la 3 zile, sau zilnic la pachetul mare. Întrebările despre preț și vizionări ajung la tine.",
      },
      {
        title: "Analiza algoritmului",
        detail: "La 2–3 zile verificăm ce durată, ce subiecte și ce primă frază prind în domeniul tău și adaptăm clipurile următoare.",
      },
      {
        title: "Raport lunar",
        detail: "Vizualizări, distribuiri și mesaje, într-un raport scurt, cu cifrele reale din conturi.",
      },
    ],
    process: [
      { title: "Ne trimiți materialele", detail: "Poze, linkul anunțului sau produsele pe care vrei să le prezinți." },
      { title: "Facem clipurile", detail: "Le vezi pe primele înainte să înceapă postarea." },
      { title: "Postăm și răspundem", detail: "Programăm la ore bune și răspundem la comentarii." },
      { title: "Raport și ajustări", detail: "La final de lună vezi cifrele și schimbăm ce nu merge." },
    ],
    faq: [
      {
        q: "Trebuie să filmez eu?",
        a: "Nu. Lucrăm din pozele sau linkurile tale. Dacă ai și clipuri filmate, le folosim cu plăcere.",
      },
      {
        q: "Cine deține conturile?",
        a: "Tu. Conturile rămân pe numele tău, iar noi primim doar accesul necesar ca să postăm.",
      },
      {
        q: "Ce se întâmplă dacă un clip nu are rezultate?",
        a: "Schimbăm începutul sau formatul și testăm din nou. Nu repetăm la nesfârșit ce nu merge.",
      },
      {
        q: "Cum se oprește colaborarea?",
        a: "Prețurile de bază sunt pentru un contract de la 2 luni în sus, care se oprește când ambele părți sunt de acord. Poți lua și un contract pe perioadă limitată, de o lună, cu 100 lei în plus.",
      },
    ],
    cta: {
      title: "Ai anunțuri sau produse de arătat?",
      body: "Trimite-ne pozele sau linkul și îți spunem cum ar arăta primele clipuri.",
    },
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
