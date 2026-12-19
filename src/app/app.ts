import { AfterViewInit, Component, ElementRef, OnDestroy, computed, inject, signal } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

interface Piatto { nome: string; testo: string; foto: string; alt: string; tag: string; }
interface Foto { src: string; alt: string; didascalia: string; }
interface Scelta { nome: string; colore: string; }
interface Passo { id: string; titolo: string; max: number; opzioni: Scelta[]; }

const TEL = '349 119 2698';
const TEL_HREF = 'tel:+393491192698';
const WA = 'https://wa.me/393491192698';
const MAPS = 'https://www.google.com/maps/search/?api=1&query=IRA+Pok%C3%A8+Via+Emilio+Merone+40+Sant%27Anastasia';
const IG = 'https://www.instagram.com/ira_poke/';

@Component({
  selector: 'app-root',
  template: `
<div class="avviso">Anteprima di proposta, non è il sito ufficiale di IRA Pokè. I dati segnati <em>da verificare</em> vanno confermati.</div>

<header class="nav">
  <a class="marchio" href="#top" aria-label="IRA Pokè, torna su">
    <img src="logo.png" alt="" width="42" height="42">
    <span>IRA <b>Pokè</b></span>
  </a>
  <nav aria-label="Sezioni">
    <a href="#componi">Componi</a>
    <a href="#menu">Il menu</a>
    <a href="#degustazione">Degustazione</a>
    <a href="#vibes">Vibes</a>
    <a href="#dove">Dove siamo</a>
  </nav>
  <a class="btn piccolo magnete" [href]="wa" target="_blank" rel="noopener">Ordina</a>
</header>

<main id="top">
  <!-- HERO -->
  <section class="hero">
    <svg class="palma p1" viewBox="0 0 200 200" aria-hidden="true"><use href="#palma"/></svg>
    <svg class="palma p2" viewBox="0 0 200 200" aria-hidden="true"><use href="#palma"/></svg>
    <div class="hero-testo">
      <p class="occhiello"><span class="pallino"></span> Pokeria a Sant'Anastasia</p>
      <h1 class="titolo">
        <span class="riga"><span class="w">Pokè</span></span>
        <span class="riga"><span class="w">come</span> <span class="w serif">vuoi</span></span>
        <span class="riga"><span class="w fucsia">tu.</span></span>
      </h1>
      <p class="sotto">Sano, gustoso e anche <b>fit</b>. Scegli base, proteina e topping: la tua bowl la componi tu, noi la prepariamo al momento.</p>
      <div class="azioni">
        <a class="btn magnete" [href]="wa" target="_blank" rel="noopener">
          <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#wa"/></svg> Fame? Ordina qui
        </a>
        <a class="btn vuoto magnete" href="#componi">Componi la tua pokè</a>
      </div>
      <ul class="numeri">
        <li><b class="conta" data-to="976">976</b><span>amici su Instagram</span></li>
        <li><b>4</b><span>portate di degustazione</span></li>
        <li><b>14,90<small>€</small></b><span>il menu degustazione</span></li>
      </ul>
    </div>
    <div class="hero-foto">
      <div class="disco" aria-hidden="true"></div>
      <div class="bowl"><img src="poke.jpg" alt="Pokè con salmone, edamame, cavolo viola e alghe in una ciotola a scacchi bianchi e neri" width="411" height="491"></div>
      <div class="timbro" aria-hidden="true">
        <svg viewBox="0 0 160 160"><defs><path id="giro" d="M80 80 m-62 0 a62 62 0 1 1 124 0 a62 62 0 1 1 -124 0"/></defs>
          <text><textPath href="#giro">STAY FIT · STAY IRA · POKÈ COME VUOI TU · </textPath></text></svg>
        <img src="logo.png" alt="">
      </div>
      <figure class="polaroid"><img src="gamberi.jpg" alt="Gamberi in tempura con salsa teriyaki e maionese" width="412" height="471"><figcaption>gamberi tempura</figcaption></figure>
      @for (c of coriandoli; track $index) {
        <i class="coriandolo" aria-hidden="true" [style.left.%]="c.x" [style.top.%]="c.y" [style.background]="c.c" [style.width.px]="c.s" [style.height.px]="c.s" [class.tondo]="c.t"></i>
      }
    </div>
  </section>

  <div class="nastro" aria-hidden="true">
    <div class="scorre">
      @for (r of [0, 1]; track r) {
        @for (p of parole; track p) { <span>{{ p }}</span><i class="stella">✦</i> }
      }
    </div>
  </div>

  <!-- COMPONI -->
  <section class="componi" id="componi">
    <header class="intesta rivela">
      <p class="script">versione sì o no?</p>
      <h2>Componi la tua pokè, <em>poi ce la mandi</em> su WhatsApp.</h2>
      <p>Una prova di come potrebbe funzionare l'ordine dal sito. Ingredienti di esempio, l'elenco vero e i prezzi sono <span class="dv">da verificare</span>.</p>
    </header>
    <div class="banco-ordine">
      <div class="passi">
        @for (p of passi; track p.id) {
          <fieldset class="passo rivela">
            <legend>{{ p.titolo }} <small>{{ p.max === 1 ? 'scegline una' : 'fino a ' + p.max }}</small></legend>
            <div class="chips">
              @for (o of p.opzioni; track o.nome) {
                <button type="button" class="chip" [class.on]="scelto(p.id, o.nome)" [attr.aria-pressed]="scelto(p.id, o.nome)"
                        (click)="scegli(p, o.nome)"><i [style.background]="o.colore"></i>{{ o.nome }}</button>
              }
            </div>
          </fieldset>
        }
      </div>
      <aside class="anteprima rivela" aria-live="polite">
        <div class="ciotola">
          <svg viewBox="0 0 240 240" aria-hidden="true">
            <circle cx="120" cy="120" r="112" class="bordo"/>
            <circle cx="120" cy="120" r="92" class="fondo"/>
            @for (f of fette(); track f.k) {
              <path [attr.d]="f.d" [attr.fill]="f.c" class="fetta"/>
            }
            <circle cx="120" cy="120" r="26" class="centro"/>
          </svg>
        </div>
        <h3>La tua bowl</h3>
        @if (riepilogo().length) {
          <ul class="riepilogo">
            @for (r of riepilogo(); track r) { <li>{{ r }}</li> }
          </ul>
        } @else {
          <p class="vuota">Tocca gli ingredienti per riempire la ciotola.</p>
        }
        <a class="btn magnete" [href]="waOrdine()" target="_blank" rel="noopener">
          <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#wa"/></svg> Invia l'ordine
        </a>
      </aside>
    </div>
  </section>

  <!-- MENU -->
  <section class="menu" id="menu">
    <header class="intesta rivela">
      <p class="script">dal nostro menù</p>
      <h2>Non solo pokè: <em>street food</em> giapponese e brunch.</h2>
      <p>Piatti visti sul nostro Instagram. Menu completo e prezzi <span class="dv">da verificare</span>.</p>
    </header>
    <div class="griglia">
      @for (p of piatti; track p.nome; let i = $index) {
        <article class="carta rivela" [style.--i]="i % 3">
          <div class="foto"><img [src]="p.foto" [alt]="p.alt" loading="lazy" width="411" height="471"><span class="tag">{{ p.tag }}</span></div>
          <div class="carta-testo">
            <h3>{{ p.nome }}</h3>
            <p>{{ p.testo }}</p>
          </div>
        </article>
      }
    </div>
  </section>

  <!-- DEGUSTAZIONE -->
  <section class="degustazione" id="degustazione">
    <div class="deg-testo rivela">
      <p class="script chiaro">a tempo limitato</p>
      <h2>Menu degustazione<br><span class="prezzo">4 portate a <b class="conta-prezzo">14,90</b> €</span></h2>
      <p>Un percorso di degustazione che celebra la qualità degli ingredienti e la cura di ogni preparazione, dalla freschezza delle materie prime all'equilibrio dei sapori.</p>
      <ol class="portate">
        @for (p of portate; track p; let i = $index) {
          <li><span>{{ i + 1 }}</span>{{ p }}</li>
        }
      </ol>
      <p class="nota">Composizione delle portate e durata della promo <span class="dv chiaro">da verificare</span>.</p>
      <a class="btn rosa magnete" [href]="wa" target="_blank" rel="noopener">Prenota il tavolo</a>
    </div>
    <div class="deg-foto">
      <div class="tondo rivela" style="--i:1"><img src="tavola.jpg" alt="Tavola con gamberi tempura, takoyaki, alghe wakame e pollo fritto tra foglie di palma" loading="lazy"></div>
      <div class="tondo piccolo rivela" style="--i:2"><img src="katsu.jpg" alt="Sandwich katsu con salsa tonkatsu" loading="lazy"></div>
    </div>
  </section>

  <!-- NATALE -->
  <section class="natale" aria-labelledby="natale-t">
    <div class="regalo rivela">
      <svg viewBox="0 0 120 120" aria-hidden="true" class="pacco">
        <rect x="14" y="48" width="92" height="62" rx="6"/><rect x="8" y="34" width="104" height="20" rx="5"/>
        <rect x="54" y="34" width="12" height="76" class="nastrino"/>
        <path class="fiocco" d="M60 34 C40 6 18 22 34 34 Z M60 34 C80 6 102 22 86 34 Z"/>
      </svg>
    </div>
    <div class="natale-testo rivela" style="--i:1">
      <p class="script">questo Natale</p>
      <h2 id="natale-t">Il regalo <em>te lo facciamo noi!</em></h2>
      <p>Con l'acquisto di una pokè la bibita è in omaggio. Promo valida fino al 6 gennaio, solo al tavolo, solo bibite analcoliche.</p>
    </div>
    <img class="natale-foto rivela" style="--i:2" src="natale.jpg" alt="Grafica della promo di Natale: pokè e bibita in omaggio" loading="lazy">
  </section>

  <!-- CITAZIONE -->
  <section class="citazione" aria-label="Il nostro motto">
    <p class="frase">
      @for (w of frase; track $index) { <span class="fw" [class.verde]="w.v">{{ w.t }} </span> }
    </p>
    <p class="firma">e se l'asta per la pokè arriva a 20 €, la vinci tu.</p>
  </section>

  <!-- VIBES -->
  <section class="vibes" id="vibes">
    <div class="vibes-intesta rivela">
      <p class="script">vibes</p>
      <h2>Pareti rosa, divanetti verdi e tanta gente che ride.</h2>
      <p>Foto prese dal profilo Instagram, da sostituire con originali in alta risoluzione.</p>
    </div>
    <div class="binario">
      @for (f of foto; track f.src; let i = $index) {
        <figure class="scatto" [class.storto]="i % 2 === 1">
          <img [src]="f.src" [alt]="f.alt" loading="lazy">
          <figcaption>{{ f.didascalia }}</figcaption>
        </figure>
      }
    </div>
  </section>

  <!-- DOVE -->
  <section class="dove" id="dove">
    <div class="dove-testo rivela">
      <p class="script">vieni a trovarci</p>
      <h2>Via Emilio Merone 40,<br>Sant'Anastasia (NA)</h2>
      <dl>
        <div><dt>Telefono e WhatsApp</dt><dd><a [href]="telHref">{{ tel }}</a></dd></div>
        <div><dt>Orari</dt><dd><span class="dv">da verificare</span></dd></div>
        <div><dt>Giorno di chiusura</dt><dd><span class="dv">da verificare</span></dd></div>
        <div><dt>Asporto e consegna</dt><dd>Ordini su WhatsApp · consegna <span class="dv">da verificare</span></dd></div>
        <div><dt>Instagram</dt><dd><a [href]="ig" target="_blank" rel="noopener">&#64;ira_poke</a></dd></div>
      </dl>
      <div class="azioni">
        <a class="btn magnete" [href]="maps" target="_blank" rel="noopener">Apri in Google Maps</a>
        <a class="btn vuoto magnete" [href]="telHref">Chiama</a>
      </div>
    </div>
    <div class="dove-foto rivela" style="--i:1">
      <img src="locale.jpg" alt="La sala di IRA Pokè con pareti rosa, mensole con piante e divanetti verdi" loading="lazy">
      <img class="secondo" src="tovaglietta.jpg" alt="Tavolo apparecchiato con il menù IRA e le bacchette" loading="lazy">
    </div>
  </section>
</main>

<footer class="piede">
  <img src="logo.png" alt="IRA Pokè" width="72" height="72">
  <p>IRA Pokè · Pokè come vuoi tu · Sant'Anastasia</p>
  <p class="credito">Anteprima realizzata da <b>Framartech Cloud Solutions</b> (&#64;framartech). Foto e marchio appartengono a IRA Pokè.</p>
</footer>

<a class="flottante magnete" [href]="wa" target="_blank" rel="noopener" aria-label="Ordina su WhatsApp">
  <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#wa"/></svg>
</a>

<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <symbol id="palma" viewBox="0 0 200 200">
    <path d="M10 190 C60 140 120 80 190 10" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>
    @for (t of foglie; track t) {
      <path [attr.d]="'M' + (10 + t * 1.8) + ' ' + (190 - t * 1.8) + ' q ' + (-30 + t * 0.1) + ' -10 -50 -40 q 30 4 50 40Z'" fill="currentColor"/>
      <path [attr.d]="'M' + (10 + t * 1.8) + ' ' + (190 - t * 1.8) + ' q 10 30 40 50 q -4 -30 -40 -50Z'" fill="currentColor"/>
    }
  </symbol>
  <symbol id="wa" viewBox="0 0 24 24">
    <path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/>
  </symbol>
</svg>
`,
})
export class App implements AfterViewInit, OnDestroy {
  private host = inject(ElementRef);
  private ctx?: gsap.Context;
  private mm?: gsap.MatchMedia;

  readonly tel = TEL;
  readonly telHref = TEL_HREF;
  readonly wa = WA;
  readonly maps = MAPS;
  readonly ig = IG;

  readonly foglie = [14, 28, 42, 56, 70, 84];

  readonly coriandoli = Array.from({ length: 14 }, (_, i) => ({
    x: (i * 41) % 100, y: (i * 29) % 100, s: 8 + ((i * 5) % 10), t: i % 3 !== 0,
    c: ['#e0397b', '#2e9e46', '#e3262b', '#ffffff', '#0f3b2e'][i % 5],
  }));

  readonly parole = ['Pokè come vuoi tu', 'Sandwich katsu', 'Gamberi tempura', 'Avocado toast', 'Menu degustazione', 'Stay fit'];

  readonly frase = [
    { t: 'Sano,', v: false }, { t: 'gustoso', v: false }, { t: 'e', v: false }, { t: 'anche', v: false }, { t: 'fit.', v: true },
  ];

  readonly passi: Passo[] = [
    { id: 'base', titolo: '1. La base', max: 1, opzioni: [
      { nome: 'Riso bianco', colore: '#f4efe6' }, { nome: 'Riso venere', colore: '#3a2340' },
      { nome: 'Insalata', colore: '#7cc36a' }, { nome: 'Metà e metà', colore: '#d9e8c4' } ] },
    { id: 'proteina', titolo: '2. La proteina', max: 2, opzioni: [
      { nome: 'Salmone', colore: '#ff8a5c' }, { nome: 'Tonno', colore: '#c8304a' },
      { nome: 'Gamberi', colore: '#ffb08a' }, { nome: 'Pollo', colore: '#e9c38a' }, { nome: 'Tofu', colore: '#f6ecd2' } ] },
    { id: 'topping', titolo: '3. I topping', max: 4, opzioni: [
      { nome: 'Edamame', colore: '#6cbf3f' }, { nome: 'Avocado', colore: '#a8cf5a' }, { nome: 'Cavolo viola', colore: '#8e2a6e' },
      { nome: 'Alga wakame', colore: '#2f7d3a' }, { nome: 'Mais', colore: '#f5cf3a' }, { nome: 'Mango', colore: '#ffb320' },
      { nome: 'Cipolla croccante', colore: '#c98a3e' } ] },
    { id: 'salsa', titolo: '4. La salsa', max: 1, opzioni: [
      { nome: 'Teriyaki', colore: '#6b3418' }, { nome: 'Spicy mayo', colore: '#f07a4a' },
      { nome: 'Soia', colore: '#3b2414' }, { nome: 'Ponzu', colore: '#e7b04a' } ] },
  ];

  readonly portate = ['Pokè bowl', 'Sandwich', 'Gamberi tempura', 'La quarta sorpresa'];

  readonly piatti: Piatto[] = [
    { nome: 'Pokè bowl', tag: 'il classico', foto: 'poke.jpg', alt: 'Pokè con salmone, edamame e cavolo viola',
      testo: 'Salmone, edamame, cavolo viola, alghe e la salsa che vuoi tu, nella nostra ciotola a scacchi.' },
    { nome: 'Sandwich katsu', tag: 'da mordere', foto: 'katsu-mano.jpg', alt: 'Sandwich katsu tagliato a metà con salsa tonkatsu',
      testo: 'Pan brioche morbido, cotoletta croccante e salsa tonkatsu: il panino giapponese che fa impazzire tutti.' },
    { nome: 'Gamberi tempura', tag: 'crunch', foto: 'gamberi.jpg', alt: 'Gamberi in tempura con salse',
      testo: 'Gamberoni in pastella leggera con teriyaki e maionese giapponese.' },
    { nome: 'Avocado toast', tag: 'brunch fit', foto: 'uovo.jpg', alt: 'Toast con avocado, uovo all\'occhio di bue e sesamo',
      testo: 'Pane tostato, avocado, uovo all\'occhio di bue, sesamo e un filo di salsa piccante.' },
    { nome: 'Street food', tag: 'da condividere', foto: 'fritti.jpg', alt: 'Mani che prendono fritti su un tavolo rosso',
      testo: 'Fritti, polpettine e tempura di verdure da dividere al tavolo, o forse no.' },
    { nome: 'Gyoza e contorni', tag: 'side', foto: 'flatlay.jpg', alt: 'Tavola vista dall\'alto con pokè, gyoza, edamame e alghe',
      testo: 'Ravioli al vapore, edamame, alghe wakame, spiedini e salse per completare la bowl.' },
  ];

  readonly foto: Foto[] = [
    { src: 'amici.jpg', alt: 'Tre ragazze sorridenti che mangiano panini e ravioli', didascalia: 'Serate con le amiche' },
    { src: 'asta.jpg', alt: 'Due ragazzi al tavolo con cartelli da 20 euro', didascalia: 'L\'asta pokè: 20 €' },
    { src: 'locale.jpg', alt: 'Sala con pareti rosa e divanetti verdi', didascalia: 'La nostra sala rosa' },
    { src: 'morso.jpg', alt: 'Ragazza che addenta un toast', didascalia: 'Il primo morso' },
    { src: 'katsu.jpg', alt: 'Sandwich katsu in primo piano', didascalia: 'Katsu time' },
    { src: 'tovaglietta.jpg', alt: 'Tavolo apparecchiato col menù', didascalia: 'Stay fit, stay IRA' },
  ];

  private readonly scelte = signal<Record<string, string[]>>({ base: ['Riso bianco'], proteina: ['Salmone'], topping: ['Edamame', 'Cavolo viola'], salsa: [] });

  scelto(id: string, nome: string): boolean { return (this.scelte()[id] ?? []).includes(nome); }

  scegli(p: Passo, nome: string): void {
    this.scelte.update((s) => {
      const cur = s[p.id] ?? [];
      let next: string[];
      if (cur.includes(nome)) next = cur.filter((n) => n !== nome);
      else if (p.max === 1) next = [nome];
      else next = [...cur, nome].slice(-p.max);
      return { ...s, [p.id]: next };
    });
    const f = (this.host.nativeElement as HTMLElement).querySelector('.ciotola svg');
    if (f && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
      gsap.fromTo(f, { scale: 0.92, rotate: -6 }, { scale: 1, rotate: 0, duration: 0.7, ease: 'elastic.out(1, 0.45)' });
    }
  }

  readonly riepilogo = computed(() => {
    const s = this.scelte();
    return this.passi.filter((p) => s[p.id]?.length).map((p) => `${p.titolo.slice(3)}: ${s[p.id].join(', ')}`);
  });

  readonly fette = computed(() => {
    const s = this.scelte();
    const items = this.passi.filter((p) => p.id !== 'salsa').flatMap((p) =>
      (s[p.id] ?? []).map((n) => ({ k: p.id + n, c: p.opzioni.find((o) => o.nome === n)!.colore })));
    if (!items.length) return [];
    const step = (Math.PI * 2) / items.length;
    return items.map((it, i) => {
      const a0 = i * step - Math.PI / 2, a1 = a0 + step;
      const pt = (a: number, r: number) => `${(120 + r * Math.cos(a)).toFixed(1)} ${(120 + r * Math.sin(a)).toFixed(1)}`;
      const large = step > Math.PI ? 1 : 0;
      const d = items.length === 1
        ? 'M 120 28 A 92 92 0 1 1 119.9 28 Z'
        : `M ${pt(a0, 26)} L ${pt(a0, 92)} A 92 92 0 ${large} 1 ${pt(a1, 92)} L ${pt(a1, 26)} A 26 26 0 ${large} 0 ${pt(a0, 26)} Z`;
      return { k: it.k, c: it.c, d };
    });
  });

  readonly waOrdine = computed(() => {
    const righe = this.riepilogo();
    const testo = righe.length ? `Ciao IRA! Vorrei ordinare una pokè:\n${righe.join('\n')}` : 'Ciao IRA! Vorrei ordinare una pokè.';
    return `${WA}?text=${encodeURIComponent(testo)}`;
  });

  ngAfterViewInit(): void {
    const root = this.host.nativeElement as HTMLElement;
    this.ctx = gsap.context(() => {
      this.mm = gsap.matchMedia();
      this.mm.add(
        { anima: '(prefers-reduced-motion: no-preference)', largo: '(min-width: 900px)' },
        (c) => {
          const { anima, largo } = c.conditions as { anima: boolean; largo: boolean };
          if (!anima) return;

          // Ingresso hero
          const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
          tl.from('.titolo .w', { yPercent: 120, rotate: 6, duration: 1.2, stagger: 0.09 })
            .from('.hero .occhiello, .hero .sotto, .hero .azioni, .numeri li', { y: 24, opacity: 0, duration: 1, stagger: 0.07 }, '-=0.9')
            .from('.disco', { scale: 0, duration: 1.4, ease: 'back.out(1.3)' }, 0.1)
            .from('.bowl', { scale: 0.3, rotate: -200, opacity: 0, duration: 1.6, ease: 'back.out(1.2)' }, 0.25)
            .from('.polaroid', { y: 90, rotate: 20, opacity: 0, duration: 1.3, ease: 'back.out(1.4)' }, 0.9)
            .from('.timbro', { scale: 0, rotate: -120, duration: 1.3, ease: 'back.out(1.6)' }, 1.05)
            .from('.coriandolo', { scale: 0, opacity: 0, duration: 0.8, stagger: 0.04, ease: 'back.out(2)' }, 1)
            .from('.palma', { rotate: -25, opacity: 0, duration: 1.6, ease: 'power3.out' }, 0.2);

          gsap.to('.bowl', { rotate: 360, duration: 60, repeat: -1, ease: 'none' });
          gsap.to('.timbro svg', { rotate: 360, duration: 20, repeat: -1, ease: 'none' });
          gsap.to('.palma', { rotate: '+=6', duration: 3.4, yoyo: true, repeat: -1, ease: 'sine.inOut', stagger: 0.6 });
          gsap.utils.toArray<HTMLElement>('.coriandolo').forEach((el, i) =>
            gsap.to(el, { y: i % 2 ? 14 : -14, rotate: i % 2 ? 40 : -40, duration: 2.4 + (i % 4) * 0.4, yoyo: true, repeat: -1, ease: 'sine.inOut' }));

          // Contatori
          root.querySelectorAll<HTMLElement>('.conta').forEach((el) => {
            const to = Number(el.dataset['to']);
            const o = { v: 0 };
            gsap.to(o, { v: to, duration: 2.2, delay: 0.9, ease: 'power3.out', onUpdate: () => (el.textContent = String(Math.round(o.v))) });
          });

          // Parallasse hero
          gsap.to('.polaroid', { yPercent: -45, rotate: 4, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
          gsap.to('.disco', { scale: 1.25, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

          // Reveal allo scroll
          gsap.utils.toArray<HTMLElement>('.rivela').forEach((el) => {
            gsap.from(el, { y: 60, opacity: 0, duration: 1.05, ease: 'power3.out',
              delay: (Number(getComputedStyle(el).getPropertyValue('--i')) || 0) * 0.12,
              scrollTrigger: { trigger: el, start: 'top 88%' } });
          });

          // Prezzo degustazione che "conta"
          const pz = root.querySelector<HTMLElement>('.conta-prezzo')!;
          const o = { v: 0 };
          gsap.to(o, { v: 14.9, duration: 1.8, ease: 'power3.out', scrollTrigger: { trigger: '.degustazione', start: 'top 70%' },
            onUpdate: () => (pz.textContent = o.v.toFixed(2).replace('.', ',')) });
          gsap.from('.portate li', { x: -40, opacity: 0, stagger: 0.12, duration: 0.8, ease: 'back.out(1.6)', scrollTrigger: { trigger: '.portate', start: 'top 85%' } });

          // Regalo che salta
          gsap.timeline({ scrollTrigger: { trigger: '.natale', start: 'top 70%' } })
            .from('.pacco', { y: -120, rotate: -30, duration: 1, ease: 'bounce.out' })
            .from('.fiocco', { scale: 0, transformOrigin: '60px 34px', duration: 0.6, ease: 'back.out(3)' }, '-=0.3');

          // Frase che si accende
          gsap.fromTo('.fw', { opacity: 0.12, y: 20 }, { opacity: 1, y: 0, stagger: 0.2, ease: 'none',
            scrollTrigger: { trigger: '.citazione', start: 'top 75%', end: 'center 45%', scrub: true } });

          // Galleria orizzontale
          if (largo) {
            const binario = root.querySelector<HTMLElement>('.binario')!;
            const dist = () => binario.scrollWidth - window.innerWidth + 64;
            gsap.to(binario, { x: () => -dist(), ease: 'none',
              scrollTrigger: { trigger: '.vibes', start: 'top top', end: () => '+=' + dist(), scrub: 0.8, pin: true, invalidateOnRefresh: true } });
          } else {
            gsap.utils.toArray<HTMLElement>('.scatto').forEach((el) =>
              gsap.from(el, { y: 40, opacity: 0, duration: 1, scrollTrigger: { trigger: el, start: 'top 90%' } }));
          }

          // Pulsanti magnetici
          const offs: (() => void)[] = [];
          if (matchMedia('(pointer: fine)').matches) {
            root.querySelectorAll<HTMLElement>('.magnete').forEach((b) => {
              const mv = (e: PointerEvent) => {
                const r = b.getBoundingClientRect();
                gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * 0.25, y: (e.clientY - r.top - r.height / 2) * 0.35, duration: 0.4 });
              };
              const lv = () => gsap.to(b, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.4)' });
              b.addEventListener('pointermove', mv);
              b.addEventListener('pointerleave', lv);
              offs.push(() => { b.removeEventListener('pointermove', mv); b.removeEventListener('pointerleave', lv); });
            });
          }
          return () => offs.forEach((f) => f());
        },
      );
    }, root);
    window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
  }

  ngOnDestroy(): void {
    this.mm?.revert();
    this.ctx?.revert();
  }
}
