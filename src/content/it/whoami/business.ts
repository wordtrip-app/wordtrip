import { card, cards } from './helpers.ts'

// 🕵️ Chi sono? · Negócios e finanças: words of companies, banks and money. Ids are stable.

export const BUSINESS = cards('business', [
  card('invoice', 'Fattura', 'fatura, nota fiscal', ['Fatture'], `
    In Italia dal 2019 sono quasi sempre elettronica.
    Nel dialetto di molte zone del Sud, sono anche una magia cattiva.
    Ho un numero progressivo che ricomincia ogni anno.
    Alcuni ti offrono uno sconto per non farmi.
    Indico anche l'IVA.
    Il cliente mi paga spesso a sessanta giorni.
    Porto la partita IVA di due aziende.
    Dico che cosa hai comprato e quanto devi.
    Il fornitore mi manda dopo il lavoro.
    Sono un documento da pagare.`),
  card('mortgage', 'Mutuo', 'financiamento imobiliário', ['Mutuo casa'], `
    Il mio nome, come aggettivo, vuol dire reciproco.
    Posso avere un tasso fisso o variabile.
    Il notaio è presente quando nasco.
    Una crisi mondiale, nel 2008, è cominciata con me.
    Duro venti o trent'anni.
    Le giovani coppie mi temono e mi desiderano.
    Se non mi paghi, perdi le mura.
    Ti chiedo una rata ogni mese.
    La banca mi dà dopo mille documenti.
    Servo per comprare casa.`),
  card('budget', 'Bilancio', 'orçamento, balanço', ['Budget', 'Bilancio preventivo'], `
    Il mio nome viene dalla bilancia.
    A fine anno si fa anche quello della propria vita.
    In Parlamento mi discutono ogni autunno.
    Posso essere preventivo o consuntivo.
    Le aziende mi devono pubblicare una volta all'anno.
    Ho due colonne che devono andare d'accordo.
    Se sono in rosso, è un brutto segno.
    In famiglia mi fanno su un quaderno o su un foglio elettronico.
    Chi mi trucca rischia la prigione.
    Metto insieme le entrate e le uscite.`),
  card('profit', 'Profitto', 'lucro', ['Utile', 'Guadagno'], `
    Marx non mi amava per niente.
    Chi approfitta porta il mio nome dentro il verbo.
    A scuola il mio nome indica i progressi di un alunno.
    Le associazioni di volontari non mi cercano.
    Gli azionisti chiedono di me per prima cosa.
    Posso essere lordo o netto.
    Il contrario di me è la perdita.
    Un'azienda senza di me non dura.
    Compri a cinque e vendi a dieci: eccomi!
    Sono quello che resta dopo tutte le spese.`),
  card('salary', 'Stipendio', 'salário', ['Salario', 'Paga'], `
    Un mio cugino prende il nome dal sale dei soldati romani.
    In Italia, a dicembre, arrivo due volte.
    Quello del vicino sembra sempre più alto.
    Finisco prima del mese.
    Ne parli con il capo, con il cuore che batte.
    Sul mio foglio il lordo e il netto non si somigliano.
    Arrivo il ventisette, dicono molti italiani.
    Con me paghi l'affitto e la spesa.
    Il datore di lavoro mi versa sul tuo conto.
    Sono i soldi che guadagni ogni mese.`),
  card('tax', 'Tassa', 'imposto, taxa', ['Imposta', 'Tasse', 'Imposte'], `
    L'imperatore Vespasiano ne mise una sulla pipì.
    Robin Hood litigava con chi mi raccoglieva.
    Franklin mi mise accanto alla morte: due cose certe.
    In Italia, ne esiste una anche per la spazzatura.
    I turisti ne pagano una in albergo.
    Chi guadagna di più, di solito, ne paga di più.
    Gli evasori mi evitano.
    Lo Stato mi vuole entro una data precisa.
    Con me si costruiscono scuole e ospedali.
    Nessuno mi paga con il sorriso.`),
  card('loan', 'Prestito', 'empréstimo', ['Prestiti'], `
    In biblioteca funziono gratis.
    Nel calcio, un giocatore può andare in un'altra squadra grazie a me.
    Il Mercante di Venezia mi concesse in cambio di carne.
    Un amico che mi chiede può perdere un amico.
    Cosimo de' Medici è diventato ricco con me.
    Prima di darmi, qualcuno guarda la tua busta paga.
    Devo tornare indietro, un po' più grande.
    Mi puoi restituire a rate.
    La banca mi concede o mi rifiuta.
    Ti do soldi oggi, li ridai domani.`),
  card('interest', 'Interesse', 'juros; também interesse', ['Interessi'], `
    Sono anche quello che provi per un hobby.
    La Chiesa, nel Medioevo, mi chiamava peccato.
    Dante mette all'inferno chi mi chiedeva troppo alto.
    Quando sono composto, cresco come una palla di neve.
    La banca centrale mi alza e mi abbassa.
    Se esagero, divento usura.
    Lavoro anche mentre dormi.
    Mi misuri in percentuale.
    Sulla carta di credito in ritardo faccio molto male.
    Sono il prezzo del denaro prestato.`),
  card('stock-market', 'Borsa', 'bolsa de valores (e também bolsa)', ['Borsa valori'], `
    Il mio nome viene, forse, da una famiglia di Bruges.
    Ho lo stesso nome di un oggetto che si porta a mano.
    A Milano, davanti alla mia sede, c'è un dito medio di marmo.
    Nel 1929 ho fatto piangere il mondo.
    Un toro e un orso sono i miei animali.
    Il fine settimana riposo.
    Una sola notizia mi fa crollare.
    In un film, un lupo si arricchisce con me.
    Salgo e scendo tutto il giorno.
    Qui si comprano e si vendono azioni.`),
  card('dividend', 'Dividendo', 'dividendo', ['Dividendi'], `
    In matematica sono il numero che viene diviso.
    Alcune aziende tecnologiche non mi hanno pagato per anni.
    L'assemblea decide se esisto.
    Chi mi ama cerca aziende vecchie e solide.
    Arrivo di solito in primavera, in Italia.
    Se l'azienda va male, sparisco.
    Il giorno che mi stacco, il titolo scende.
    Più azioni hai, più ricevi di me.
    C'è chi sogna di vivere solo grazie a me.
    Sono la parte di utile che va agli azionisti.`),
  card('inflation', 'Inflazione', 'inflação', [], `
    Il mio nome viene dal verbo gonfiare.
    In Germania, nel 1923, mi trasportavano con la carriola.
    In Brasile, prima del 1994, cambiavo i prezzi ogni giorno.
    Un poco di me fa bene, dicono gli economisti.
    Sono una tassa che nessuno ha votato.
    Mangio i risparmi sotto il materasso.
    L'Istat mi misura con un paniere.
    Il nonno mi spiega dicendo quanto costava un gelato.
    Quando corro, lo stipendio vale meno.
    Con me i prezzi salgono.`),
  card('bankruptcy', 'Fallimento', 'falência', ['Bancarotta'], `
    Il mio sinonimo viene da un banco rotto nelle piazze italiane.
    Nella vita, dicono, insegno più del successo.
    Nel 2003 ho colpito una famosa azienda di latte di Parma.
    Un giudice mi dichiara.
    Dopo di me, un curatore vende tutto.
    I dipendenti mi temono.
    I fornitori non vedranno più i loro soldi.
    Lehman Brothers mi conosce dal 2008.
    Troppi debiti portano a me.
    Sono la fine di un'azienda che non può pagare.`),
  card('strike', 'Sciopero', 'greve', [], `
    In Italia mi annunciano spesso di venerdì.
    La Costituzione italiana mi riconosce all'articolo quaranta.
    C'è anche quello della fame.
    A Roma, gli antichi plebei salirono su un monte per farmi.
    I treni garantiti circolano anche quando ci sono io.
    Porto in piazza fischietti e bandiere.
    I turisti mi scoprono in stazione.
    Il sindacato mi proclama.
    Chi mi fa, quel giorno non è pagato.
    I lavoratori si fermano per protesta.`),
  card('branch', 'Filiale', 'filial, agência', ['Succursale', 'Agenzia'], `
    Il mio nome fa pensare all'amore di un figlio.
    La mia sede madre sta in un'altra città.
    Il mio direttore obbedisce a un altro direttore.
    In aeroporto sono piccola, in centro sono elegante.
    Le banche ne stanno chiudendo molte.
    Internet mi ruba i clienti.
    Ho lo stesso logo di tutte le altre.
    Apro in un quartiere nuovo se gli affari vanno bene.
    Il bancomat è spesso fuori dalla mia porta.
    Sono un ufficio locale di una grande azienda.`),
  card('receipt', 'Ricevuta', 'recibo, comprovante', ['Scontrino', 'Ricevute'], `
    Un mio parente di carta termica sbiadisce in pochi mesi.
    In Italia, uscendo dal negozio senza, un tempo rischiavi una multa.
    Una lotteria italiana faceva giocare con me.
    Ti chiedono di me se vuoi cambiare la taglia.
    Finisco in fondo alla borsa.
    Il commercialista mi vuole tutte in ordine.
    La raccomandata ne ha una di ritorno.
    Oggi arrivo spesso per e-mail.
    Il tassista mi scrive a mano.
    Sono la prova che hai pagato.`),
  card('refund', 'Rimborso', 'reembolso', ['Rimborsi'], `
    Le compagnie aeree mi promettono con molta calma.
    In azienda mi chiedi dopo un viaggio, con le ricevute.
    Se il concerto è annullato, mi aspetti.
    A volte ti danno un buono al posto mio.
    Devi compilare un modulo per avermi.
    Se il treno arriva con molto ritardo, mi puoi chiedere.
    Il fisco mi manda a chi ha pagato troppo.
    Posso essere totale o parziale.
    Arrivo entro quattordici giorni, se cambi idea online.
    Sono i tuoi soldi che tornano.`),
  card('discount', 'Sconto', 'desconto', ['Sconti', 'Ribasso'], `
    In prigione, sono di pena.
    Al mercato mi chiedi con un sorriso.
    Gli studenti e gli anziani mi hanno al cinema.
    Novembre ha un venerdì tutto mio.
    A gennaio e a luglio, in Italia, riempio le vetrine.
    Qualche negozio alza il prezzo prima di darmi.
    Un codice di lettere e numeri mi fa apparire.
    Ho davanti un segno meno e dietro un per cento.
    Con me compri due e paghi uno.
    Abbasso il prezzo.`),
  card('contract', 'Contratto', 'contrato', ['Contratti'], `
    Rousseau ne scrisse uno sociale.
    A Faust ne propose uno il diavolo.
    Quello di matrimonio non è molto romantico.
    Posso essere a tempo determinato o indeterminato.
    Ho clausole scritte in piccolo.
    Una stretta di mano, una volta, bastava al mio posto.
    Un calciatore mi rinnova prima di giugno.
    Il notaio e l'avvocato mi conoscono bene.
    Ti chiedo una firma su ogni pagina.
    Sono un accordo scritto tra due parti.`),
  card('insurance', 'Assicurazione', 'seguro', ['Polizza'], `
    I mercanti di Genova mi usavano già nel Trecento.
    Le gambe di qualche attrice ne avevano una.
    Per la macchina sono obbligatoria.
    Un perito viene prima che io paghi.
    A Napoli costo di più.
    Un giallo spesso comincia con me e un marito ricco.
    Ho un premio, ma lo paghi tu.
    Speri di non avere mai bisogno di me.
    Esisto per la casa, per il viaggio e per la vita.
    Ti pago i danni in caso di incidente.`),
  card('pension', 'Pensione', 'aposentadoria; também pousada', ['Pensioni'], `
    Con lo stesso nome sono anche un piccolo albergo.
    Bismarck mi inventò per i tedeschi.
    In Francia, quando mi toccano, scoppiano le proteste.
    L'INPS mi paga ogni mese.
    I giovani dicono che non mi vedranno mai.
    Il mio giorno, si va alle poste.
    I miei fan guardano i cantieri con le mani dietro la schiena.
    Con me, la sveglia non suona più.
    Arrivo dopo quarant'anni di lavoro.
    Nonno mi riceve perché non lavora più.`),
  card('revenue', 'Fatturato', 'faturamento, receita', ['Ricavi', "Giro d'affari"], `
    Il mio nome somiglia a un documento da pagare.
    Si può essere enormi grazie a me e perdere lo stesso.
    I giornali mi usano per fare la classifica delle aziende.
    A Natale, per i negozi di giocattoli, faccio un salto.
    Non devi confondermi con l'utile.
    I venditori hanno un obiettivo che si misura con me.
    Il capo vuole che io cresca del dieci per cento.
    Mi leggi nella prima riga del conto economico.
    Si calcola prima di togliere le spese.
    Sono la somma di tutte le vendite di un anno.`),
  card('investor', 'Investitore', 'investidor', ['Investitrice'], `
    Warren Buffett è il più famoso di noi.
    In un programma televisivo, dico "per questo motivo, io sono fuori".
    Non metto tutte le uova nello stesso paniere.
    In Italia, mi piace molto il mattone.
    Alcuni di noi hanno le ali di un angelo.
    Leggo i grafici a colazione.
    Compro quando gli altri hanno paura.
    Le start-up mi cercano con una presentazione.
    Accetto un rischio per guadagnare di più.
    Metto i miei soldi in un'azienda.`),
  card('credit-card', 'Carta di credito', 'cartão de crédito', [], `
    La prima, dice la storia, è nata per una cena senza portafoglio.
    Ho un codice segreto che scrivi con la mano sopra.
    In viaggio, l'hotel mi vuole come garanzia.
    Tre numeri dietro servono per lo shopping online.
    Con me spendi oggi e piangi il mese dopo.
    Oggi mi nascondo anche dentro il telefono.
    Basta avvicinarmi, senza toccare.
    Ho un microchip dorato.
    Se mi rubano, chiami subito la banca.
    Sono un rettangolo di plastica che paga.`),
  card('savings', 'Risparmi', 'poupança, economias', ['Risparmio'], `
    Il trentuno ottobre abbiamo una giornata mondiale.
    Gli italiani sono famosi perché ci amano.
    La formica ci conosce, la cicala no.
    I nonni ci nascondevano sotto il materasso.
    Buoni postali e libretti sono la nostra casa.
    L'inflazione ci mangia piano piano.
    Servono anni per farci crescere e un giorno per finirci.
    Un maialino di ceramica ci custodisce.
    Aiutiamo nei momenti difficili.
    Siamo i soldi che metti da parte.`),
  card('debt', 'Debito', 'dívida', ['Debiti'], `
    Nel Padre nostro latino, chiediamo che ci sia rimesso.
    Un Lannister in televisione mi paga sempre.
    Mozart e Balzac ne avevano tanti.
    Quello pubblico italiano supera i duemila miliardi.
    A scuola, un'insufficienza me ne lascia uno.
    Gli amici mi ricordano con imbarazzo.
    Il mio opposto è il credito.
    Se non mi paghi, arrivano lettere sempre meno gentili.
    Cresco con gli interessi.
    Sono quello che devi restituire.`),
  card('merger', 'Fusione', 'fusão', [], `
    Nella fisica, faccio brillare il sole.
    In cucina, trasformo il formaggio.
    Fiat e Peugeot mi hanno fatta nel 2021.
    Dopo di me, spesso ci sono due direttori per un posto.
    L'antitrust mi controlla.
    Porto un nome nuovo o un trattino.
    I dipendenti leggono la notizia con preoccupazione.
    Non sono un'acquisizione, ma ci somigliamo.
    Uno più uno, con me, fa uno.
    Due aziende diventano una sola.`),
  card('auction', 'Asta', 'leilão', ['Aste', "Vendita all'asta"], `
    Nell'antica Roma, una lancia piantata a terra dava inizio a me.
    Il mio nome è anche il palo della bandiera.
    Un quadro di Banksy si è distrutto durante una di noi.
    Un attimo prima della fine, qualcuno rilancia.
    Chi si gratta il naso rischia di comprare un vaso.
    Sotheby's e Christie's vivono grazie a me.
    Il fantacalcio comincia con me.
    Il martelletto batte tre volte.
    Uno, due, tre... aggiudicato!
    Vince chi offre di più.`),
  card('start-up', 'Start-up', 'startup', ['Startup'], `
    In Italia ho un registro speciale, se sono innovativa.
    Il mio unicorno vale un miliardo.
    Bevo molto caffè e cambio idea ogni mese.
    Nove su dieci di noi non ce la fanno, si dice.
    Il mio ufficio ha un tavolo da ping-pong.
    La Silicon Valley è il mio paradiso.
    Dico "pivot", "pitch" e "scalare".
    Si racconta che sono nata in un garage.
    Cerco un investitore che creda in me.
    Sono un'azienda giovane con un'idea nuova.`),
  card('trade-union', 'Sindacato', 'sindicato', ['Sindacati'], `
    Giuseppe Di Vittorio, bracciante, ne guidò uno.
    In Polonia, uno di noi ha cambiato la storia da un cantiere navale.
    In Italia sono tre i più grandi, con sigle di quattro o tre lettere.
    Il primo maggio organizzo un concerto a Roma.
    Il padrone non mi invita a cena.
    Ho iscritti e una tessera.
    Tratto per ore a un tavolo.
    Firmo il contratto collettivo.
    Quando dico basta, le fabbriche si fermano.
    Difendo i diritti dei lavoratori.`),
  card('franchise', 'Franchising', 'franquia', [], `
    Il mio nome è inglese, ma in Italia mi usano tutti.
    Benetton è cresciuta nel mondo con un modello simile al mio.
    Il manuale spiega anche come salutare il cliente.
    Paghi per usare un nome già famoso.
    Non puoi cambiare il colore delle pareti.
    Se un negozio fa una brutta figura, soffrono tutti.
    La casa madre mi controlla con visite a sorpresa.
    Ti vendo una ricetta già pronta per aprire un'attività.
    McDonald's mi usa in quasi tutto il pianeta.
    Stesso marchio, stessi prodotti, ma tanti proprietari.`),
])
