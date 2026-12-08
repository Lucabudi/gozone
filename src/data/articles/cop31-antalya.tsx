import { Fragment } from 'react';
import type { Article } from './types';

const H2 = 'font-display text-2xl leading-snug font-semibold text-brand-900 sm:text-3xl pt-6';
const UL = 'list-disc space-y-3 pl-6 marker:text-accent';

/** Rimando numerico alla bibliografia. */
const cite = (n: string) => <sup className="ml-0.5 text-[0.7em] font-medium text-accent">[{n}]</sup>;

const LOBBY_ROWS: [string, string, string, string][] = [
  ['Platea del vertice', '92.934 → 102.610', '18.812 delegati governativi con diritto di voto', '9, 10'],
  [
    'Nucleo fossile diretto',
    '501 lobbisti (103 gruppi)',
    '2,66% dei delegati statali; più di Nepal, Niger, Filippine e Regno Unito',
    '8, 9, 11',
  ],
  [
    'Accesso alle stanze riservate',
    '253 con badge statale (50,5%)',
    '31 nei team nazionali + 222 ospiti di delegazioni; Italia 50, Francia 17, Belgio 5, Commissione UE 0',
    '12',
  ],
  [
    "Altri canali d'ingresso",
    '203 associazioni + 45 ospiti della Turchia',
    'Accreditati tramite associazioni di categoria o invitati dalla presidenza turca',
    '8',
  ],
  [
    'Tecnologia CCS',
    '700 lobbisti (+32% vs COP30)',
    'Uno ogni 27 delegati statali; più dei 699 delegati del G7; censimento separato con parziali sovrapposizioni',
    '13',
  ],
  ['Filiere agro-fossili', '260 lobbisti', 'Fertilizzanti petrolchimici, biocarburanti, agroindustria intensiva', '14'],
  [
    'Zona grigia',
    '~3.574 delegati statali (19%) + 14.240 ospiti della Turchia',
    "Senza affiliazione lavorativa dichiarata; senza tracciamento dei conflitti d'interesse",
    '15',
  ],
  [
    'Asimmetria finanziaria',
    '2.200+ mld $ vs 50 mln $',
    "Erogati alle fossili dalle 30 banche presenti (2021–2025), contro 50 mln $ all'adattamento su 120 mld $ richiesti",
    '8, 16, 9',
  ],
];

export const cop31Antalya: Article = {
  slug: 'cop31-antalya-far-saltare-il-tavolo',
  date: '2026-12-08',
  title: 'Far saltare il tavolo per salvare il clima',
  summary:
    "Oltre il vuoto della COP31 di Antalya: il superamento degli 1,5 °C, l'architettura del sistema fossile e le nuove rotte di giustizia climatica.",
  image: '/cop31-antalya.jpg',
  body: (
    <>
      <aside className="rounded-2xl border border-line bg-brand-50 p-6 sm:p-8">
        <h2 className="mb-4 text-xs font-bold tracking-[0.2em] text-accent uppercase">In sintesi</h2>
        <ul className={UL}>
          <li>
            La COP31 di Antalya si è chiusa il 22 novembre 2026 senza dichiarazione finale, con la temperatura media
            globale già a circa +1,47 °C: il superamento di 1,5 °C è ormai inevitabile.
          </li>
          <li>
            Con 501 lobbisti fossili diretti e 700 sul solo dossier CCS, l'industria fossile ha pesato nei corridoi del
            negoziato più delle delegazioni di molti Paesi vulnerabili.
          </li>
          <li>
            Il rifiuto dell'Unione Europea e dei Paesi più esposti di avallare un testo senza combustibili fossili ha
            evitato un accordo vuoto: le rotte alternative passano da coalizioni operative, finanza e diritti.
          </li>
        </ul>
      </aside>

      <h2 className={H2}>1. La fisica prima della diplomazia: il superamento dei +1,5 °C e l'era dell'overshoot</h2>
      <p>
        La trentunesima Conferenza delle Parti della Convenzione quadro delle Nazioni Unite sui cambiamenti climatici
        (COP31) si è conclusa ad Antalya il 22 novembre 2026, dopo 44 ore di negoziati supplementari, senza adottare
        una dichiarazione politica finale condivisa {cite('1')}. Ridurre questo epilogo a una crisi diplomatica,
        tuttavia, non basta: ad Antalya si è misurata la distanza tra l'inefficacia della politica e la realtà fisica
        del pianeta.
      </p>
      <p>
        I rapporti scientifici pubblicati alla vigilia del vertice dal Programma delle Nazioni Unite per l'Ambiente{' '}
        {cite('2')} e dall'Organizzazione Meteorologica Mondiale {cite('3')} concordano: decenni di politiche
        insufficienti hanno reso inevitabile il superamento della soglia di +1,5 °C rispetto alla media preindustriale.
        La temperatura media globale si è attestata intorno a +1,47 °C nei primi nove mesi del 2026 e il dodicennio
        2015–2026 risulterà il più caldo mai misurato {cite('2, 3')}.
      </p>
      <p>
        Sul piano del diritto internazionale, questo passaggio certifica il mancato rispetto dell'obiettivo termico più
        ambizioso dell'Accordo di Parigi {cite('4')} e compromette alla radice l'attuazione dell'Obiettivo 13
        dell'Agenda 2030 {cite('5')}. La governance climatica globale entra così nell'era dell'overshoot, lo
        sforamento temporaneo o prolungato del limite di 1,5 °C. La priorità scientifica diventa limitare l'ampiezza e
        la durata del picco termico, uscire dal fossile e finanziare le perdite e i danni (Loss and Damage) già
        registrati nei territori {cite('2')}.
      </p>

      <h2 className={H2}>2. La doppia presidenza, le trattative energetiche bilaterali e il nodo italiano</h2>
      <p>
        Sulla carta, la COP31 partiva con regole precise: l'Accordo con il Paese ospitante, firmato a Bonn il 9 giugno
        2026, impegnava la Turchia a coprire le spese aggiuntive del trasferimento dei lavori ad Antalya, a garantire
        visti gratuiti e spazi per i Popoli Indigeni e ad escludere sponsor privi di integrità climatica{' '}
        {cite('6')}. Eppure, con oltre 90.000 partecipanti accreditati da 190 Paesi, il negoziato si è chiuso senza
        alcun accordo né sulla riduzione dei combustibili fossili né sulla finanza climatica {cite('1')}. A
        determinare lo stallo hanno contribuito due fattori strutturali.
      </p>
      <p>
        <strong>La sovrapposizione nella doppia presidenza.</strong> Per risolvere lo scontro su chi dovesse ospitare
        la Conferenza, i Paesi hanno adottato un compromesso inedito: la Turchia, con il ministro Murat Kurum, ha
        ospitato l'evento e detenuto la regia politica finale; l'Australia, con il ministro Chris Bowen, ha condotto le
        trattative tecniche. Nei fatti, la gestione politica del Paese ospitante ha prevalso sulla mediazione
        negoziale, rallentando la sintesi sui testi finali.
      </p>
      <p>
        <strong>Il peso delle trattative bilaterali sull'energia.</strong> Nelle ore decisive i capi di governo del G7
        erano quasi tutti assenti, con la sola eccezione del Regno Unito. Nello stesso momento Stati Uniti, Cina e
        Russia si riunivano a Shenzhen per discutere accordi bilaterali su sicurezza energetica e forniture di
        idrocarburi. Mentre il negoziato multilaterale dell'ONU faticava a trovare un accordo, le maggiori economie
        definivano le proprie strategie energetiche fuori dal perimetro climatico.
      </p>
      <p>
        Dentro questo quadro emerge l'asimmetria della presenza italiana. Il Ministero dell'Ambiente e della Sicurezza
        Energetica ha seguito i lavori tecnici e gli appuntamenti nel padiglione italiano {cite('7')}, ma la
        Presidenza del Consiglio non ha partecipato al vertice dei leader, mentre la manovra di bilancio riduceva gli
        stanziamenti per la transizione ecologica. La delegazione italiana includeva inoltre 50 rappresentanti
        riconducibili all'industria fossile e alle imprese energivore (tra cui ENI, Edison e Confindustria), quasi
        quanto i 55 delegati fossili italiani accreditati nelle tre COP precedenti messe insieme {cite('8')}.
      </p>

      <h2 className={H2}>3. L'industria fossile ad Antalya</h2>
      <p>
        Ad Antalya l'industria fossile non si è limitata a presenziare: ha ridisegnato dall'interno gli equilibri del
        vertice più affollato della storia. Gli accreditati nella Blue Zone erano 92.934 all'apertura (102.610 a fine
        lavori {cite('10')}), a fronte di 18.812 delegati governativi, gli unici con diritto di voto{' '}
        {cite('9')}. I 501 lobbisti diretti, legati a 103 grandi gruppi e associazioni di categoria{' '}
        {cite('8')}, equivalgono al 2,66% dei delegati statali (uno ogni 37,5 negoziatori) superando da soli le
        delegazioni ufficiali di intere nazioni vulnerabili alla crisi climatica come Nepal, Niger e Filippine{' '}
        {cite('11')} e quella del Regno Unito (255) {cite('9')}.
      </p>
      <p>
        A pesare è stata soprattutto la modalità di accesso: 253 di loro (il 50,5%) disponevano di badge governativi
        per entrare nelle aree riservate ai negoziati tra Stati, con 50 accreditati dall'Italia, 17 dalla Francia, 5
        dal Belgio e nessuno invece dalla Commissione Europea {cite('12')}. Gli altri sono entrati tramite
        associazioni di categoria (203) o come invitati diretti della presidenza turca {cite('8')}.
      </p>
      <p>
        A questo nucleo estrattivo si è affiancato il «cambio d'abito» tecnologico della cattura e stoccaggio del
        carbonio (CCS): impianti che intercettano la CO₂ dai camini di centrali o raffinerie prima che raggiunga
        l'atmosfera e la iniettano nel sottosuolo, spesso promossi dall'industria oil &amp; gas per legittimare la
        continuità dell'estrazione invece di sostituirla con le rinnovabili. Questa filiera ha schierato un record di
        700 lobbisti (+32% rispetto ai 531 della COP30), più dei 699 delegati ufficiali dei Paesi del G7{' '}
        {cite('13')}. Il dato proviene da un censimento separato, in parte sovrapposto ai 501, e va affiancato ai
        260 lobbisti di agroindustria intensiva, fertilizzanti petrolchimici e biocarburanti {cite('14')}. La
        pressione resta peraltro sottostimata: quasi un delegato governativo su cinque (19%, circa 3.574 persone) non ha
        dichiarato per chi lavora {cite('15')}.
      </p>
      <p>
        Alla sproporzione nei corridoi si è sommata l'asimmetria finanziaria. Erano presenti i vertici di 30 grandi
        banche che tra il 2021 e il 2025 hanno erogato oltre 2.200 miliardi di dollari all'industria fossile, più del
        PIL annuo di 175 Paesi {cite('8')}. Intanto i nuovi impegni pubblici di finanza climatica dei Paesi
        sviluppati crollavano del 70% {cite('9')} e sul tavolo dell'adattamento arrivavano appena 50 milioni di
        dollari {cite('16')}, a fronte di 120 miliardi richiesti dai Paesi in via di sviluppo {cite('9')}. Il
        risultato si è cristallizzato nella bozza dell'Antalya Pact del 19 novembre 2026: scomparso ogni riferimento
        all'uscita dai combustibili fossili {cite('11')}, esplicito il sostegno politico alla diffusione della CCS{' '}
        {cite('9')}.
      </p>

      <figure className="!mt-8">
        <figcaption className="mb-3 font-display text-lg font-semibold text-brand-900">
          I numeri salienti della lobby fossile alla COP31
        </figcaption>
        <div className="overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[40rem] border-collapse text-left text-sm leading-snug">
            <thead className="bg-brand-50 text-brand-900">
              <tr>
                <th scope="col" className="p-3 font-semibold">
                  Dimensione
                </th>
                <th scope="col" className="p-3 font-semibold">
                  Dato verificato
                </th>
                <th scope="col" className="p-3 font-semibold">
                  Dettaglio e peso comparativo
                </th>
              </tr>
            </thead>
            <tbody>
              {LOBBY_ROWS.map(([dim, dato, dettaglio, fonti]) => (
                <tr key={dim} className="border-t border-line align-top">
                  <th scope="row" className="p-3 font-semibold text-ink">
                    {dim}
                  </th>
                  <td className="p-3 font-medium whitespace-nowrap text-brand-700">{dato}</td>
                  <td className="p-3">
                    {dettaglio} {cite(fonti)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </figure>

      <h2 className={H2}>
        4. Dentro la bozza sull'Adattamento: quando il compromesso diplomatico rimuove l'evidenza scientifica
      </h2>
      <p>
        Per capire che cosa sia rimasto fuori dall'intesa di Antalya non servono le dichiarazioni dei ministri: bastano
        i testi negoziali ufficiali. Il caso più significativo è la bozza sull'Obiettivo Globale di Adattamento (Global
        Goal on Adaptation, GGA), il quadro con cui i Paesi stabiliscono come finanziare e misurare la difesa di città,
        raccolti, risorse idriche e popolazioni dagli impatti già in atto del riscaldamento globale {cite('17')}.
      </p>
      <p>
        Dal punto di vista climatico, adattarsi significa preparare i territori a condizioni ambientali già mutate. Le
        valutazioni dell'IPCC mostrano che ogni decimo di grado aggiuntivo amplifica in modo non lineare ondate di
        calore, siccità e precipitazioni estreme, facendo crescere i costi di protezione fino a veri limiti biofisici,
        oltre i quali l'adattamento diventa impossibile: la scomparsa dei ghiacciai montani o la salinizzazione delle
        falde costiere ne sono esempi {cite('18')}.
      </p>
      <p>
        Eppure, nelle ultime ore di trattativa, la bozza è stata ridotta da 38 opzioni iniziali, distribuite in 10
        paragrafi alternativi, a sole 5, recidendone l'ancoraggio alle evidenze climatiche e finanziarie{' '}
        {cite('17')}:
      </p>
      <ul className={UL}>
        <li>
          <strong>L'uscita di scena dei +1,5 °C.</strong> Sono scomparsi i riferimenti diretti al superamento della
          soglia. L'Alleanza dei Piccoli Stati Insulari (AOSIS) aveva chiesto di mettere a verbale che l'aumento delle
          temperature moltiplica i costi di difesa dei territori; di fronte all'opposizione dei Paesi produttori di
          idrocarburi, il passaggio è stato stralciato. I rapporti IPCC sono stati declassati da «migliore scienza
          disponibile» a uno dei possibili contributi tecnici, mentre l'overshoot è stato spostato nella dichiarazione
          politica finale come segnaposto privo di impegni operativi {cite('17')}.
        </li>
        <li>
          <strong>Il taglio delle garanzie finanziarie.</strong> È stato eliminato l'impegno vincolante a mobilitare 120
          miliardi di dollari l'anno entro il 2035 per l'adattamento nei Paesi in via di sviluppo {cite('17')}.
          Quella cifra avrebbe comunque coperto meno della metà di un fabbisogno stimato in circa 305 miliardi annui per
          difese costiere, sistemi di allerta precoce e filiere agricole resilienti {cite('2')}; senza nemmeno
          quell'obiettivo, la triplicazione dei fondi resta priva di copertura certa.
        </li>
        <li>
          <strong>L'indebolimento dei richiami su equità e diritti.</strong> Il principio delle Responsabilità Comuni ma
          Differenziate (chi ha generato la quota maggiore di emissioni storiche ha il dovere di sostenere chi ha
          inquinato meno ma subisce gli impatti più severi), insieme ai richiami a diritti umani, uguaglianza di genere e
          tutela di giovani e Popoli Indigeni, è stato ridotto a un rimando burocratico al paragrafo 10 della decisione
          di Belém dell'anno precedente {cite('19')}.
        </li>
      </ul>
      <p>
        È sopravvissuto soltanto il mandato a un gruppo di esperti tecnici per rendere operativi 59 indicatori di
        resilienza climatica entro la COP32 di Addis Abeba, nel novembre 2027 {cite('17')}. Ma senza risorse
        finanziarie garantite, misurare la vulnerabilità non basta a ridurla: i Paesi con amministrazioni più solide
        potranno monitorare i propri progressi, mentre le comunità più esposte continueranno ad affrontare
        l'accelerazione del clima senza strumenti economici per proteggersi.
      </p>

      <h2 className={H2}>
        5. Il «no» dell'Europa ai compromessi al ribasso: scienza, diritto e tutela degli ecosistemi oltre i fossili
      </h2>
      <p>
        Se i negoziati climatici continuano a bloccarsi sul nodo dei combustibili fossili, la ragione sta nella tenuta
        dell'architettura del sistema fossile: l'insieme integrato di infrastrutture estrattive, reti di trasporto,
        flussi finanziari, sussidi pubblici e regole commerciali costruito intorno a carbone, petrolio e gas negli
        ultimi due secoli. Finché la regola dell'unanimità consente ai Paesi produttori di esercitare un diritto di
        veto, i vertici faticano a trasformare gli annunci in piani vincolanti di uscita.
      </p>
      <p>
        La fisica del clima pone però una condizione semplice e non negoziabile: per contenere il riscaldamento entro
        +1,5 °C gran parte di petrolio, gas e carbone deve restare nel sottosuolo, a partire dalle aree in cui la
        massima ricchezza di biodiversità si sovrappone ai territori dei Popoli Indigeni. Le stime sono precise:
      </p>
      <ul className={UL}>
        <li>
          <strong>Riserve da lasciare sottoterra.</strong> Quasi il 60% delle riserve accertate di petrolio e gas e il
          90% di quelle di carbone non devono essere estratti entro il 2050 per avere almeno il 50% di probabilità di non
          superare +1,5 °C {cite('20, 18')}.
        </li>
        <li>
          <strong>Scarto energetico attuale.</strong> Nonostante il primo bilancio globale dell'Accordo di Parigi abbia
          riconosciuto la necessità di una transizione fuori dai combustibili fossili {cite('21')}, i piani dei
          governi prevedono di estrarre entro il 2030 oltre il doppio (+110%) degli idrocarburi compatibili con la
          soglia di +1,5 °C {cite('22')}.
        </li>
      </ul>
      <p>
        Di fronte al tentativo di cancellare ogni riferimento all'uscita dagli idrocarburi, l'Unione Europea, insieme ai
        Piccoli Stati Insulari e a una coalizione di Paesi latinoamericani e asiatici, ha scelto di non scendere a
        patti, respingendo una bozza che sarebbe stata un passo indietro rispetto agli impegni di Dubai 2023. Il
        Commissario europeo per il Clima Wopke Hoekstra ha dichiarato in plenaria di rifiutare «una decisione che non
        risponde alla scienza, rischia di ampliare il divario tra gli impegni globali e l'azione necessaria e non
        menziona nemmeno i combustibili fossili» {cite('23')}. Quel «no» netto ha impedito di legittimare un accordo
        vuoto: nessun compromesso diplomatico può ignorare le leggi della fisica.
      </p>
      <p>
        Al di fuori dell'unanimità bloccata delle COP, per dare concretezza alla giustizia climatica (climate justice)
        non esiste un'unica organizzazione né una regia centralizzata. Convergono piuttosto proposte diplomatiche,
        strumenti giuridici e buone pratiche ecosistemiche, lungo tre direttrici:
      </p>
      <ul className={UL}>
        <li>
          <strong>Il Trattato di non proliferazione dei combustibili fossili.</strong> Ispirato agli accordi che hanno
          fermato la proliferazione nucleare e messo al bando i gas responsabili del buco nell'ozono, il{' '}
          <em>Fossil Fuel Non-Proliferation Treaty</em> punta a bloccare l'apertura di nuovi giacimenti, programmare
          un'uscita equa da quelli esistenti e finanziare la riconversione {cite('24')}. Promosso dagli Stati
          insulari più minacciati dall'innalzamento degli oceani, con Tuvalu primo Paese ad aderire, affronta una
          questione di sopravvivenza fisica e integrità territoriale.
        </li>
        <li>
          <strong>La rotta di Santa Marta.</strong> Convocata nell'aprile 2026 in Colombia su iniziativa di Colombia e
          Paesi Bassi, la Prima Conferenza Internazionale per una Transizione Giusta fuori dai Combustibili Fossili ha
          riunito una coalizione di Paesi volenterosi attorno a pratiche operative finanziabili anche senza l'unanimità
          delle COP: tagliare i sussidi fossili, riorientare i capitali verso le rinnovabili, proteggere lavoratori e
          comunità nella riconversione.
        </li>
        <li>
          <strong>Popoli Indigeni, Diritti della Natura e tutela degli ecosistemi.</strong> Lasciare il petrolio nel
          sottosuolo delle foreste primarie e dei bacini idrografici più fragili significa difendere i Popoli Indigeni,
          custodi insostituibili della biodiversità e delle culture locali. Parallelamente, i pareri delle corti
          internazionali {cite('25')}, le norme europee sul ripristino degli ecosistemi degradati {cite('26')} e
          il riconoscimento giuridico dei Diritti della Natura (già sancito in Ecuador, Nuova Zelanda, Colombia e Panama)
          riconoscono gli ecosistemi come soggetti titolari del diritto a esistere e rigenerarsi.
        </li>
      </ul>
      <p>
        Non siamo ancora davanti a una soluzione definitiva, ma a buone pratiche già applicabili: togliere i sussidi
        pubblici ai combustibili fossili per finanziare le rinnovabili, sostenere economicamente chi sceglie di lasciare
        gli idrocarburi nel sottosuolo per proteggere le foreste, far rispettare le leggi che impongono il ripristino di
        fiumi, suoli e zone umide. Scelte misurabili che riportano le politiche energetiche dentro i limiti della natura
        e dei diritti umani.
      </p>

      <h2 className={H2}>6. Verso la COP32 di Addis Abeba</h2>
      <p>
        Il bilancio di Antalya consegna una lezione netta: la diplomazia basata sull'unanimità può rinviare un'intesa
        politica, ma non può alterare le leggi del clima. Come ha osservato il giornalista ambientale Ferdinando Cotugno
        su <em>Domani</em> e <em>Areale</em>, il modello del consenso mostra oggi tutti i suoi limiti ma resta uno
        spazio insostituibile per i Paesi più vulnerabili. In questo senso, la scelta dell'Unione Europea, dei Paesi
        meno sviluppati (LDC), delle Isole Marshall e di Panama di respingere un testo privo di riferimenti ai
        combustibili fossili ha significato «far saltare il multilateralismo per provare a salvare il multilateralismo»{' '}
        {cite('27')}. Rompere l'inerzia dei compromessi al ribasso non equivale ad abbandonare il dialogo globale, ma
        a renderlo più vicino alla realtà scientifica.
      </p>
      <p>
        Con lo sguardo rivolto alla COP32 di Addis Abeba, in un continente che genera meno del 4% delle emissioni
        globali pur subendo tra gli impatti più severi al mondo {cite('28')}, superare lo stallo richiederà tre
        passaggi concreti:
      </p>
      <ul className={UL}>
        <li>
          <strong>Affiancare al negoziato globale coalizioni operative.</strong> Senza rinunciare al quadro ONU, occorre
          consolidare alleanze tra Paesi pronti ad accelerare sulle rinnovabili, seguire la rotta di Santa Marta e del{' '}
          <em>Fossil Fuel Non-Proliferation Treaty</em>, fermare i nuovi giacimenti e ridurre i sussidi alle fonti
          fossili.
        </li>
        <li>
          <strong>Orientare i finanziamenti verso la transizione e la tutela degli ecosistemi.</strong> La giustizia
          climatica richiede risorse stabili, che non aggravino il debito dei Paesi più vulnerabili, per sostenere lo
          sviluppo pulito, valorizzare il ruolo dei Popoli Indigeni nella protezione delle foreste e rendere sostenibile
          la scelta di lasciare petrolio e gas nel sottosuolo.
        </li>
        <li>
          <strong>Mettere le città al centro di adattamento e decarbonizzazione.</strong> Le aree urbane generano circa
          il 70% delle emissioni globali di CO₂ e, per l'effetto isola di calore e l'impermeabilizzazione dei suoli,
          amplificano l'impatto di ondate di calore ed eventi meteorologici estremi su oltre metà della popolazione
          mondiale {cite('29')}. Servono forestazione urbana, mobilità elettrica, edifici efficienti e infrastrutture
          verdi drenanti, per ridurre le emissioni e proteggere direttamente la salute delle persone.
        </li>
      </ul>
      <p>
        La credibilità delle prossime conferenze dovrà inoltre misurarsi su risultati ecologici verificabili: il calo
        effettivo delle estrazioni fossili e l'aumento delle superfici di foreste, suoli e bacini idrografici tutelati e
        ripristinati.
      </p>
      <p>
        Ad Addis Abeba la diplomazia del clima difficilmente potrà ancora eludere il nodo dei combustibili fossili, e
        potrebbe aprirsi lo spazio per un multilateralismo più realista e cooperativo. Condividere tecnologie pulite,
        finanziamenti equi e strumenti normativi avanzati, come gli obiettivi climatici europei {cite('30')}, in un
        partenariato paritario tra Unione Africana, Unione Europea, Piccoli Stati Insulari, Paesi latinoamericani e
        amministrazioni locali permetterebbe di tradurre gli impegni in sicurezza ecologica e di avvicinarsi a una
        giustizia climatica e sociale condivisa.
      </p>
    </>
  ),
  references: [
    'UNFCCC, conclusione dei lavori della COP31, 22 novembre 2026.',
    <>
      UNEP, <em>Emissions Gap Report 2026: The Point of Return</em>, 21 ottobre 2026.
    </>,
    <>
      WMO, <em>State of the Climate Update for COP31</em>, 9 novembre 2026.
    </>,
    'UNFCCC, Accordo di Parigi, 2015, art. 2.1.a.',
    'ONU, Agenda 2030, Risoluzione A/RES/70/1, 2015.',
    <>
      UNFCCC e Governo della Repubblica di Turchia, <em>Host Country Agreement</em>, 9 giugno 2026.
    </>,
    'MASE, novembre 2026.',
    'Kick Big Polluters Out (KBPO), novembre 2026.',
    'Carbon Brief, analisi sulla COP31.',
    'Türkiye Today, copertura della COP31.',
    'The Guardian, copertura della COP31.',
    'Corporate Europe Observatory, analisi sulla COP31.',
    <>
      CIEL, <em>Record 700 Carbon Capture Lobbyists Secured Access to COP31 Climate Talks</em> (ripreso da The
      Guardian ed Environmental Protection).
    </>,
    'DeSmog, analisi sulla COP31.',
    'Transparency International; Down To Earth, analisi sulla COP31.',
    'Adaptation Fund, COP31.',
    <>
      UNFCCC, <em>Draft GGA Text</em>, Documento 10000363, novembre 2026.
    </>,
    <>
      IPCC, <em>Sixth Assessment Report – Synthesis Report</em>, 2023.
    </>,
    'UNFCCC, Decisione 12/CMA.7, 2025.',
    <>
      Welsby et al., <em>Nature</em>, 2021.
    </>,
    'UNFCCC, Decisione 1/CMA.5, 2023, par. 28.',
    <>
      UNEP, <em>Production Gap Report</em>.
    </>,
    'Commissione Europea / UNFCCC, 22 novembre 2026.',
    'Fossil Fuel Non-Proliferation Treaty Initiative.',
    'ONU, Risoluzione A/RES/77/276, 2023.',
    'Unione Europea, Regolamento (UE) 2024/1991.',
    <>
      F. Cotugno, <em>Domani</em> / <em>Areale</em>, novembre 2026.
    </>,
    <>
      WMO, <em>State of the Climate in Africa</em>.
    </>,
    <>
      IPCC, <em>AR6 – Working Group II e III</em>; UNEP, <em>Cities and Climate Change</em>.
    </>,
    'Unione Europea, Regolamento (UE) 2026/667.',
  ].map((ref, i) => (
    <Fragment key={i}>
      <span className="font-semibold text-ink">[{i + 1}]</span> {ref}
    </Fragment>
  )),
};
