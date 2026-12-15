import { MediaPlate } from "@/components/site/MediaPlate";

const Block = ({ title, children, testid }) => (
  <div className="border-t border-ivory/15 pt-8" data-testid={testid}>
    <h2 className="eyebrow mb-6 text-champagne/80">{title}</h2>
    {children}
  </div>
);

const List = ({ items }) => (
  <dl className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-[10rem_1fr]">
    {items.map((it, i) => (
      <div key={`${it.label}-${i}`} className="contents">
        <dt className="eyebrow pt-1 text-stone/70">{it.label}</dt>
        <dd className="-mt-3 font-serif text-xl leading-snug text-ivory/90 sm:mt-0">{it.value}</dd>
      </div>
    ))}
  </dl>
);

// Only fields with verified data are rendered; empty fields are omitted entirely.
export const DressBody = ({ dress, content, onZoom, onConsult, next, onNext, Film }) => {
  const film = dress.media.video ? content.media[dress.media.video] : null;
  const prose = [dress.description, dress.details].filter(Boolean);
  return (
    <div className="grid grid-cols-12 gap-x-6 gap-y-16 px-5 pb-40 pt-24 md:px-10 lg:px-[6vw] lg:pt-32">
      <div className="col-span-12 space-y-14 lg:col-span-6">
        {prose.length > 0 && (
          <Block title="Detalles" testid="dress-field-detalles">
            {prose.map((p) => <p key={p} className="max-w-xl font-serif text-2xl leading-snug lg:text-3xl">{p}</p>)}
          </Block>
        )}
        {dress.features && <Block title="Rasgos visibles" testid="dress-field-rasgos"><List items={dress.features} /></Block>}
        {dress.parts && <Block title="Construcción visual" testid="dress-field-partes"><List items={dress.parts} /></Block>}
        {dress.materials && <Block title="Materiales" testid="dress-field-materiales"><p className="font-serif text-xl">{dress.materials}</p></Block>}
        {dress.inspiration && <Block title="Inspiración" testid="dress-field-inspiracion"><p className="font-serif text-xl">{dress.inspiration}</p></Block>}
        {dress.history && (
          <Block title="Historia" testid="dress-field-historia">
            <ol className="space-y-5">{dress.history.map((h) => <li key={h} className="max-w-xl font-serif text-xl leading-snug text-ivory/85">{h}</li>)}</ol>
          </Block>
        )}
        {dress.credits && <Block title="Créditos" testid="dress-field-creditos"><List items={dress.credits} /></Block>}
        {dress.publication && <Block title="Publicación" testid="dress-field-publicacion"><p className="font-serif text-xl">{dress.publication}</p></Block>}
        {dress.originalPost && (
          <a href={dress.originalPost} target="_blank" rel="noopener noreferrer" className="hair-link eyebrow" data-testid="dress-original-post">Ver publicación original</a>
        )}
      </div>
      <div className="col-span-12 lg:col-span-5 lg:col-start-8">
        {film && (
          <figure className="mb-16">
            <div className="mx-auto aspect-[9/16] w-[72%] lg:w-[78%]"><Film media={film} position="50% 40%" className="h-full w-full" testid="dress-video" /></div>
            <figcaption className="eyebrow mt-3 text-center text-stone/60">En movimiento</figcaption>
          </figure>
        )}
        <h2 className="eyebrow mb-6 text-champagne/80">Vistas y detalles</h2>
        <div className="grid grid-cols-2 gap-4" data-testid="dress-views">
          {dress.media.views.map((v, i) => {
            const m = v.media ? content.media[v.media] : null;
            return (
              <button key={`${v.label}-${i}`} type="button" onClick={() => onZoom({ label: v.label, media: m, name: dress.name, tone: dress.palette })} data-testid={`dress-view-${i}`} className={`group block cursor-zoom-in text-left ${i % 2 ? "mt-12" : ""}`} aria-label={`Ampliar vista ${v.label}`}>
                <span className="block aspect-[3/4] overflow-hidden">
                  <span className="block h-full w-full transition-transform duration-[1200ms] ease-silk group-hover:scale-105">
                    <MediaPlate mediaKey={v.media} name={dress.name} label={v.label} tone={dress.palette} position="50% 25%" className="h-full w-full" />
                  </span>
                </span>
                <span className="eyebrow mt-3 block text-stone/70">{v.label}</span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="col-span-12 flex flex-col gap-10 border-t border-ivory/15 pt-12 md:flex-row md:items-end md:justify-between">
        <button type="button" onClick={onConsult} className="hair-link eyebrow text-champagne" data-testid="dress-consultar-btn-bottom"><span className="dash" />Consultar por este diseño</button>
        <button type="button" onClick={onNext} className="group text-left md:text-right" data-testid="dress-next-btn">
          <span className="eyebrow block text-stone/70">Siguiente pieza</span>
          <span className="display mt-3 block text-4xl transition-colors duration-500 group-hover:text-champagne lg:text-6xl">{next.name}</span>
        </button>
      </div>
    </div>
  );
};
