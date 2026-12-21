/* ============================================================
   HADETÉ — catalogue data
   ------------------------------------------------------------
   Kept apart from catalog.html so the nine sheets can be filled
   in without touching markup. Every row is [labelKey, en, es].
   labelKey looks up its header in LABELS below, or in i18n.js's
   shared l.* dictionary when the key already lives there — the
   homepage's product specs use the same l.* pool, so a label
   written once (Origin, Moisture, Bulk…) reads the same way on
   both pages.

   Three fields are the same across all nine products today and
   live here once so they can be completed in one place:
   ============================================================ */

window.CATALOG = {

  MOQ: { en: 'To arrange', es: 'A coordinar' },
  INCOTERM: { en: 'To arrange', es: 'A coordinar' },
  LEAD_TIME: { en: 'To arrange', es: 'A coordinar' },

  /* English text for every row label used below. The ones that already
     exist in the homepage's shared l.* dictionary (origin, acidity, bulk…)
     repeat the exact same English word, so the catalogue reads consistently
     with the rest of the site; Spanish comes from DICT.es's l.* at render
     time. The rest are new and get their Spanish added to DICT.es as l.<key>. */
  LABELS_EN: {
    category: 'Category',
    origin: 'Origin',
    acidity: 'Free acidity',
    extraction: 'Extraction',
    bulk: 'Bulk',
    moisture: 'Moisture',
    germ: 'Germination',
    calibre: 'Calibre',
    grade: 'Grade',
    colour: 'Colour value',
    cut: 'Cut',
    form: 'Form',
    drying: 'Drying',
    grades: 'Grades',
    hscode: 'HS code',
    netweight: 'Net weight',
    drainedweight: 'Drained weight',
    unitspercase: 'Units per case',
    shelflife: 'Shelf life',
    storage: 'Storage',
    variety: 'Variety',
    brine: 'Brine',
    allergen: 'Allergen',
    purity: 'Purity',
    volatileoil: 'Volatile oil',
    process: 'Process',
    semolina: 'Semolina',
    case: 'Case',
    addedsugar: 'Added sugar',
    moq: 'MOQ',
    incoterm: 'Incoterm',
    leadtime: 'Lead time'
  },

  PRODUCTS: [
    {
      id: 'oil',
      line: 'oils',
      name: { en: 'Extra virgin olive oil', es: 'Aceite de oliva extra virgen' },
      /* generic pattern: any product can carry `variants` instead of flat
         `bulk`/`retail` rows, to drill down brand → size → variety. Only
         `oil` uses it today; the other eight keep the flat rows above. */
      variants: {
        /* genus is the fixed half of the sci line; the variable half is
           whatever each variety's own `name` says (varietal, or just
           "<crop> oil" for a product with a single, un-varietal'd oil) */
        genus: 'Olea europaea',
        /* rows true for every brand/size/variety combination — only origin
           and net weight change below, per variety and per size */
        specCommon: [
          ['acidity', '≤ 0.4 %', '≤ 0,4 %'],
          ['extraction', 'Cold, within 6 h of harvest', 'En frío, dentro de las 6 h de cosecha'],
          ['unitspercase', 'To confirm', 'A confirmar'],
          ['shelflife', '24 months', '24 meses'],
          ['hscode', '1509.20', '1509.20']
        ],
        brands: [
          {
            id: 'bulk',
            label: { en: 'Bulk', es: 'Granel' },
            sizes: [
              {
                id: 'bulk',
                label: { en: 'Bulk', es: 'Granel' },
                rowKey: 'bulk',
                netweight: { en: 'Flexitank (22,000 l) or IBC (1,000 l)', es: 'Flexitank (22.000 l) o IBC (1.000 l)' },
                varieties: [
                  { id: 'picual', name: { en: 'Picual', es: 'Picual' }, origin: { en: 'San Juan, Argentina', es: 'San Juan, Argentina' }, img: null, alt: { en: 'Picual olive oil in bulk (photo coming soon)', es: 'Aceite de oliva Picual a granel (foto próximamente)' }, pdf: null },
                  { id: 'arbequina', name: { en: 'Arbequina', es: 'Arbequina' }, origin: { en: 'San Juan, Argentina', es: 'San Juan, Argentina' }, img: null, alt: { en: 'Arbequina olive oil in bulk (photo coming soon)', es: 'Aceite de oliva Arbequina a granel (foto próximamente)' }, pdf: null },
                  { id: 'arbosana', name: { en: 'Arbosana', es: 'Arbosana' }, origin: { en: 'La Rioja, Argentina', es: 'La Rioja, Argentina' }, img: null, alt: { en: 'Arbosana olive oil in bulk (photo coming soon)', es: 'Aceite de oliva Arbosana a granel (foto próximamente)' }, pdf: null },
                  { id: 'koroneiki', name: { en: 'Koroneiki', es: 'Koroneiki' }, origin: { en: 'La Rioja, Argentina', es: 'La Rioja, Argentina' }, img: null, alt: { en: 'Koroneiki olive oil in bulk (photo coming soon)', es: 'Aceite de oliva Koroneiki a granel (foto próximamente)' }, pdf: null },
                  { id: 'blend', name: { en: 'Blend', es: 'Blend' }, origin: { en: 'La Rioja, Argentina', es: 'La Rioja, Argentina' }, img: null, alt: { en: 'Blend olive oil in bulk (photo coming soon)', es: 'Aceite de oliva Blend a granel (foto próximamente)' }, pdf: null }
                ]
              }
            ]
          },
          {
            id: 'hadete',
            label: { en: 'Hadeté brand', es: 'Marca Hadeté' },
            sizes: [
              {
                id: '500',
                label: { en: '500 ml', es: '500 ml' },
                netweight: { en: '500 ml dark glass', es: 'Vidrio oscuro de 500 ml' },
                varieties: [
                  { id: 'picual', name: { en: 'Picual', es: 'Picual' }, origin: { en: 'San Juan, Argentina', es: 'San Juan, Argentina' },
                    img: 'prod-aceite-hadete-picual', alt: { en: 'Bottle of Hadeté extra virgin olive oil, Picual', es: 'Botella de aceite de oliva extra virgen Hadeté, Picual' },
                    pdf: '/docs/olive-oil-hadete-picual-500.pdf' },
                  { id: 'arbequina', name: { en: 'Arbequina', es: 'Arbequina' }, origin: { en: 'San Juan, Argentina', es: 'San Juan, Argentina' },
                    img: 'prod-aceite-hadete-arbequina', alt: { en: 'Bottle of Hadeté extra virgin olive oil, Arbequina', es: 'Botella de aceite de oliva extra virgen Hadeté, Arbequina' },
                    pdf: '/docs/olive-oil-hadete-arbequina-500.pdf' },
                  { id: 'arbosana', name: { en: 'Arbosana', es: 'Arbosana' }, origin: { en: 'La Rioja, Argentina', es: 'La Rioja, Argentina' },
                    img: 'prod-aceite-hadete-arbosana', alt: { en: 'Bottle of Hadeté extra virgin olive oil, Arbosana', es: 'Botella de aceite de oliva extra virgen Hadeté, Arbosana' },
                    pdf: '/docs/olive-oil-hadete-arbosana-500.pdf' },
                  { id: 'koroneiki', name: { en: 'Koroneiki', es: 'Koroneiki' }, origin: { en: 'La Rioja, Argentina', es: 'La Rioja, Argentina' },
                    img: 'prod-aceite-hadete-koroneiki', alt: { en: 'Bottle of Hadeté extra virgin olive oil, Koroneiki', es: 'Botella de aceite de oliva extra virgen Hadeté, Koroneiki' },
                    pdf: '/docs/olive-oil-hadete-koroneiki-500.pdf' },
                  { id: 'blend', name: { en: 'Blend', es: 'Blend' }, origin: { en: 'La Rioja, Argentina', es: 'La Rioja, Argentina' },
                    img: 'prod-aceite-hadete-blend', alt: { en: 'Bottle of Hadeté extra virgin olive oil, Blend', es: 'Botella de aceite de oliva extra virgen Hadeté, Blend' },
                    pdf: '/docs/olive-oil-hadete-blend-500.pdf' }
                ]
              },
              {
                id: '250',
                label: { en: '250 ml', es: '250 ml' },
                netweight: { en: '250 ml cruet', es: 'Vinagrera de 250 ml' },
                /* same five varieties; no 250 ml photoshoot yet, so each one
                   reuses its 500 ml bottle photo until real photography exists */
                varieties: [
                  { id: 'picual', name: { en: 'Picual', es: 'Picual' }, origin: { en: 'San Juan, Argentina', es: 'San Juan, Argentina' },
                    img: 'prod-aceite-hadete-picual', alt: { en: 'Bottle of Hadeté extra virgin olive oil, Picual', es: 'Botella de aceite de oliva extra virgen Hadeté, Picual' },
                    pdf: '/docs/olive-oil-hadete-picual-250.pdf' },
                  { id: 'arbequina', name: { en: 'Arbequina', es: 'Arbequina' }, origin: { en: 'San Juan, Argentina', es: 'San Juan, Argentina' },
                    img: 'prod-aceite-hadete-arbequina', alt: { en: 'Bottle of Hadeté extra virgin olive oil, Arbequina', es: 'Botella de aceite de oliva extra virgen Hadeté, Arbequina' },
                    pdf: '/docs/olive-oil-hadete-arbequina-250.pdf' },
                  { id: 'arbosana', name: { en: 'Arbosana', es: 'Arbosana' }, origin: { en: 'La Rioja, Argentina', es: 'La Rioja, Argentina' },
                    img: 'prod-aceite-hadete-arbosana', alt: { en: 'Bottle of Hadeté extra virgin olive oil, Arbosana', es: 'Botella de aceite de oliva extra virgen Hadeté, Arbosana' },
                    pdf: '/docs/olive-oil-hadete-arbosana-250.pdf' },
                  { id: 'koroneiki', name: { en: 'Koroneiki', es: 'Koroneiki' }, origin: { en: 'La Rioja, Argentina', es: 'La Rioja, Argentina' },
                    img: 'prod-aceite-hadete-koroneiki', alt: { en: 'Bottle of Hadeté extra virgin olive oil, Koroneiki', es: 'Botella de aceite de oliva extra virgen Hadeté, Koroneiki' },
                    pdf: '/docs/olive-oil-hadete-koroneiki-250.pdf' },
                  { id: 'blend', name: { en: 'Blend', es: 'Blend' }, origin: { en: 'La Rioja, Argentina', es: 'La Rioja, Argentina' },
                    img: 'prod-aceite-hadete-blend', alt: { en: 'Bottle of Hadeté extra virgin olive oil, Blend', es: 'Botella de aceite de oliva extra virgen Hadeté, Blend' },
                    pdf: '/docs/olive-oil-hadete-blend-250.pdf' }
                ]
              }
            ]
          },
          {
            id: 'retail',
            label: { en: 'Private label', es: 'Marca privada' },
            sizes: [
              {
                id: '500',
                label: { en: '500 ml', es: '500 ml' },
                netweight: { en: '500 ml dark glass', es: 'Vidrio oscuro de 500 ml' },
                /* the bottle ships unlabelled either way, so one photo covers
                   all five varieties at this size */
                img: 'prod-aceite-privada-500',
                alt: { en: 'Unlabelled 500 ml bottle, ready for your own label', es: 'Botella de 500 ml sin etiquetar, lista para tu marca' },
                varieties: [
                  { id: 'picual', name: { en: 'Picual', es: 'Picual' }, origin: { en: 'San Juan, Argentina', es: 'San Juan, Argentina' }, pdf: '/docs/olive-oil-privada-picual-500.pdf' },
                  { id: 'arbequina', name: { en: 'Arbequina', es: 'Arbequina' }, origin: { en: 'San Juan, Argentina', es: 'San Juan, Argentina' }, pdf: '/docs/olive-oil-privada-arbequina-500.pdf' },
                  { id: 'arbosana', name: { en: 'Arbosana', es: 'Arbosana' }, origin: { en: 'La Rioja, Argentina', es: 'La Rioja, Argentina' }, pdf: '/docs/olive-oil-privada-arbosana-500.pdf' },
                  { id: 'koroneiki', name: { en: 'Koroneiki', es: 'Koroneiki' }, origin: { en: 'La Rioja, Argentina', es: 'La Rioja, Argentina' }, pdf: '/docs/olive-oil-privada-koroneiki-500.pdf' },
                  { id: 'blend', name: { en: 'Blend', es: 'Blend' }, origin: { en: 'La Rioja, Argentina', es: 'La Rioja, Argentina' }, pdf: '/docs/olive-oil-privada-blend-500.pdf' }
                ]
              },
              {
                id: '250',
                label: { en: '250 ml', es: '250 ml' },
                netweight: { en: '250 ml cruet', es: 'Vinagrera de 250 ml' },
                img: 'prod-aceite-privada-250',
                alt: { en: 'Unlabelled 250 ml bottle, ready for your own label', es: 'Botella de 250 ml sin etiquetar, lista para tu marca' },
                varieties: [
                  { id: 'picual', name: { en: 'Picual', es: 'Picual' }, origin: { en: 'San Juan, Argentina', es: 'San Juan, Argentina' }, pdf: '/docs/olive-oil-privada-picual-250.pdf' },
                  { id: 'arbequina', name: { en: 'Arbequina', es: 'Arbequina' }, origin: { en: 'San Juan, Argentina', es: 'San Juan, Argentina' }, pdf: '/docs/olive-oil-privada-arbequina-250.pdf' },
                  { id: 'arbosana', name: { en: 'Arbosana', es: 'Arbosana' }, origin: { en: 'La Rioja, Argentina', es: 'La Rioja, Argentina' }, pdf: '/docs/olive-oil-privada-arbosana-250.pdf' },
                  { id: 'koroneiki', name: { en: 'Koroneiki', es: 'Koroneiki' }, origin: { en: 'La Rioja, Argentina', es: 'La Rioja, Argentina' }, pdf: '/docs/olive-oil-privada-koroneiki-250.pdf' },
                  { id: 'blend', name: { en: 'Blend', es: 'Blend' }, origin: { en: 'La Rioja, Argentina', es: 'La Rioja, Argentina' }, pdf: '/docs/olive-oil-privada-blend-250.pdf' }
                ]
              }
            ]
          }
        ]
      }
    },
    {
      id: 'sunfloweroil',
      line: 'oils',
      name: { en: 'Sunflower oil', es: 'Aceite de girasol' },
      variants: {
        genus: 'Helianthus annuus',
        /* no lab data yet for this line — everything genuinely unconfirmed
           stays "To confirm" rather than borrowing the olive oil numbers,
           which are specific to that product and would not be true here */
        specCommon: [
          ['category', 'To confirm', 'A confirmar'],
          ['extraction', 'To confirm', 'A confirmar'],
          ['unitspercase', 'To confirm', 'A confirmar'],
          ['shelflife', 'To confirm', 'A confirmar'],
          ['hscode', 'To confirm', 'A confirmar']
        ],
        brands: [
          {
            id: 'bulk',
            label: { en: 'Bulk', es: 'Granel' },
            sizes: [
              {
                id: 'bulk',
                label: { en: 'Bulk', es: 'Granel' },
                rowKey: 'bulk',
                netweight: { en: 'To confirm', es: 'A confirmar' },
                varieties: [
                  { id: 'sunfloweroil', name: { en: 'Sunflower oil', es: 'Aceite de girasol' }, origin: { en: 'Argentina', es: 'Argentina' },
                    img: null, alt: { en: 'Sunflower oil in bulk (photo coming soon)', es: 'Aceite de girasol a granel (foto próximamente)' }, pdf: null }
                ]
              }
            ]
          },
          {
            id: 'hadete',
            label: { en: 'Hadeté brand', es: 'Marca Hadeté' },
            sizes: [
              {
                id: '500',
                label: { en: '500 ml', es: '500 ml' },
                netweight: { en: '500 ml bottle', es: 'Botella de 500 ml' },
                varieties: [
                  { id: 'sunfloweroil', name: { en: 'Sunflower oil', es: 'Aceite de girasol' }, origin: { en: 'Argentina', es: 'Argentina' },
                    img: null, alt: { en: 'Bottle of Hadeté sunflower oil (photo coming soon)', es: 'Botella de aceite de girasol Hadeté (foto próximamente)' },
                    pdf: null }
                ]
              },
              {
                id: '250',
                label: { en: '250 ml', es: '250 ml' },
                netweight: { en: '250 ml bottle', es: 'Botella de 250 ml' },
                varieties: [
                  { id: 'sunfloweroil', name: { en: 'Sunflower oil', es: 'Aceite de girasol' }, origin: { en: 'Argentina', es: 'Argentina' },
                    img: null, alt: { en: 'Bottle of Hadeté sunflower oil (photo coming soon)', es: 'Botella de aceite de girasol Hadeté (foto próximamente)' },
                    pdf: null }
                ]
              }
            ]
          },
          {
            id: 'retail',
            label: { en: 'Private label', es: 'Marca privada' },
            sizes: [
              {
                id: '500',
                label: { en: '500 ml', es: '500 ml' },
                netweight: { en: '500 ml bottle', es: 'Botella de 500 ml' },
                img: null, alt: { en: 'Unlabelled 500 ml bottle, ready for your own label (photo coming soon)', es: 'Botella de 500 ml sin etiquetar, lista para tu marca (foto próximamente)' },
                varieties: [
                  { id: 'sunfloweroil', name: { en: 'Sunflower oil', es: 'Aceite de girasol' }, origin: { en: 'Argentina', es: 'Argentina' }, pdf: null }
                ]
              },
              {
                id: '250',
                label: { en: '250 ml', es: '250 ml' },
                netweight: { en: '250 ml bottle', es: 'Botella de 250 ml' },
                img: null, alt: { en: 'Unlabelled 250 ml bottle, ready for your own label (photo coming soon)', es: 'Botella de 250 ml sin etiquetar, lista para tu marca (foto próximamente)' },
                varieties: [
                  { id: 'sunfloweroil', name: { en: 'Sunflower oil', es: 'Aceite de girasol' }, origin: { en: 'Argentina', es: 'Argentina' }, pdf: null }
                ]
              }
            ]
          }
        ]
      }
    },
    {
      id: 'peanutoil',
      line: 'oils',
      name: { en: 'Peanut oil', es: 'Aceite de maní' },
      variants: {
        genus: 'Arachis hypogaea',
        specCommon: [
          ['category', 'To confirm', 'A confirmar'],
          ['extraction', 'To confirm', 'A confirmar'],
          ['unitspercase', 'To confirm', 'A confirmar'],
          ['shelflife', 'To confirm', 'A confirmar'],
          ['hscode', 'To confirm', 'A confirmar']
        ],
        brands: [
          {
            id: 'bulk',
            label: { en: 'Bulk', es: 'Granel' },
            sizes: [
              {
                id: 'bulk',
                label: { en: 'Bulk', es: 'Granel' },
                rowKey: 'bulk',
                netweight: { en: 'To confirm', es: 'A confirmar' },
                varieties: [
                  { id: 'peanutoil', name: { en: 'Peanut oil', es: 'Aceite de maní' }, origin: { en: 'Argentina', es: 'Argentina' },
                    img: null, alt: { en: 'Peanut oil in bulk (photo coming soon)', es: 'Aceite de maní a granel (foto próximamente)' }, pdf: null }
                ]
              }
            ]
          },
          {
            id: 'hadete',
            label: { en: 'Hadeté brand', es: 'Marca Hadeté' },
            sizes: [
              {
                id: '500',
                label: { en: '500 ml', es: '500 ml' },
                netweight: { en: '500 ml bottle', es: 'Botella de 500 ml' },
                varieties: [
                  { id: 'peanutoil', name: { en: 'Peanut oil', es: 'Aceite de maní' }, origin: { en: 'Argentina', es: 'Argentina' },
                    img: null, alt: { en: 'Bottle of Hadeté peanut oil (photo coming soon)', es: 'Botella de aceite de maní Hadeté (foto próximamente)' },
                    pdf: null }
                ]
              },
              {
                id: '250',
                label: { en: '250 ml', es: '250 ml' },
                netweight: { en: '250 ml bottle', es: 'Botella de 250 ml' },
                varieties: [
                  { id: 'peanutoil', name: { en: 'Peanut oil', es: 'Aceite de maní' }, origin: { en: 'Argentina', es: 'Argentina' },
                    img: null, alt: { en: 'Bottle of Hadeté peanut oil (photo coming soon)', es: 'Botella de aceite de maní Hadeté (foto próximamente)' },
                    pdf: null }
                ]
              }
            ]
          },
          {
            id: 'retail',
            label: { en: 'Private label', es: 'Marca privada' },
            sizes: [
              {
                id: '500',
                label: { en: '500 ml', es: '500 ml' },
                netweight: { en: '500 ml bottle', es: 'Botella de 500 ml' },
                img: null, alt: { en: 'Unlabelled 500 ml bottle, ready for your own label (photo coming soon)', es: 'Botella de 500 ml sin etiquetar, lista para tu marca (foto próximamente)' },
                varieties: [
                  { id: 'peanutoil', name: { en: 'Peanut oil', es: 'Aceite de maní' }, origin: { en: 'Argentina', es: 'Argentina' }, pdf: null }
                ]
              },
              {
                id: '250',
                label: { en: '250 ml', es: '250 ml' },
                netweight: { en: '250 ml bottle', es: 'Botella de 250 ml' },
                img: null, alt: { en: 'Unlabelled 250 ml bottle, ready for your own label (photo coming soon)', es: 'Botella de 250 ml sin etiquetar, lista para tu marca (foto próximamente)' },
                varieties: [
                  { id: 'peanutoil', name: { en: 'Peanut oil', es: 'Aceite de maní' }, origin: { en: 'Argentina', es: 'Argentina' }, pdf: null }
                ]
              }
            ]
          }
        ]
      }
    },
    {
      id: 'soyoil',
      line: 'oils',
      name: { en: 'Soybean oil', es: 'Aceite de soja' },
      variants: {
        genus: 'Glycine max',
        specCommon: [
          ['category', 'To confirm', 'A confirmar'],
          ['extraction', 'To confirm', 'A confirmar'],
          ['unitspercase', 'To confirm', 'A confirmar'],
          ['shelflife', 'To confirm', 'A confirmar'],
          ['hscode', 'To confirm', 'A confirmar']
        ],
        brands: [
          {
            id: 'bulk',
            label: { en: 'Bulk', es: 'Granel' },
            sizes: [
              {
                id: 'bulk',
                label: { en: 'Bulk', es: 'Granel' },
                rowKey: 'bulk',
                netweight: { en: 'To confirm', es: 'A confirmar' },
                varieties: [
                  { id: 'soyoil', name: { en: 'Soybean oil', es: 'Aceite de soja' }, origin: { en: 'Argentina', es: 'Argentina' },
                    img: null, alt: { en: 'Soybean oil in bulk (photo coming soon)', es: 'Aceite de soja a granel (foto próximamente)' }, pdf: null }
                ]
              }
            ]
          },
          {
            id: 'hadete',
            label: { en: 'Hadeté brand', es: 'Marca Hadeté' },
            sizes: [
              {
                id: '500',
                label: { en: '500 ml', es: '500 ml' },
                netweight: { en: '500 ml bottle', es: 'Botella de 500 ml' },
                varieties: [
                  { id: 'soyoil', name: { en: 'Soybean oil', es: 'Aceite de soja' }, origin: { en: 'Argentina', es: 'Argentina' },
                    img: null, alt: { en: 'Bottle of Hadeté soybean oil (photo coming soon)', es: 'Botella de aceite de soja Hadeté (foto próximamente)' },
                    pdf: null }
                ]
              },
              {
                id: '250',
                label: { en: '250 ml', es: '250 ml' },
                netweight: { en: '250 ml bottle', es: 'Botella de 250 ml' },
                varieties: [
                  { id: 'soyoil', name: { en: 'Soybean oil', es: 'Aceite de soja' }, origin: { en: 'Argentina', es: 'Argentina' },
                    img: null, alt: { en: 'Bottle of Hadeté soybean oil (photo coming soon)', es: 'Botella de aceite de soja Hadeté (foto próximamente)' },
                    pdf: null }
                ]
              }
            ]
          },
          {
            id: 'retail',
            label: { en: 'Private label', es: 'Marca privada' },
            sizes: [
              {
                id: '500',
                label: { en: '500 ml', es: '500 ml' },
                netweight: { en: '500 ml bottle', es: 'Botella de 500 ml' },
                img: null, alt: { en: 'Unlabelled 500 ml bottle, ready for your own label (photo coming soon)', es: 'Botella de 500 ml sin etiquetar, lista para tu marca (foto próximamente)' },
                varieties: [
                  { id: 'soyoil', name: { en: 'Soybean oil', es: 'Aceite de soja' }, origin: { en: 'Argentina', es: 'Argentina' }, pdf: null }
                ]
              },
              {
                id: '250',
                label: { en: '250 ml', es: '250 ml' },
                netweight: { en: '250 ml bottle', es: 'Botella de 250 ml' },
                img: null, alt: { en: 'Unlabelled 250 ml bottle, ready for your own label (photo coming soon)', es: 'Botella de 250 ml sin etiquetar, lista para tu marca (foto próximamente)' },
                varieties: [
                  { id: 'soyoil', name: { en: 'Soybean oil', es: 'Aceite de soja' }, origin: { en: 'Argentina', es: 'Argentina' }, pdf: null }
                ]
              }
            ]
          }
        ]
      }
    },
    {
      id: 'greenolives',
      line: 'oils',
      archived: true,
      pdf: '/docs/green-olives.pdf',
      spec: true,
      img: 'prod-aceitunas',
      alt: { en: 'Jar of Hadeté green olives in brine', es: 'Frasco de aceitunas verdes Hadeté en salmuera' },
      name: { en: 'Green olives in brine', es: 'Aceitunas verdes en salmuera' },
      sci: 'Olea europaea · Arauco',
      key: { en: 'Arauco variety', es: 'Variedad Arauco' },
      bulk: [
        ['origin', 'San Juan', 'San Juan'],
        ['variety', 'Arauco', 'Arauco'],
        ['calibre', 'To confirm', 'A confirmar'],
        ['brine', 'To confirm', 'A confirmar'],
        ['bulk', 'To confirm', 'A confirmar'],
        ['hscode', '2005.70', '2005.70']
      ],
      retail: [
        ['origin', 'San Juan', 'San Juan'],
        ['variety', 'Arauco', 'Arauco'],
        ['netweight', '350 g', '350 g'],
        ['drainedweight', 'To confirm', 'A confirmar'],
        ['unitspercase', 'To confirm', 'A confirmar'],
        ['shelflife', 'To confirm', 'A confirmar']
      ]
    },
    {
      id: 'raisins',
      line: 'nuts',
      archived: true,
      pdf: '/docs/raisins.pdf',
      spec: true,
      img: 'prod-pasas',
      alt: { en: 'Pouch of Hadeté sun-dried raisins', es: 'Bolsa de pasas de uva Hadeté secadas al sol' },
      name: { en: 'Sun-dried raisins', es: 'Pasas de uva secadas al sol' },
      sci: 'Vitis vinifera · Flame seedless, Sultanina',
      key: { en: 'Sun-dried', es: 'Secado al sol' },
      bulk: [
        ['origin', 'San Juan — Tulum and Zonda', 'San Juan — Tulum y Zonda'],
        ['drying', 'Sun-dried, no added sugar', 'Secado al sol, sin azúcar agregada'],
        ['grades', 'Jumbo · Medium · Small', 'Jumbo · Medium · Small'],
        ['bulk', '10 kg cartons', 'Cajas de 10 kg'],
        ['hscode', '0806.20', '0806.20']
      ],
      retail: [
        ['origin', 'San Juan — Tulum and Zonda', 'San Juan — Tulum y Zonda'],
        ['addedsugar', 'None', 'Sin agregado'],
        ['netweight', '1 kg pouch', 'Bolsa de 1 kg'],
        ['unitspercase', 'To confirm', 'A confirmar'],
        ['shelflife', '12 months', '12 meses'],
        ['storage', 'Below 18 °C', 'Por debajo de 18 °C']
      ]
    },
    {
      id: 'pecan',
      line: 'nuts',
      archived: true,
      pdf: '/docs/pecan-nuts.pdf',
      spec: true,
      img: 'prod-pecan',
      alt: { en: 'Pouch of Hadeté pecan nuts', es: 'Bolsa de nueces pecán Hadeté' },
      name: { en: 'Pecan nuts', es: 'Nueces pecán' },
      sci: 'Carya illinoinensis',
      key: { en: 'Moisture ≤ 5 %', es: 'Humedad ≤ 5 %' },
      bulk: [
        ['origin', 'La Rioja', 'La Rioja'],
        ['form', 'Shelled halves', 'Mitades peladas'],
        ['moisture', '≤ 5 %', '≤ 5 %'],
        ['allergen', 'Tree nut', 'Fruto de cáscara'],
        ['bulk', 'To confirm', 'A confirmar'],
        ['hscode', '0802.12', '0802.12']
      ],
      retail: [
        ['origin', 'La Rioja', 'La Rioja'],
        ['form', 'Shelled halves', 'Mitades peladas'],
        ['netweight', '500 g', '500 g'],
        ['allergen', 'Tree nut', 'Fruto de cáscara'],
        ['unitspercase', 'To confirm', 'A confirmar'],
        ['shelflife', '12 months', '12 meses']
      ]
    },
    {
      id: 'mung',
      line: 'pulses',
      archived: true,
      pdf: '/docs/mung-beans.pdf',
      spec: true,
      img: 'prod-mung',
      alt: { en: 'Bag of Hadeté organic mung beans', es: 'Bolsa de poroto mung orgánico Hadeté' },
      name: { en: 'Mung beans', es: 'Poroto mung' },
      sci: 'Vigna radiata · Cristal, Satén II, Esmeralda',
      key: { en: 'Germination ≥ 92 %', es: 'Germinación ≥ 92 %' },
      bulk: [
        ['origin', 'Salta · Jujuy · Tucumán · Córdoba', 'Salta · Jujuy · Tucumán · Córdoba'],
        ['germ', '≥ 92 %', '≥ 92 %'],
        ['moisture', '≤ 8 %', '≤ 8 %'],
        ['purity', '≥ 99.5 %', '≥ 99,5 %'],
        ['bulk', '25 kg · 1,000 kg bags', '25 kg · 1.000 kg'],
        ['hscode', '0713.31', '0713.31']
      ],
      retail: [
        ['origin', 'Salta · Jujuy · Tucumán · Córdoba', 'Salta · Jujuy · Tucumán · Córdoba'],
        ['grade', 'Sprouting grade', 'Grado para brotes'],
        ['netweight', '500 g', '500 g'],
        ['unitspercase', 'To confirm', 'A confirmar'],
        ['shelflife', '24 months', '24 meses'],
        ['storage', 'Cool and dry', 'Fresco y seco']
      ]
    },
    {
      id: 'alubia',
      line: 'pulses',
      archived: true,
      pdf: '/docs/alubia-beans.pdf',
      spec: true,
      img: 'prod-alubia',
      alt: { en: 'Pouch of Hadeté alubia beans', es: 'Bolsa de porotos alubia Hadeté' },
      name: { en: 'Alubia beans', es: 'Porotos alubia' },
      sci: 'Phaseolus vulgaris',
      key: { en: 'Food grade', es: 'Grado alimentario' },
      bulk: [
        ['origin', 'Salta · Jujuy · Tucumán', 'Salta · Jujuy · Tucumán'],
        ['grade', 'Food grade', 'Grado alimentario'],
        ['calibre', 'To confirm', 'A confirmar'],
        ['moisture', 'To confirm', 'A confirmar'],
        ['bulk', 'To confirm', 'A confirmar'],
        ['hscode', '0713.33', '0713.33']
      ],
      retail: [
        ['origin', 'Salta · Jujuy · Tucumán', 'Salta · Jujuy · Tucumán'],
        ['grade', 'Food grade', 'Grado alimentario'],
        ['netweight', '500 g', '500 g'],
        ['unitspercase', 'To confirm', 'A confirmar'],
        ['shelflife', 'To confirm', 'A confirmar'],
        ['storage', 'Cool and dry', 'Fresco y seco']
      ]
    },
    {
      id: 'lentil',
      line: 'pulses',
      archived: true,
      spec: false,
      img: null,
      alt: { en: 'Pouch of Hadeté lentils (photo coming soon)', es: 'Bolsa de lentejas Hadeté (foto próximamente)' },
      name: { en: 'Lentils', es: 'Lentejas' },
      sci: 'Lens culinaris',
      key: { en: 'Food grade', es: 'Grado alimentario' },
      bulk: [
        ['origin', 'Argentina', 'Argentina'],
        ['grade', 'Food grade', 'Grado alimentario'],
        ['calibre', 'To confirm', 'A confirmar'],
        ['moisture', 'To confirm', 'A confirmar'],
        ['bulk', 'To confirm', 'A confirmar'],
        ['hscode', '0713.40', '0713.40']
      ],
      retail: [
        ['origin', 'Argentina', 'Argentina'],
        ['grade', 'Food grade', 'Grado alimentario'],
        ['netweight', '500 g', '500 g'],
        ['unitspercase', 'To confirm', 'A confirmar'],
        ['shelflife', 'To confirm', 'A confirmar'],
        ['storage', 'Cool and dry', 'Fresco y seco']
      ]
    },
    {
      id: 'chickpea',
      line: 'pulses',
      name: { en: 'Chickpeas', es: 'Garbanzos' },
      /* same brand → size → variety pattern as the oils, with a single size
         per brand instead of 500/250 ml — chickpeas don't have a second
         retail format today, but the shape stays ready for one */
      variants: {
        genus: 'Cicer arietinum',
        specCommon: [
          ['grade', 'Food grade', 'Grado alimentario'],
          ['calibre', 'To confirm', 'A confirmar'],
          ['moisture', 'To confirm', 'A confirmar'],
          ['unitspercase', 'To confirm', 'A confirmar'],
          ['shelflife', 'To confirm', 'A confirmar'],
          ['storage', 'Cool and dry', 'Fresco y seco'],
          ['hscode', '0713.20', '0713.20']
        ],
        brands: [
          {
            id: 'bulk',
            label: { en: 'Bulk', es: 'Granel' },
            sizes: [
              {
                id: 'bulk',
                label: { en: 'Bulk', es: 'Granel' },
                rowKey: 'bulk',
                netweight: { en: 'To confirm', es: 'A confirmar' },
                varieties: [
                  { id: 'chickpea', name: { en: 'Chickpeas', es: 'Garbanzos' }, origin: { en: 'Argentina', es: 'Argentina' },
                    img: null, alt: { en: 'Chickpeas in bulk (photo coming soon)', es: 'Garbanzos a granel (foto próximamente)' },
                    pdf: null }
                ]
              }
            ]
          },
          {
            id: 'hadete',
            label: { en: 'Hadeté brand', es: 'Marca Hadeté' },
            sizes: [
              {
                id: '500g',
                label: { en: '500 g', es: '500 g' },
                netweight: { en: '500 g pouch', es: 'Bolsa de 500 g' },
                varieties: [
                  { id: 'chickpea', name: { en: 'Chickpeas', es: 'Garbanzos' }, origin: { en: 'Argentina', es: 'Argentina' },
                    img: null, alt: { en: 'Pouch of Hadeté chickpeas (photo coming soon)', es: 'Bolsa de garbanzos Hadeté (foto próximamente)' },
                    pdf: null }
                ]
              }
            ]
          },
          {
            id: 'retail',
            label: { en: 'Private label', es: 'Marca privada' },
            sizes: [
              {
                id: '500g',
                label: { en: '500 g', es: '500 g' },
                netweight: { en: '500 g pouch', es: 'Bolsa de 500 g' },
                img: null, alt: { en: 'Unlabelled chickpea pouch, ready for your own label (photo coming soon)', es: 'Bolsa de garbanzos sin etiquetar, lista para tu marca (foto próximamente)' },
                varieties: [
                  { id: 'chickpea', name: { en: 'Chickpeas', es: 'Garbanzos' }, origin: { en: 'Argentina', es: 'Argentina' }, pdf: null }
                ]
              }
            ]
          }
        ]
      }
    },
    {
      id: 'pea',
      line: 'pulses',
      archived: true,
      spec: false,
      img: null,
      alt: { en: 'Pouch of Hadeté peas (photo coming soon)', es: 'Bolsa de arvejas Hadeté (foto próximamente)' },
      name: { en: 'Peas', es: 'Arvejas' },
      sci: 'Pisum sativum',
      key: { en: 'Food grade', es: 'Grado alimentario' },
      bulk: [
        ['origin', 'Argentina', 'Argentina'],
        ['grade', 'Food grade', 'Grado alimentario'],
        ['calibre', 'To confirm', 'A confirmar'],
        ['moisture', 'To confirm', 'A confirmar'],
        ['bulk', 'To confirm', 'A confirmar'],
        ['hscode', '0713.10', '0713.10']
      ],
      retail: [
        ['origin', 'Argentina', 'Argentina'],
        ['grade', 'Food grade', 'Grado alimentario'],
        ['netweight', '500 g', '500 g'],
        ['unitspercase', 'To confirm', 'A confirmar'],
        ['shelflife', 'To confirm', 'A confirmar'],
        ['storage', 'Cool and dry', 'Fresco y seco']
      ]
    },
    {
      id: 'paprika',
      line: 'spices',
      archived: true,
      pdf: '/docs/smoked-paprika.pdf',
      spec: true,
      img: 'prod-pimenton',
      alt: { en: 'Jar of Hadeté smoked paprika', es: 'Frasco de pimentón ahumado Hadeté' },
      name: { en: 'Smoked paprika', es: 'Pimentón ahumado' },
      sci: 'Capsicum annuum',
      key: { en: 'Colour ≥ 120 ASTA', es: 'Color ≥ 120 ASTA' },
      bulk: [
        ['origin', 'Argentina', 'Argentina'],
        ['colour', '≥ 120 ASTA', '≥ 120 ASTA'],
        ['process', 'Oak-smoked, stone-ground', 'Ahumado en roble, molido a piedra'],
        ['moisture', 'To confirm', 'A confirmar'],
        ['bulk', 'To confirm', 'A confirmar'],
        ['hscode', '0904.22', '0904.22']
      ],
      retail: [
        ['origin', 'Argentina', 'Argentina'],
        ['colour', '≥ 120 ASTA', '≥ 120 ASTA'],
        ['netweight', '100 g', '100 g'],
        ['unitspercase', 'To confirm', 'A confirmar'],
        ['shelflife', '24 months', '24 meses'],
        ['storage', 'Away from light', 'Al resguardo de la luz']
      ]
    },
    {
      id: 'cumin',
      line: 'spices',
      archived: true,
      pdf: '/docs/cumin-seeds.pdf',
      spec: false,
      img: 'prod-comino',
      alt: { en: 'Jar of Hadeté cumin seeds', es: 'Frasco de comino en grano Hadeté' },
      name: { en: 'Cumin seeds', es: 'Comino en grano' },
      sci: 'Cuminum cyminum',
      key: { en: 'Whole seed', es: 'Grano entero' },
      bulk: [
        ['origin', 'Argentina', 'Argentina'],
        ['purity', 'To confirm', 'A confirmar'],
        ['volatileoil', 'To confirm', 'A confirmar'],
        ['moisture', 'To confirm', 'A confirmar'],
        ['bulk', 'To confirm', 'A confirmar'],
        ['hscode', '0909.31', '0909.31']
      ],
      retail: [
        ['origin', 'Argentina', 'Argentina'],
        ['netweight', '100 g', '100 g'],
        ['purity', 'To confirm', 'A confirmar'],
        ['unitspercase', 'To confirm', 'A confirmar'],
        ['shelflife', 'To confirm', 'A confirmar'],
        ['storage', 'Cool and dry', 'Fresco y seco']
      ]
    },
    {
      id: 'pasta',
      line: 'industrial',
      archived: true,
      pdf: '/docs/dried-pasta.pdf',
      spec: false,
      img: 'prod-fideos',
      alt: { en: 'Box of Hadeté dried pasta, Spaghetti N.5', es: 'Caja de fideos secos Hadeté, Spaghetti N.5' },
      name: { en: 'Dried pasta', es: 'Fideos secos' },
      sci: 'Spaghetti N.5',
      key: { en: 'Contains gluten', es: 'Contiene gluten' },
      bulk: [
        ['origin', 'Argentina', 'Argentina'],
        ['cut', 'Spaghetti N.5', 'Spaghetti N.5'],
        ['allergen', 'Gluten', 'Gluten'],
        ['semolina', 'To confirm', 'A confirmar'],
        ['case', 'To confirm', 'A confirmar'],
        ['hscode', '1902.19', '1902.19']
      ],
      retail: [
        ['origin', 'Argentina', 'Argentina'],
        ['cut', 'Spaghetti N.5', 'Spaghetti N.5'],
        ['allergen', 'Gluten', 'Gluten'],
        ['netweight', '500 g', '500 g'],
        ['unitspercase', 'To confirm', 'A confirmar'],
        ['shelflife', 'To confirm', 'A confirmar']
      ]
    }
  ]
};
