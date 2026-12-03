/* ========================================================================
       1. ARCHITECTURAL PALETTES, SVG FALLBACK, SHADE MAP & INGREDIENT ENGINE
       ======================================================================== */
    const PALETTES = {
      kyoto:      { label: "Kyoto Lab",       dark: "#131A24", accent: "#1CA3EC", light: "#F7F8FA" },
      terracotta: { label: "Terracotta Clay", dark: "#1E1611", accent: "#F28544", light: "#FBF8F3" },
      sage:       { label: "Botanical Sage",  dark: "#16211C", accent: "#6ECB8B", light: "#F4F6F4" }
    };

    const SHADE_SWATCHES = {
      "Sheer Rose": "#D88C9A",
      "Warm Terracotta": "#C86D51",
      "Spiced Berry": "#7C3246",
      "Porcelain": "#F2DFD3",
      "Sand": "#DFBD9F",
      "Honey": "#C59267",
      "Espresso": "#5E3A28",
      "Rose Quartz": "#E6A8B8",
      "Nephrite Jade": "#5B9A82"
    };

    const SAFETY_LABELS = {
      fragranceFree: "Fragrance-Free",
      parabenFree: "Paraben-Free",
      sulfateFree: "Sulfate-Free",
      fungalAcneSafe: "Fungal-Acne Safe",
      reefSafe: "Reef-Safe",
      pregnancySafe: "Pregnancy-Conscious"
    };

    // Curated INCI ingredient reference database (fixed limonene safety field)
    const INGREDIENT_DB = {
      "aqua": { role: "Solvent / Carrier", safety: "Clean", score: 98, flags: [], notes: "Purified deionized water base calibrated to skin-neutral pH." },
      "water": { role: "Solvent / Carrier", safety: "Clean", score: 98, flags: [], notes: "Purified aqueous carrier for water-soluble actives." },
      "glycerin": { role: "Humectant", safety: "Clean", score: 98, flags: ["Fungal-Acne Safe"], notes: "Plant-derived osmotic humectant that draws moisture into the stratum corneum." },
      "niacinamide": { role: "Vitamin B3 / Barrier & Tone", safety: "Clean", score: 97, flags: ["Fungal-Acne Safe", "Pregnancy-Conscious"], notes: "Stimulates endogenous ceramide synthesis and regulates sebum visibility." },
      "sodium hyaluronate": { role: "Humectant / Hydration", safety: "Clean", score: 98, flags: ["Fungal-Acne Safe", "Pregnancy-Conscious"], notes: "Low- and mid-weight hyaluronic salt for multi-depth dermal hydration." },
      "squalane": { role: "Emollient / Biomimetic Lipid", safety: "Clean", score: 99, flags: ["Fungal-Acne Safe", "Reef-Safe", "Pregnancy-Conscious"], notes: "100% olive-derived hydrogenated squalene; non-comedogenic and oxidation-stable." },
      "ceramide np": { role: "Barrier Lipid", safety: "Clean", score: 98, flags: ["Fungal-Acne Safe", "Pregnancy-Conscious"], notes: "Skin-identical stereochemical ceramide that repairs lamellar lipid bilayers." },
      "butyrospermum parkii butter": { role: "Rich Emollient / Shea", safety: "Clean", score: 94, flags: ["Reef-Safe", "Pregnancy-Conscious"], notes: "Unrefined cold-pressed shea lipids rich in cinnamic acid esters and phytosterols." },
      "avena sativa kernel oil": { role: "Oat Lipid / Soothing", safety: "Clean", score: 97, flags: ["Fungal-Acne Safe", "Pregnancy-Conscious"], notes: "Rich in polar ceramides and beta-glucans to calm reactive skin." },
      "bakuchiol": { role: "Phyto-Actif / Renewal", safety: "Clean", score: 95, flags: ["Pregnancy-Conscious"], notes: "99% pure babchi seed meroterpene offering retinoid-like collagen support without irritation." },
      "rosa canina seed oil": { role: "Rosehip / Essential Fatty Acids", safety: "Clean", score: 96, flags: ["Pregnancy-Conscious"], notes: "Cold-pressed Andean rosehip oil rich in linoleic and alpha-linolenic acids." },
      "tocopherol": { role: "Vitamin E / Antioxidant", safety: "Clean", score: 97, flags: ["Reef-Safe", "Pregnancy-Conscious"], notes: "Natural D-alpha-tocopherol protecting unsaturated botanical lipids from peroxidation." },
      "sodium cocoyl glycinate": { role: "Mild Amino Surfactant", safety: "Clean", score: 96, flags: ["Sulfate-Free", "Fungal-Acne Safe"], notes: "Glycine-derived anionic cleanser that lifts sebum without disrupting tight junctions." },
      "camellia sinensis leaf extract": { role: "Green Tea / Antioxidant", safety: "Clean", score: 97, flags: ["Fungal-Acne Safe", "Pregnancy-Conscious"], notes: "Standardized EGCG polyphenol extract neutralizing free-radical oxidative stress." },
      "panthenol": { role: "Pro-Vitamin B5 / Soothing", safety: "Clean", score: 98, flags: ["Fungal-Acne Safe", "Pregnancy-Conscious"], notes: "Converts to pantothenic acid in skin to accelerate transepidermal barrier recovery." },
      "camellia japonica seed oil": { role: "Botanical Lipid", safety: "Clean", score: 96, flags: ["Pregnancy-Conscious"], notes: "Cold-pressed Tsubaki seed oil high in omega-9 oleic acid for gentle makeup dissolution." },
      "tanacetum annuum flower oil": { role: "Blue Tansy / Calming", safety: "Low Concern", score: 88, flags: ["Essential Oil"], notes: "Steam-distilled Moroccan blue tansy rich in azulene chamazulene; trace aromatic component." },
      "bisabolol": { role: "Chamomile Active / Calming", safety: "Clean", score: 98, flags: ["Fungal-Acne Safe", "Pregnancy-Conscious"], notes: "Bio-identical alpha-bisabolol soothing visible redness without whole-flower allergens." },
      "garcinia indica seed butter": { role: "Kokum Butter / Emollient", safety: "Clean", score: 95, flags: ["Reef-Safe", "Pregnancy-Conscious"], notes: "Non-greasy structured botanical butter providing cushiony lip and cheek slip." },
      "rubus chamaemorus seed oil": { role: "Cloudberry / Antioxidant", safety: "Clean", score: 96, flags: ["Pregnancy-Conscious"], notes: "Arctic cloudberry lipid rich in carotenoids, phytosterols, and ellagic acid." },
      "zinc oxide": { role: "Mineral UV Filter (Non-Nano)", safety: "Clean", score: 95, flags: ["Reef-Safe", "Pregnancy-Conscious"], notes: "Photostable broad-spectrum UVA/UVB mineral scatterer safe for sensitive eyes and reefs." },
      "ectoin": { role: "Osmoprotectant / Barrier Shield", safety: "Clean", score: 98, flags: ["Fungal-Acne Safe", "Pregnancy-Conscious"], notes: "Extremophile amino derivative forming hydration shells around epidermal proteins." },
      "lactic acid": { role: "AHA Exfoliant", safety: "Low Concern", score: 86, flags: ["Photosensitizer"], notes: "Large-molecule alpha hydroxy acid that resurfaces gently while acting as a humectant." },
      "hibiscus sabdariffa flower extract": { role: "Botanical Acid / Glow", safety: "Clean", score: 93, flags: [], notes: "Natural source of pyruvic and malic organic acids to brighten dull surface cells." },
      "salix alba bark extract": { role: "Willow Bark / Pore Care", safety: "Clean", score: 92, flags: [], notes: "Standardized salicin extract providing gentle keratolytic clarity." },
      "ascorbyl glucoside": { role: "Stabilized Vitamin C", safety: "Clean", score: 96, flags: ["Pregnancy-Conscious"], notes: "Glucose-stabilized L-ascorbic acid converting gradually via epidermal alpha-glucosidase." },
      "titanium dioxide": { role: "Mineral Pigment / UV", safety: "Clean", score: 92, flags: ["Reef-Safe"], notes: "Inert mineral opacifier and UVB reflector coated for smooth dispersion." },
      "iron oxides": { role: "Mineral Pigment", safety: "Clean", score: 94, flags: ["Reef-Safe", "Pregnancy-Conscious"], notes: "Earth-mineral red, yellow, and black oxides offering visible-light tint." },
      "retinol": { role: "Retinoid / Cell Turnover", safety: "Active Caution", score: 68, flags: ["Avoid in Pregnancy", "Photosensitizer"], notes: "Potent vitamin A alcohol; can trigger retinoid dermatitis if layered with strong acids." },
      "salicylic acid": { role: "BHA Exfoliant", safety: "Active Caution", score: 74, flags: ["Check Concentration in Pregnancy"], notes: "Oil-soluble beta hydroxy acid; effective for pores but drying if over-applied." },
      "parfum": { role: "Synthetic / Mixed Fragrance", safety: "Caution", score: 42, flags: ["Allergen / Sensitizer"], notes: "Undisclosed aromatic blend; leading cause of cosmetic contact sensitivity." },
      "fragrance": { role: "Synthetic / Mixed Fragrance", safety: "Caution", score: 42, flags: ["Allergen / Sensitizer"], notes: "Undisclosed aromatic compounds; excluded from all Aurelia leave-on formulas." },
      "linalool": { role: "Fragrance Allergen", safety: "Caution", score: 48, flags: ["Allergen"], notes: "Oxidizable terpene alcohol requiring EU allergen disclosure above 0.001%." },
      "limonene": { role: "Fragrance Allergen", safety: "Caution", score: 48, flags: ["Allergen"], notes: "Citrus terpene fragrance component prone to air oxidation into sensitizing hydroperoxides." },
      "sodium lauryl sulfate": { role: "Harsh Sulfate Surfactant", safety: "Caution", score: 38, flags: ["Irritant / Stripping"], notes: "High-foaming detergent known to denature keratin and elevate transepidermal water loss." },
      "methylparaben": { role: "Paraben Preservative", safety: "Low Concern", score: 62, flags: ["Paraben"], notes: "Traditional ester preservative; excluded in favor of modern broad-spectrum bio-ferments." },
      "propylparaben": { role: "Paraben Preservative", safety: "Low Concern", score: 60, flags: ["Paraben"], notes: "Long-chain paraben preservative; avoided across Aurelia formulations." },
      "oxybenzone": { role: "Chemical UV Filter", safety: "Caution", score: 35, flags: ["Not Reef-Safe", "Hormone Concern"], notes: "Benzophenone-3 organic filter restricted in Hawaii/Palau due to coral bleaching." },
      "octinoxate": { role: "Chemical UV Filter", safety: "Caution", score: 40, flags: ["Not Reef-Safe"], notes: "Ethylhexyl methoxycinnamate UV absorber excluded from our mineral SPF protocols." }
    };

    const THEME_STORAGE_KEY = "aurelia-palette-v1";

    function applyTheme(themeKey, announce = false) {
      const key = PALETTES[themeKey] ? themeKey : "kyoto";
      if (key === "kyoto") {
        document.documentElement.removeAttribute("data-theme");
      } else {
        document.documentElement.setAttribute("data-theme", key);
      }
      try { localStorage.setItem(THEME_STORAGE_KEY, key); } catch {}
      document.querySelectorAll("[data-set-theme]").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.setTheme === key);
      });
      if (announce) {
        notify(`Palette: ${PALETTES[key].label}`);
      }
    }

    try {
      const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
      if (savedTheme && PALETTES[savedTheme]) applyTheme(savedTheme, false);
    } catch {}

    function fallbackImage(label, wide = false) {
      const activeKey = document.documentElement.getAttribute("data-theme") || "kyoto";
      const pal = PALETTES[activeKey] || PALETTES.kyoto;
      const w = wide ? 960 : 600;
      const h = wide ? 540 : 450;
      const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
          <rect width="${w}" height="${h}" fill="${pal.dark}"/>
          <circle cx="${w * 0.78}" cy="${h * 0.28}" r="${h * 0.24}" fill="${pal.accent}"/>
          <rect x="${w * 0.14}" y="${h * 0.24}" width="${w * 0.24}" height="${h * 0.52}" rx="18" fill="${pal.light}"/>
          <rect x="${w * 0.21}" y="${h * 0.14}" width="${w * 0.10}" height="${h * 0.10}" rx="4" fill="${pal.accent}"/>
          <text x="${w * 0.5}" y="${h * 0.88}" fill="${pal.light}" font-family="Inter, sans-serif" font-weight="800" font-size="22" text-anchor="middle">${label}</text>
        </svg>`;
      return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
    }

    const FREE_SHIPPING_MIN = 75;
    const STANDARD_SHIPPING = 6;

    const COLLECTION_META = {
      "Serums": "Concentrated peptide, retinoid-alternative, and hyaluronic cellular treatments.",
      "Moisturizers": "Ceramide-rich barrier emulsions and broad-spectrum mineral UV shields.",
      "Cleansers": "pH-balanced amino gels, botanical melting balms, and gentle AHA toners.",
      "Lip & Cheek": "Breathable mineral skin tints and cushiony botanical color balms.",
      "Gift Sets": "Curated multi-step glass-skin regimens and discovery travel flights."
    };

    const PRODUCTS = [
      {
        id: 1,
        name: "Luminous Peptide Serum",
        category: "Serums",
        price: 54,
        potency: 4,
        rating: 4.9,
        reviews: 318,
        safetyScore: 97,
        pao: "12M",
        ph: "pH 5.4",
        packaging: "UV-Amber Glass + Refill Pouch",
        standards: {
          fragranceFree: true,
          parabenFree: true,
          sulfateFree: true,
          fungalAcneSafe: true,
          reefSafe: true,
          pregnancySafe: true
        },
        actives: ["Palmitoyl Tripeptide-1", "Niacinamide", "Sodium Hyaluronate"],
        skinTags: ["All", "Dry", "Sensitive", "Oily"],
        routineTime: "AM & PM · After cleanse",
        ritualSteps: [
          "Dispense 2–3 drops onto damp skin immediately following Cloud Amino Gel Cleanser.",
          "Press gently across face, neck, and orbital bone until fully absorbed (30 seconds).",
          "Follow with Velvet Barrier Cream or Mineral Sun Veil SPF 40."
        ],
        featured: true,
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=85",
        notes: ["Hyaluronic Acid", "Niacinamide", "Squalane"],
        inci: ["Aqua", "Niacinamide", "Sodium Hyaluronate", "Squalane", "Panthenol", "Glycerin"],
        skinType: "All Skin Types · Glass Finish",
        weight: "30 ml / 1.0 fl oz",
        options: ["30 ml Dropper", "60 ml Studio Refill"],
        optionPriceDelta: { "30 ml Dropper": 0, "60 ml Studio Refill": 24 },
        pairsWith: [2, 7],
        description: "Multi-molecular hyaluronic complex paired with signal peptides and olive squalane to visibly plump and restore bounce."
      },
      {
        id: 2,
        name: "Velvet Barrier Cream",
        category: "Moisturizers",
        price: 48,
        potency: 5,
        rating: 4.9,
        reviews: 412,
        safetyScore: 95,
        pao: "12M",
        ph: "pH 5.2",
        packaging: "Heavyweight Flint Glass + Aluminum Tube",
        standards: {
          fragranceFree: true,
          parabenFree: true,
          sulfateFree: true,
          fungalAcneSafe: false,
          reefSafe: true,
          pregnancySafe: true
        },
        actives: ["Ceramide NP", "Avena Sativa Kernel Oil", "Butyrospermum Parkii Butter"],
        skinTags: ["All", "Dry", "Sensitive"],
        routineTime: "AM & PM · Final seal",
        ritualSteps: [
          "Warm a pearl-sized amount between fingertips to activate the triple-ceramide emulsion.",
          "Press onto cheeks, forehead, and jawline over active serums to lock in hydration.",
          "In AM routines, layer Mineral Sun Veil SPF 40 as your final protective step."
        ],
        featured: true,
        image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=800&q=85",
        notes: ["Ceramide NP", "Shea Butter", "Oat Lipid"],
        inci: ["Aqua", "Butyrospermum Parkii Butter", "Ceramide NP", "Avena Sativa Kernel Oil", "Squalane", "Glycerin"],
        skinType: "Dry & Sensitized · Cushion Satin",
        weight: "50 ml / 1.7 fl oz",
        options: ["50 ml Jar", "100 ml Studio Tube"],
        optionPriceDelta: { "50 ml Jar": 0, "100 ml Studio Tube": 28 },
        pairsWith: [1, 4],
        description: "Biomimetic triple-ceramide cocoon that replenishes depleted skin lipids and seals in 24-hour moisture."
      },
      {
        id: 3,
        name: "Rosehip & Bakuchiol Elixir",
        category: "Serums",
        price: 62,
        salePrice: 52,
        potency: 5,
        rating: 4.8,
        reviews: 204,
        safetyScore: 96,
        pao: "9M",
        ph: "Anhydrous Lipid",
        packaging: "UV-Amber Glass Dropper",
        standards: {
          fragranceFree: true,
          parabenFree: true,
          sulfateFree: true,
          fungalAcneSafe: false,
          reefSafe: true,
          pregnancySafe: true
        },
        actives: ["Bakuchiol", "Rosa Canina Seed Oil", "Tocopherol"],
        skinTags: ["All", "Dry", "Sensitive", "Oily"],
        routineTime: "PM · Treatment step",
        ritualSteps: [
          "Apply 3–4 drops in the evening after water-based serums or blended into Velvet Barrier Cream.",
          "Massage upward along contours for 20 seconds to boost microcirculation.",
          "Safe for nightly use year-round; pair with SPF 40 each morning."
        ],
        featured: true,
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=800&q=85",
        notes: ["1% Bakuchiol", "Cold-Pressed Rosehip", "Vitamin E"],
        inci: ["Rosa Canina Seed Oil", "Squalane", "Bakuchiol", "Tocopherol", "Bisabolol"],
        skinType: "Mature & Uneven Tone · Dewy Oil",
        weight: "30 ml / 1.0 fl oz",
        options: ["30 ml Dropper", "60 ml Studio Refill"],
        optionPriceDelta: { "30 ml Dropper": 0, "60 ml Studio Refill": 32 },
        pairsWith: [2, 5],
        description: "Phyto-retinol night concentrate cold-pressed from Andean rosehip seeds to refine texture without dryness."
      },
      {
        id: 4,
        name: "Cloud Amino Gel Cleanser",
        category: "Cleansers",
        price: 32,
        potency: 2,
        rating: 4.8,
        reviews: 275,
        safetyScore: 98,
        pao: "12M",
        ph: "pH 5.2",
        packaging: "Recyclable Glass Pump + Refill",
        standards: {
          fragranceFree: true,
          parabenFree: true,
          sulfateFree: true,
          fungalAcneSafe: true,
          reefSafe: true,
          pregnancySafe: true
        },
        actives: ["Sodium Cocoyl Glycinate", "Camellia Sinensis Leaf Extract", "Panthenol"],
        skinTags: ["All", "Dry", "Sensitive", "Oily"],
        routineTime: "AM & PM · Step 1 cleanse",
        ritualSteps: [
          "Lather 1–2 pumps between wet palms into a cushiony amino micro-foam.",
          "Massage gently over damp skin for 45 seconds without tugging.",
          "Rinse thoroughly with lukewarm water and pat dry with a clean towel."
        ],
        featured: false,
        image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=85",
        notes: ["Amino Acids", "Green Tea", "Panthenol"],
        inci: ["Aqua", "Sodium Cocoyl Glycinate", "Glycerin", "Camellia Sinensis Leaf Extract", "Panthenol"],
        skinType: "All Skin Types · pH 5.2 Gel",
        weight: "150 ml / 5.0 fl oz",
        options: ["150 ml Pump", "300 ml Refill"],
        optionPriceDelta: { "150 ml Pump": 0, "300 ml Refill": 18 },
        pairsWith: [1, 2],
        description: "Sulfate-free silk amino wash that lifts daily impurities while leaving the acid mantle calm and hydrated."
      },
      {
        id: 5,
        name: "Camellia Melting Cleansing Balm",
        category: "Cleansers",
        price: 38,
        potency: 3,
        rating: 4.9,
        reviews: 189,
        safetyScore: 90,
        pao: "12M",
        ph: "Anhydrous Balm",
        packaging: "Wide-Mouth Apothecary Jar",
        standards: {
          fragranceFree: false,
          parabenFree: true,
          sulfateFree: true,
          fungalAcneSafe: false,
          reefSafe: true,
          pregnancySafe: true
        },
        actives: ["Camellia Japonica Seed Oil", "Tanacetum Annuum Flower Oil", "Bisabolol"],
        skinTags: ["All", "Dry", "Sensitive"],        routineTime: "PM · First cleanse / SPF melt",
        ritualSteps: [
          "Scoop a dime-sized amount onto dry skin and massage for 30 seconds to melt mineral SPF.",
          "Add a splash of warm water to transform the balm into a silky rinse-clean milk.",
          "Follow with Cloud Amino Gel Cleanser for a complete evening double cleanse."
        ],
        featured: false,
        image: "https://images.unsplash.com/photo-1570194065650-d99fb4b38b15?auto=format&fit=crop&w=800&q=85",
        notes: ["Camellia Oil", "Blue Tansy", "Bisabolol"],
        inci: ["Camellia Japonica Seed Oil", "Squalane", "Glycerin", "Bisabolol", "Tanacetum Annuum Flower Oil"],
        skinType: "Dry & Combination · Milk Emulsion",
        weight: "80 g / 2.8 oz",
        options: ["80 g Jar", "160 g Refill"],
        optionPriceDelta: { "80 g Jar": 0, "160 g Refill": 26 },
        pairsWith: [4, 3],
        description: "Sorbet-to-oil botanical balm infused with Moroccan blue tansy to dissolve mineral SPF and long-wear pigment."
      },
      {
        id: 6,
        name: "Dewy Tinted Lip & Cheek Balm",
        category: "Lip & Cheek",
        price: 26,
        potency: 2,
        rating: 4.8,
        reviews: 231,
        safetyScore: 95,
        pao: "18M",
        ph: "Anhydrous Balm",
        packaging: "Recyclable Monomaterial Compact",
        standards: {
          fragranceFree: true,
          parabenFree: true,
          sulfateFree: true,
          fungalAcneSafe: false,
          reefSafe: true,
          pregnancySafe: true
        },
        actives: ["Garcinia Indica Seed Butter", "Rubus Chamaemorus Seed Oil", "Iron Oxides"],
        skinTags: ["All", "Dry", "Sensitive", "Oily"],
        routineTime: "AM · Lip & cheek tint",
        ritualSteps: [
          "Tap onto the apples of cheeks with clean ring fingers and blend outward toward temples.",
          "Press onto lips for a sheer botanical stain; layer twice for richer depth.",
          "Can be worn over Mineral Sun Veil SPF 40 without disturbing UV coverage."
        ],
        featured: true,
        image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=85",
        notes: ["Kokum Butter", "Cloudberry", "Mineral Pigment"],
        inci: ["Garcinia Indica Seed Butter", "Squalane", "Rubus Chamaemorus Seed Oil", "Tocopherol", "Iron Oxides"],
        skinType: "All Skin Tones · Translucent Glow",
        weight: "12 g / 0.42 oz",
        options: ["Sheer Rose", "Warm Terracotta", "Spiced Berry"],
        optionPriceDelta: { "Sheer Rose": 0, "Warm Terracotta": 0, "Spiced Berry": 0 },
        pairsWith: [1, 9],
        description: "Cushiony botanical tint melted with Arctic cloudberry seed oil for effortless watercolor flush on lips and cheeks."
      },
      {
        id: 7,
        name: "Mineral Sun Veil SPF 40",
        category: "Moisturizers",
        price: 42,
        potency: 3,
        rating: 4.7,
        reviews: 164,
        safetyScore: 96,
        pao: "12M",
        ph: "pH 6.2",
        packaging: "Airless UV-Protected Pump",
        standards: {
          fragranceFree: true,
          parabenFree: true,
          sulfateFree: true,
          fungalAcneSafe: true,
          reefSafe: true,
          pregnancySafe: true
        },
        actives: ["Zinc Oxide", "Ectoin", "Bisabolol"],
        skinTags: ["All", "Dry", "Sensitive", "Oily"],
        routineTime: "AM · Daily UV shield",
        ritualSteps: [
          "Apply two full finger-lengths evenly across face, ears, and neck 15 minutes before sun exposure.",
          "Allow 60 seconds for the non-nano zinc emulsion to self-level to a zero-cast velvet sheen.",
          "Reapply every 2 hours during direct outdoor exposure."
        ],
        featured: false,
        image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=800&q=85",
        notes: ["Non-Nano Zinc", "Ectoin", "Bisabolol"],
        inci: ["Aqua", "Zinc Oxide", "Ectoin", "Bisabolol", "Glycerin", "Squalane"],
        skinType: "Sensitive & Reactive · Velvet Sheen",
        weight: "50 ml / 1.7 fl oz",
        options: ["Sheer Tint", "Invisible Universal"],
        optionPriceDelta: { "Sheer Tint": 0, "Invisible Universal": 0 },
        pairsWith: [1, 2],
        description: "Featherlight 100% mineral broad-spectrum UV shield fortified with cellular stress-protectant ectoin."
      },
      {
        id: 8,
        name: "Hibiscus AHA Resurfacing Toner",
        category: "Cleansers",
        price: 36,
        salePrice: 30,
        potency: 4,
        rating: 4.8,
        reviews: 148,
        safetyScore: 87,
        pao: "12M",
        ph: "pH 3.9",
        packaging: "Frosted Apothecary Glass",
        standards: {
          fragranceFree: true,
          parabenFree: true,
          sulfateFree: true,
          fungalAcneSafe: true,
          reefSafe: true,
          pregnancySafe: false
        },
        actives: ["Lactic Acid", "Hibiscus Sabdariffa Flower Extract", "Salix Alba Bark Extract"],
        skinTags: ["All", "Oily"],
        routineTime: "PM (2–3x/wk) · Pair with SPF in AM",
        ritualSteps: [
          "Sweep over clean, dry skin in the evening 2–3 times per week using palms or reusable cotton.",
          "Wait 60 seconds before applying Luminous Peptide Serum or Velvet Barrier Cream.",
          "Avoid pairing on the same night as strong retinoids; always wear SPF 40 the next morning."
        ],
        featured: false,
        image: "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=800&q=85",
        notes: ["5% Lactic Acid", "Hibiscus", "Willow Bark"],
        inci: ["Aqua", "Lactic Acid", "Hibiscus Sabdariffa Flower Extract", "Salix Alba Bark Extract", "Glycerin"],
        skinType: "Dull & Congested · Clarifying",
        weight: "120 ml / 4.0 fl oz",
        options: ["120 ml Bottle", "240 ml Refill"],
        optionPriceDelta: { "120 ml Bottle": 0, "240 ml Refill": 22 },
        pairsWith: [1, 7],
        description: "Gentle floral acid essence that sweeps away surface buildup and boosts natural luminosity overnight."
      },
      {
        id: 9,
        name: "Satin Mineral Skin Tint",
        category: "Lip & Cheek",
        price: 44,
        potency: 3,
        rating: 4.9,
        reviews: 229,
        safetyScore: 95,
        pao: "12M",
        ph: "pH 5.6",
        packaging: "Dropper Glass Vessel",
        standards: {
          fragranceFree: true,
          parabenFree: true,
          sulfateFree: true,
          fungalAcneSafe: true,
          reefSafe: true,
          pregnancySafe: true
        },
        actives: ["Squalane", "Ascorbyl Glucoside", "Iron Oxides"],
        skinTags: ["All", "Dry", "Sensitive", "Oily"],
        routineTime: "AM · Complexion & antioxidant",
        ritualSteps: [
          "Shake well before dispensing 3–4 drops onto fingertips.",
          "Blend from center of face outward over moisturizer or Mineral Sun Veil SPF 40.",
          "Layer lightly over redness or under-eye area for breathable second-skin coverage."
        ],
        featured: false,
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=85",
        notes: ["Squalane", "Mineral Pigments", "Vitamin C"],
        inci: ["Aqua", "Squalane", "Ascorbyl Glucoside", "Titanium Dioxide", "Iron Oxides", "Glycerin"],
        skinType: "All Skin Types · Second-Skin Satin",
        weight: "30 ml / 1.0 fl oz",
        options: ["Porcelain", "Sand", "Honey", "Espresso"],
        optionPriceDelta: { "Porcelain": 0, "Sand": 0, "Honey": 0, "Espresso": 0 },
        pairsWith: [6, 7],
        description: "Serum-infused mineral complexion tint offering breathable sheer-to-light coverage with antioxidant protection."
      },
      {
        id: 10,
        name: "Gua Sha & Cryo Sculpt Duo",
        category: "Lip & Cheek",
        price: 46,
        potency: 2,
        rating: 4.7,
        reviews: 112,
        safetyScore: 99,
        pao: "Lifetime",
        ph: "Non-Reactive Tool",
        packaging: "Linen-Lined Keepsake Box",
        standards: {
          fragranceFree: true,
          parabenFree: true,
          sulfateFree: true,
          fungalAcneSafe: true,
          reefSafe: true,
          pregnancySafe: true
        },
        actives: ["Rose Quartz / Jade Stone", "Medical Grade Steel"],
        skinTags: ["All", "Dry", "Sensitive", "Oily"],
        routineTime: "AM & PM · Glide over serum/oil",
        ritualSteps: [
          "Apply 3 drops of Rosehip & Bakuchiol Elixir or Luminous Peptide Serum for friction-free slip.",
          "Hold stone at a 15-degree angle and sweep upward from collarbone to jawline and brow.",
          "Finish with chilled stainless cryo roller under eyes for 60 seconds; wash with warm soap after use."
        ],
        featured: false,
        image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=800&q=85",
        notes: ["Hand-Carved Stone", "Surgical Stainless", "Lymphatic Contour"],
        inci: ["Squalane", "Panthenol"],
        skinType: "Facial Contour · Cooling Ritual",
        weight: "2-Piece Sculpt Set",
        options: ["Rose Quartz", "Nephrite Jade"],
        optionPriceDelta: { "Rose Quartz": 0, "Nephrite Jade": 4 },
        pairsWith: [3, 2],
        description: "Precision facial sculpting stone paired with a thermal cryo roller to depuff and enhance serum absorption."
      },
      {
        id: 11,
        name: "Daily Glass-Skin Ritual Set",
        category: "Gift Sets",
        price: 128,
        salePrice: 108,
        potency: 4,
        rating: 5.0,
        reviews: 196,
        safetyScore: 97,
        pao: "12M",
        ph: "pH 5.2–5.4",
        packaging: "Reusable Linen Collector Box",
        standards: {
          fragranceFree: true,
          parabenFree: true,
          sulfateFree: true,
          fungalAcneSafe: true,
          reefSafe: true,
          pregnancySafe: true
        },
        actives: ["Sodium Cocoyl Glycinate", "Niacinamide", "Ceramide NP"],
        skinTags: ["All", "Dry", "Sensitive"],
        routineTime: "AM & PM · Full 3-Step Protocol",
        ritualSteps: [
          "Step 1: Cleanse morning and night with Cloud Amino Gel Cleanser.",
          "Step 2: Press 2–3 drops of Luminous Peptide Serum onto damp skin.",
          "Step 3: Seal with Velvet Barrier Cream to lock in 24-hour lamellar hydration."
        ],
        featured: false,
        image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=800&q=85",
        notes: ["Amino Cleanser", "Peptide Serum", "Barrier Cream"],
        inci: ["Aqua", "Sodium Cocoyl Glycinate", "Niacinamide", "Sodium Hyaluronate", "Ceramide NP", "Squalane"],
        skinType: "Complete 3-Step Regimen",
        weight: "3 Full-Size Vessels",
        options: ["Dry / Sensitive", "Balanced / Combination"],
        optionPriceDelta: { "Dry / Sensitive": 0, "Balanced / Combination": 0 },
        pairsWith: [7, 6],
        description: "Our signature three-step daily barrier regimen housed in a reusable linen-wrapped apothecary collector box."
      },
      {
        id: 12,
        name: "Complete Apothecary Discovery Flight",
        category: "Gift Sets",
        price: 85,
        potency: 3,
        rating: 4.8,
        reviews: 141,
        safetyScore: 96,
        pao: "12M",
        ph: "pH Balanced",
        packaging: "4 Refillable Glass Miniatures",
        standards: {
          fragranceFree: true,
          parabenFree: true,
          sulfateFree: true,
          fungalAcneSafe: false,
          reefSafe: true,
          pregnancySafe: true
        },
        actives: ["Bakuchiol", "Sodium Hyaluronate", "Ceramide NP"],
        skinTags: ["All", "Dry", "Sensitive", "Oily"],
        routineTime: "AM & PM · Travel Flight",
        ritualSteps: [
          "AM Ritual: Apply Luminous Peptide Serum followed by Velvet Barrier Cream.",
          "PM Ritual: Melt away the day with Camellia Cleansing Balm, then seal with Bakuchiol Elixir.",
          "Refillable glass vials are TSA-compliant and eligible for studio replenishment."
        ],
        featured: false,
        image: "https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=800&q=85",
        notes: ["Peptide Serum", "Bakuchiol Elixir", "Barrier Cream + Balm"],
        inci: ["Aqua", "Sodium Hyaluronate", "Bakuchiol", "Ceramide NP", "Squalane"],
        skinType: "All Skin Types · Travel Sizes",
        weight: "4 Deluxe Glass Miniatures",
        options: ["Universal Ritual"],
        optionPriceDelta: { "Universal Ritual": 0 },
        pairsWith: [4, 7],
        description: "Four travel-ready glass miniatures formulated to experience our complete day-to-night clinical routine."
      }
    ];

    const SEED_REVIEWS = {
      1: [
        { author: "Mina K.", skin: "Combination / Sensitive", rating: 5, date: "2 weeks ago", title: "Zero tackiness, instant glass bounce", body: "Layers effortlessly under Mineral Sun Veil with zero pilling. My redness around the nose calmed within four days." },
        { author: "David R.", skin: "Dry / Dehydrated", rating: 5, date: "1 month ago", title: "Staple peptide serum", body: "Love that every single ingredient and pH is disclosed. Refill pouch makes restocking effortless." }
      ],
      2: [
        { author: "Claire B.", skin: "Dry & Barrier-Impaired", rating: 5, date: "3 weeks ago", title: "Rescued my winter barrier", body: "Rich ceramide cushion without heavy petrolatum suffocation. Woke up with calm, supple skin after one night." },
        { author: "Sora T.", skin: "Sensitive", rating: 5, date: "1 month ago", title: "Truly fragrance-free comfort", body: "No essential oils or perfume, just pure oat lipid and ceramide relief." }
      ],
      3: [
        { author: "Hannah L.", skin: "Normal / Fine Lines", rating: 5, date: "2 weeks ago", title: "Retinol results with zero flaking", body: "I use 3 drops every night over Peptide Serum. Smooths texture gently and smells purely of cold-pressed rosehip." }
      ],
      4: [
        { author: "Kenji M.", skin: "Oily / Blemish-Prone", rating: 5, date: "1 week ago", title: "Clean rinse, never tight", body: "pH 5.2 makes all the difference. Removes sweat and light sunscreen without stripping." }
      ],
      5: [
        { author: "Nadia P.", skin: "Dry / Combination", rating: 5, date: "3 weeks ago", title: "Melts mineral SPF in seconds", body: "Emulsifies completely with warm water and leaves zero cloudy film." }
      ],
      6: [
        { author: "Amara O.", skin: "Medium-Deep / Dry", rating: 5, date: "2 weeks ago", title: "Spiced Berry is stunning", body: "Feels like a true lip treatment rather than waxy makeup. Gives a dewy watercolor flush on cheeks." }
      ],
      7: [
        { author: "Elena V.", skin: "Reactive / Rosacea-Prone", rating: 5, date: "10 days ago", title: "Invisible mineral zinc", body: "No white cast and zero stinging around the eyes. Ectoin keeps skin calm even in dry wind." }
      ],
      8: [
        { author: "Lucas W.", skin: "Congested / Combination", rating: 5, date: "3 weeks ago", title: "Gentle overnight clarity", body: "Using this twice a week cleared rough texture on my forehead without sensitivity." }
      ],
      9: [
        { author: "Priya S.", skin: "Balanced", rating: 5, date: "2 weeks ago", title: "Looks like real hydrated skin", body: "Honey matches seamlessly and wears cleanly for 8+ hours." }
      ],
      10: [
        { author: "Jules D.", skin: "All Skin Types", rating: 5, date: "1 month ago", title: "Morning depuffing ritual", body: "Keeping the cryo roller in the fridge for morning jawline sculpting is unmatched." }
      ],
      11: [
        { author: "Rachel G.", skin: "Sensitive", rating: 5, date: "2 weeks ago", title: "Best three-step routine", body: "Bought this as a reset for my routine and every single piece works in harmony." }
      ],
      12: [
        { author: "Tessa H.", skin: "Combination", rating: 5, date: "3 weeks ago", title: "Ideal travel kit", body: "Generous glass miniatures that lasted a full two-week trip." }
      ]
    };

    const SAMPLE_INCI_LABELS = {
      clean: "Aqua, Sodium Hyaluronate, Niacinamide, Squalane, Ceramide NP, Panthenol, Tocopherol",
      sensitizer: "Aqua, Glycerin, Lactic Acid, Parfum, Limonene, Retinol, Salicylic Acid",
      mixed: "Aqua, Sodium Cocoyl Glycinate, Bakuchiol, Rosa Canina Seed Oil, Methylparaben, Oxybenzone"
    };

    const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];

    function money(n) {
      return "$" + Number(n).toFixed(2);
    }

    function unitPrice(p, option = null) {
      const base = typeof p.salePrice === "number" ? p.salePrice : p.price;
      const chosenOpt = option || (p.options && p.options[0]);
      const delta = (p.optionPriceDelta && chosenOpt && p.optionPriceDelta[chosenOpt]) || 0;
      return base + delta;
    }

    function getRiskLabel(score) {
      if (score >= 94) return { label: "Excellent", cls: "risk-excellent" };
      if (score >= 85) return { label: "Good", cls: "risk-good" };
      return { label: "Caution", cls: "risk-caution" };
    }

    function lookupIngredient(rawName) {
      const clean = rawName.trim().toLowerCase().replace(/[^a-z0-9\s/-]/g, "");
      if (!clean) return null;
      if (INGREDIENT_DB[clean]) {
        return { name: rawName.trim(), ...INGREDIENT_DB[clean] };
      }
      for (const [key, entry] of Object.entries(INGREDIENT_DB)) {
        if (clean.includes(key) || key.includes(clean)) {
          return { name: rawName.trim(), ...entry };
        }
      }
      return {
        name: rawName.trim(),
        role: "Botanical / Cosmetic Ingredient",
        safety: "Clean / Unflagged",
        score: 91,
        flags: ["No Known High-Risk Flag"],
        notes: "Standard cosmetic emollient or botanical extract with no known sensitizer alerts."
      };
    }

    function analyzeCustomInci(text) {
      const tokens = text
        .split(/[,;\n]+/)
        .map(s => s.trim())
        .filter(Boolean);

      if (tokens.length === 0) {
        return {
          items: [],
          score: 0,
          verdict: "Enter ingredients to scan",
          warnings: [],
          matches: []
        };
      }

      const items = tokens.map(lookupIngredient);
      const avgScore = Math.round(items.reduce((acc, it) => acc + it.score, 0) / items.length);
      const warnings = [];

      const lowerAll = tokens.join(" ").toLowerCase();
      if (lowerAll.includes("retinol") && (lowerAll.includes("lactic acid") || lowerAll.includes("salicylic acid") || lowerAll.includes("glycolic"))) {
        warnings.push("Active Clash: Retinoid combined with exfoliating acid can increase irritation — alternate AM/PM.");
      }
      if (lowerAll.includes("parfum") || lowerAll.includes("fragrance") || lowerAll.includes("linalool") || lowerAll.includes("limonene")) {
        warnings.push("Sensitizer Alert: Fragrance / essential oil allergens detected.");
      }
      if (lowerAll.includes("retinol") || lowerAll.includes("salicylic acid")) {
        warnings.push("Pregnancy Note: Retinoids and concentrated salicylic acid are typically avoided during pregnancy.");
      }
      if (lowerAll.includes("oxybenzone") || lowerAll.includes("octinoxate")) {
        warnings.push("Reef Advisory: Oxybenzone / octinoxate may impact sensitive marine ecosystems.");
      }

      const cleanMatches = PRODUCTS.filter(p => p.safetyScore >= 95).slice(0, 3);
      const verdict = avgScore >= 90 ? "High Safety Profile" : avgScore >= 75 ? "Moderate — Review Flags" : "Caution — Potential Irritants";

      return { items, score: avgScore, verdict, warnings, matches: cleanMatches };
    }

    function evaluateRegimenCompatibility(steps, phase = "AM") {
      const combined = steps.flatMap(p => [...p.inci, ...p.notes]).map(s => s.toLowerCase()).join(" ");
      const hasAcid = combined.includes("lactic acid") || combined.includes("salicylic");
      const hasBakuchiol = combined.includes("bakuchiol");
      const hasPeptide = combined.includes("niacinamide") || combined.includes("hyaluronate") || combined.includes("ceramide");
      const hasSpf = steps.some(p => p.id === 7);

      const notes = [];
      if (hasPeptide && hasBakuchiol) {
        notes.push("Synergy Verified: Peptides, ceramides, and bakuchiol buffer one another cleanly.");
      } else if (hasPeptide) {
        notes.push("Barrier Synergy: Amino surfactants, peptides, and ceramides maintain pH 5.2–5.4 equilibrium.");
      }
      if (hasAcid && hasBakuchiol) {
        notes.push("Pacing Tip: Alternate Hibiscus AHA Toner and Rosehip Bakuchiol on separate evenings.");
      } else if (hasAcid && phase === "AM") {
        notes.push("Daytime Advisory: Exfoliating acids are best reserved for PM; pair with SPF 40 in AM.");
      }
      if (phase === "AM" && !hasSpf) {
        notes.push("UV Reminder: Swap Step 03 to Mineral Sun Veil SPF 40 for daytime broad-spectrum protection.");
      }
      if (phase === "PM" && hasSpf) {
        notes.push("Evening Tip: Swap Step 03 to Velvet Barrier Cream for overnight lipid recovery without UV filters.");
      }
      if (notes.length === 0) {
        notes.push("Zero ingredient conflicts detected across selected Cleanse, Treat, and Seal vessels.");
      }
      return {
        status: "Compatible Protocol",
        notes
      };
    }

    /* ========================================================================
       2. PERSISTENT STATE: BAG, SAVED ITEMS, REVIEWS, SCANS & ORDERS
       ======================================================================== */
    const STORAGE_KEYS = {
      bag: "aurelia-bag-v2",
      saved: "aurelia-saved-v2",
      promo: "aurelia-promo-v2",
      orders: "aurelia-orders-v2",
      reviews: "aurelia-reviews-v2",
      scans: "aurelia-scans-v2",
      regimen: "aurelia-saved-regimen-v2"
    };

    const cardShadeSelections = {};

    const Store = {
      getBag() {
        try { return JSON.parse(localStorage.getItem(STORAGE_KEYS.bag)) || {}; } catch { return {}; }
      },
      saveBag(bag) {
        try { localStorage.setItem(STORAGE_KEYS.bag, JSON.stringify(bag)); } catch {}
        renderBag();
      },
      addItem(id, option = "Standard", qty = 1) {
        const bag = this.getBag();
        const key = `${id}::${option}`;
        bag[key] = (bag[key] || 0) + qty;
        this.saveBag(bag);
      },
      updateQty(key, qty) {
        const bag = this.getBag();
        if (qty <= 0) delete bag[key];
        else bag[key] = qty;
        this.saveBag(bag);
      },
      replaceVariant(oldKey, id, newOption) {
        const bag = this.getBag();
        const qty = bag[oldKey] || 1;
        delete bag[oldKey];
        const newKey = `${id}::${newOption}`;
        bag[newKey] = (bag[newKey] || 0) + qty;
        this.saveBag(bag);
      },
      bagCount() {
        return Object.values(this.getBag()).reduce((a, b) => a + b, 0);
      },
      getSaved() {
        try { return JSON.parse(localStorage.getItem(STORAGE_KEYS.saved)) || []; } catch { return []; }
      },
      toggleSaved(id) {
        const numId = Number(id);
        let saved = this.getSaved();
        if (saved.includes(numId)) saved = saved.filter(item => item !== numId);
        else saved.push(numId);
        try { localStorage.setItem(STORAGE_KEYS.saved, JSON.stringify(saved)); } catch {}
        updateSavedUI();
        return saved.includes(numId);
      },
      getPromo() {
        try { return localStorage.getItem(STORAGE_KEYS.promo) || ""; } catch { return ""; }
      },
      setPromo(code) {
        try { localStorage.setItem(STORAGE_KEYS.promo, code); } catch {}
        const inp = document.getElementById("promo-input");
        if (inp) inp.value = code;
        renderBag();
      },
      getOrders() {
        try { return JSON.parse(localStorage.getItem(STORAGE_KEYS.orders)) || []; } catch { return []; }
      },
      saveOrder(order) {
        try {
          const orders = this.getOrders();
          orders.unshift(order);
          localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
        } catch {}
        updateOrdersCountUI();
      },
      getCustomReviews() {
        try { return JSON.parse(localStorage.getItem(STORAGE_KEYS.reviews)) || {}; } catch { return {}; }
      },
      addReview(productId, review) {
        try {
          const all = this.getCustomReviews();
          const pid = String(productId);
          all[pid] = [review, ...(all[pid] || [])];
          localStorage.setItem(STORAGE_KEYS.reviews, JSON.stringify(all));
        } catch {}
      },
      getScans() {
        try { return JSON.parse(localStorage.getItem(STORAGE_KEYS.scans)) || []; } catch { return []; }
      },
      saveScan(entry) {
        try {
          const scans = this.getScans().filter(s => s.text !== entry.text);
          scans.unshift(entry);
          localStorage.setItem(STORAGE_KEYS.scans, JSON.stringify(scans.slice(0, 6)));
        } catch {}
      }
    };

    function getProductReviews(product) {
      const custom = Store.getCustomReviews()[String(product.id)] || [];
      const seeded = SEED_REVIEWS[product.id] || [];
      const allReviews = [...custom, ...seeded];
      const totalReviewsCount = product.reviews + custom.length;
      let displayRating = product.rating;
      if (custom.length > 0) {
        const customSum = custom.reduce((s, r) => s + Number(r.rating), 0);
        const weighted = (product.rating * product.reviews + customSum) / totalReviewsCount;
        displayRating = weighted.toFixed(1);
      }
      return { list: allReviews, count: totalReviewsCount, rating: displayRating };
    }

    function updateOrdersCountUI() {
      const badge = document.getElementById("orders-count");
      if (badge) badge.textContent = Store.getOrders().length;
    }

    function calculateTotals() {
      const bag = Store.getBag();
      const entries = Object.entries(bag)
        .map(([key, qty]) => {
          const [idStr, option] = key.split("::");
          const product = PRODUCTS.find(p => p.id === Number(idStr));
          return { key, product, option: option || "Standard", qty };
        })
        .filter(e => e.product);

      const subtotal = entries.reduce((sum, e) => sum + unitPrice(e.product, e.option) * e.qty, 0);
      const promo = Store.getPromo();
      let discount = 0;

      if (promo === "GLOW15" || promo === "REGIMEN15") {
        discount = subtotal * 0.15;
      }

      const afterDiscount = Math.max(0, subtotal - discount);
      const freeShipUnlocked = afterDiscount >= FREE_SHIPPING_MIN || promo === "FREESHIP";
      const shipping = entries.length === 0 ? 0 : (freeShipUnlocked ? 0 : STANDARD_SHIPPING);
      const total = afterDiscount + shipping;

      return { entries, subtotal, discount, promo, freeShipUnlocked, shipping, total };
    }

    /* ========================================================================
       3. UI RENDERERS
       ======================================================================== */
    function renderProductCard(p) {
      const savedIds = Store.getSaved();
      const isSaved = savedIds.includes(p.id);
      const hasSale = typeof p.salePrice === "number";
      const badge = hasSale
        ? `<span class="badge-tag is-sale">Save ${money(p.price - p.salePrice)}</span>`
        : p.featured
          ? `<span class="badge-tag">Bestseller</span>`
          : "";

      const risk = getRiskLabel(p.safetyScore);
      const activeOpt = cardShadeSelections[p.id] || (p.options ? p.options[0] : "Standard");
      const revMeta = getProductReviews(p);

      const priceHtml = hasSale
        ? `<span class="price-now tabular">${money(unitPrice(p, activeOpt))}</span><span class="price-was tabular">${money(p.price)}</span>`
        : `<span class="price-now tabular">${money(unitPrice(p, activeOpt))}</span>`;

      const hasSwatches = p.options && p.options.some(opt => SHADE_SWATCHES[opt]);
      const swatchHtml = hasSwatches ? `
        <div class="swatch-strip" role="group" aria-label="Shade swatches for ${p.name}">
          ${p.options.map(opt => {
            const hex = SHADE_SWATCHES[opt] || "#131A24";
            const isSel = activeOpt === opt;
            return `<button type="button" class="swatch-dot ${isSel ? "active" : ""}" style="background-color:${hex};" data-card-swatch="${p.id}" data-swatch-opt="${opt}" title="${opt}" aria-label="${opt}"></button>`;
          }).join("")}
          <span class="swatch-label">${activeOpt}</span>
        </div>` : "";

      return `
        <article class="product-card" data-product-card="${p.id}">
          <div class="product-media" data-quickview="${p.id}">
            ${badge}
            <button
              type="button"
              class="wish-btn ${isSaved ? "is-saved" : ""}"
              data-save-id="${p.id}"
              aria-label="${isSaved ? "Remove from saved" : "Save item"}"
              onclick="event.stopPropagation()"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="${isSaved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2.2">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
            </button>
            <div class="safety-pill" title="Safety Index: ${risk.label} (${p.safetyScore}/100)">
              <span class="risk-dot ${risk.cls}"></span>
              <span class="tabular">${p.safetyScore}/100</span>
            </div>
            <img
              src="${p.image}"
              alt="${p.name}"
              loading="lazy"
              onerror="this.src=fallbackImage('${p.name.replace(/'/g, "")}')"
            >
          </div>
          <div class="product-body">
            <div class="product-meta">
              <span class="product-cat">${p.category}</span>
              <span class="rating-inline tabular">&#9733; ${revMeta.rating} (${revMeta.count})</span>
            </div>
            <h3 class="product-title" data-quickview="${p.id}">${p.name}</h3>
            <p class="product-notes">${p.notes.join(" · ")}</p>
            ${swatchHtml}
            <div class="product-spacer"></div>
            <div class="product-foot">
              <div class="price-wrap">${priceHtml}</div>
              <button type="button" class="btn btn-sm" data-add-id="${p.id}" data-add-opt="${activeOpt}">Add to Bag</button>
            </div>
          </div>
        </article>`;
    }

    function updateSavedUI() {
      const saved = Store.getSaved();
      document.getElementById("saved-count").textContent = saved.length;
      renderHome();
      renderCatalog();
    }

    /* ========================================================================
       DUAL AM/PM REGIMEN BUILDER WITH CUSTOM STEP SWAPPING
       ======================================================================== */
    let regimenState = {
      phase: "AM",
      skin: "All Skin",
      goal: "Hydration & Plump",
      overrides: {
        AM: { cleanse: null, treat: null, seal: null },
        PM: { cleanse: null, treat: null, seal: null }
      }
    };

    const STEP_CANDIDATES = {
      cleanse: [4, 5, 8],
      treat: [1, 3, 8],
      seal: [2, 7]
    };

    function getRecommendedRegimenIds(phase, skin, goal) {
      let cleanseId = skin === "Dry & Barrier" ? 5 : 4;
      if (phase === "PM" && (skin === "Dry & Barrier" || skin === "Sensitive")) cleanseId = 5;

      let treatId = 1;
      if (goal === "Renewal & Tone") treatId = phase === "PM" ? 3 : 1;
      if (goal === "Calm & Shield") treatId = 1;
      if (skin === "Blemish & Texture" && phase === "PM") treatId = 8;

      let sealId = phase === "AM" ? 7 : 2;
      if (phase === "AM" && skin === "Dry & Barrier" && goal === "Hydration & Plump") sealId = 2;

      return { cleanse: cleanseId, treat: treatId, seal: sealId };
    }

    function getRegimenProducts() {
      const rec = getRecommendedRegimenIds(regimenState.phase, regimenState.skin, regimenState.goal);
      const ov = regimenState.overrides[regimenState.phase];

      const cleanse = PRODUCTS.find(p => p.id === (ov.cleanse || rec.cleanse)) || PRODUCTS[3];
      const treat = PRODUCTS.find(p => p.id === (ov.treat || rec.treat)) || PRODUCTS[0];
      const seal = PRODUCTS.find(p => p.id === (ov.seal || rec.seal)) || PRODUCTS[1];

      return [
        { key: "cleanse", stage: "Step 01 · Cleanse", item: cleanse },
        { key: "treat", stage: "Step 02 · Treat", item: treat },
        { key: "seal", stage: "Step 03 · Seal", item: seal }
      ];
    }

    function renderRegimenBuilder() {
      document.querySelectorAll("[data-reg-phase]").forEach(btn => {
        const isOn = btn.dataset.regPhase === regimenState.phase;
        btn.classList.toggle("active", isOn);
        btn.setAttribute("aria-selected", String(isOn));
      });
      document.querySelectorAll("[data-reg-skin]").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.regSkin === regimenState.skin);
      });
      document.querySelectorAll("[data-reg-goal]").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.regGoal === regimenState.goal);
      });

      const phaseLabel = document.getElementById("regimen-phase-label");
      if (phaseLabel) {
        phaseLabel.textContent = regimenState.phase === "AM" ? "Morning (AM)" : "Evening (PM)";
      }

      const steps = getRegimenProducts();
      const total = steps.reduce((sum, s) => sum + unitPrice(s.item), 0);
      document.getElementById("regimen-total-price").textContent = money(total);

      document.getElementById("regimen-steps-grid").innerHTML = steps.map(s => {
        const p = s.item;
        const risk = getRiskLabel(p.safetyScore);
        const candidates = STEP_CANDIDATES[s.key]
          .map(id => PRODUCTS.find(x => x.id === id))
          .filter(Boolean);

        return `
          <div class="regimen-step-card">
            <div>
              <div class="step-tag">
                <span>${s.stage}</span>
                <span class="tabular">Safety ${p.safetyScore}/100</span>
              </div>
              <h3 style="margin:10px 0 6px; cursor:pointer;" data-quickview="${p.id}">${p.name}</h3>
              <p style="margin:0 0 8px; font-size:0.84rem; color:var(--navy-80);">${p.notes.join(" · ")}</p>
              <small style="display:block; font-size:0.76rem; font-weight:700; color:var(--navy-60);">${p.routineTime}</small>
            </div>
            <div class="step-swap-wrap">
              <label class="step-swap-label" for="swap-${s.key}">Customize Vessel</label>
              <select id="swap-${s.key}" class="step-swap-select" data-reg-swap="${s.key}">
                ${candidates.map(cand => `
                  <option value="${cand.id}" ${cand.id === p.id ? "selected" : ""}>
                    ${cand.name} (${money(unitPrice(cand))})
                  </option>
                `).join("")}
              </select>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; padding-top:10px; border-top:1px solid var(--navy-10);">
              <span class="price-now tabular">${money(unitPrice(p))}</span>
              <span style="display:inline-flex; align-items:center; gap:5px; font-size:0.75rem; font-weight:700;">
                <span class="risk-dot ${risk.cls}"></span>${risk.label}
              </span>
            </div>
          </div>`;
      }).join("");

      const compat = evaluateRegimenCompatibility(steps.map(s => s.item), regimenState.phase);
      document.getElementById("regimen-compat-banner").innerHTML = `
        <div style="display:grid; gap:6px;">
          <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
            <span class="compat-chip"><i></i>${compat.status} (${regimenState.phase})</span>
            <strong style="font-size:0.88rem;">${regimenState.phase === "AM" ? "Morning" : "Evening"} Layering Audit</strong>
          </div>
          ${compat.notes.map(n => `<div style="font-size:0.84rem; color:var(--navy-80);">&bull; ${n}</div>`).join("")}
        </div>
        <button type="button" class="btn btn-outline btn-sm" id="regimen-inspect-btn">Inspect Combined INCI</button>`;
    }

    function renderHome() {
      const featuredEl = document.getElementById("featured-grid");
      featuredEl.innerHTML = PRODUCTS
        .filter(p => p.featured)
        .slice(0, 4)
        .map(renderProductCard)
        .join("");

      const catEl = document.getElementById("category-grid");
      catEl.innerHTML = CATEGORIES.map((cat, idx) => {
        const count = PRODUCTS.filter(p => p.category === cat).length;
        return `
          <a class="collection-tile" href="#shop" data-view="shop" data-set-category="${cat}">
            <div class="collection-top">
              <span class="tabular">0${idx + 1} &bull; ${count} ITEMS</span>
              <span class="collection-dot"></span>
            </div>
            <div>
              <h3>${cat}</h3>
              <p>${COLLECTION_META[cat] || ""}</p>
            </div>
          </a>`;
      }).join("");

      renderRegimenBuilder();
    }

    let filterState = {
      category: "All",
      savedOnly: false,
      skin: "All",
      minScore: 0,
      standards: {
        fragranceFree: false,
        parabenFree: false,
        sulfateFree: false,
        fungalAcneSafe: false,
        reefSafe: false,
        pregnancySafe: false
      }
    };

    function renderCatalog() {
      const grid = document.getElementById("catalog-grid");
      const searchVal = document.getElementById("search-input").value.trim().toLowerCase();
      const sortVal = document.getElementById("sort-select").value;
      const savedIds = Store.getSaved();

      const activeStandardKeys = Object.entries(filterState.standards)
        .filter(([, on]) => on)
        .map(([k]) => k);

      let list = PRODUCTS.filter(p => {
        const matchCat = filterState.category === "All" || p.category === filterState.category;
        const matchSaved = !filterState.savedOnly || savedIds.includes(p.id);
        const matchSkin = filterState.skin === "All" || (p.skinTags && p.skinTags.includes(filterState.skin));
        const matchScore = p.safetyScore >= filterState.minScore;
        const matchStandards = activeStandardKeys.every(k => p.standards && p.standards[k]);

        const blob = [
          p.name,
          p.category,
          p.skinType,
          p.description,
          ...p.notes,
          ...p.inci,
          ...p.options
        ].join(" ").toLowerCase();

        return matchCat && matchSaved && matchSkin && matchScore && matchStandards && blob.includes(searchVal);
      });

      const sorters = {
        featured: (a, b) => Number(b.featured) - Number(a.featured) || a.id - b.id,
        "safety-desc": (a, b) => b.safetyScore - a.safetyScore || b.rating - a.rating,
        "rating-desc": (a, b) => b.rating - a.rating || b.reviews - a.reviews,
        "price-asc": (a, b) => unitPrice(a) - unitPrice(b),
        "price-desc": (a, b) => unitPrice(b) - unitPrice(a),
        name: (a, b) => a.name.localeCompare(b.name)
      };

      list.sort(sorters[sortVal] || sorters.featured);

      document.querySelectorAll("[data-cat-pill]").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.catPill === filterState.category);
      });

      document.querySelectorAll("[data-safety-key]").forEach(btn => {
        btn.classList.toggle("active", Boolean(filterState.standards[btn.dataset.safetyKey]));
      });

      const savedToggle = document.getElementById("saved-filter-pill");
      if (savedToggle) savedToggle.classList.toggle("active", filterState.savedOnly);

      const labelParts = [filterState.category === "All" ? "All Collections" : filterState.category];
      if (filterState.savedOnly) labelParts.push("Saved Only");
      if (filterState.skin !== "All") labelParts.push(filterState.skin);
      if (filterState.minScore > 0) labelParts.push(`Score ${filterState.minScore}+`);
      if (activeStandardKeys.length > 0) labelParts.push(`${activeStandardKeys.length} Safety Filter(s)`);

      document.getElementById("status-filter").textContent = "Showing: " + labelParts.join(" · ");
      document.getElementById("status-count").textContent = `${list.length} ${list.length === 1 ? "item" : "items"}`;

      // Active removable filter summary tags
      const activeTags = [];
      if (filterState.category !== "All") activeTags.push({ type: "category", label: `Collection: ${filterState.category}` });
      if (filterState.savedOnly) activeTags.push({ type: "savedOnly", label: "Saved Only" });
      if (filterState.skin !== "All") activeTags.push({ type: "skin", label: `Skin: ${filterState.skin}` });
      if (filterState.minScore > 0) activeTags.push({ type: "minScore", label: `Safety ${filterState.minScore}+` });
      if (searchVal) activeTags.push({ type: "search", label: `Search: "${searchVal}"` });
      activeStandardKeys.forEach(sk => {
        activeTags.push({ type: "standard", key: sk, label: SAFETY_LABELS[sk] || sk });
      });

      const tagsBar = document.getElementById("active-filter-tags");
      if (activeTags.length > 0) {
        tagsBar.hidden = false;
        tagsBar.innerHTML = `
          <span style="font-size:0.75rem; font-weight:800; color:var(--navy-60); text-transform:uppercase; letter-spacing:0.06em;">Active Filters:</span>
          ${activeTags.map(t => `
            <button type="button" class="active-tag-chip" data-remove-filter="${t.type}" data-filter-key="${t.key || ""}">
              <span>${t.label}</span>
              <span aria-hidden="true">&times;</span>
            </button>
          `).join("")}
          <button type="button" class="btn btn-outline btn-xs" style="margin-left:auto;" data-clear-filters>Reset Filters</button>
        `;
      } else {
        tagsBar.hidden = true;
      }

      if (list.length === 0) {
        grid.innerHTML = `
          <div class="empty-catalog">
            <h3 style="margin-bottom:8px;">No matching formulations</h3>
            <p style="margin:0 0 20px; color:var(--navy-80);">Try clearing your safety filters, score threshold, or search query.</p>
            <button type="button" class="btn btn-sm" data-clear-filters>Reset All Filters</button>
          </div>`;
        return;
      }

      grid.innerHTML = list.map(renderProductCard).join("");
    }

    function renderBag() {
      const count = Store.bagCount();
      document.querySelectorAll("[data-bag-count]").forEach(el => {
        el.textContent = count;
      });

      const { entries, subtotal, discount, promo, freeShipUnlocked, shipping, total } = calculateTotals();

      const pct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_MIN) * 100));
      document.getElementById("ship-fill").style.width = `${pct}%`;
      document.getElementById("ship-pct").textContent = `${pct}%`;

      if (freeShipUnlocked) {
        document.getElementById("ship-label").textContent = "Complimentary shipping unlocked!";
      } else if (subtotal === 0) {
        document.getElementById("ship-label").textContent = `Free shipping on orders over ${money(FREE_SHIPPING_MIN)}`;
      } else {
        document.getElementById("ship-label").textContent = `Add ${money(FREE_SHIPPING_MIN - subtotal)} more for free shipping`;
      }

      const listEl = document.getElementById("bag-list");
      if (entries.length === 0) {
        listEl.innerHTML = `
          <li style="text-align:center; padding:52px 16px;">
            <p style="font-weight:700; margin:0 0 14px;">Your shopping bag is empty.</p>
            <button type="button" class="btn btn-sm" data-bag-close data-view="shop" data-set-category="All">Explore the Collection</button>
          </li>`;
      } else {
        listEl.innerHTML = entries.map(({ key, product: p, option, qty }) => {
          const variantControl = p.options && p.options.length > 1
            ? `<select class="bag-variant-select" data-bag-variant-key="${key}" data-bag-pid="${p.id}" aria-label="Change size or shade for ${p.name}">
                ${p.options.map(opt => `<option value="${opt}" ${opt === option ? "selected" : ""}>${opt}</option>`).join("")}
               </select>`
            : `<span class="bag-item-opt">${option}</span>`;

          return `
            <li class="bag-item">
              <div class="bag-thumb">
                <img src="${p.image}" alt="${p.name}" onerror="this.src=fallbackImage('${p.name.replace(/'/g, "")}')">
              </div>
              <div class="bag-item-meta">
                <strong>${p.name}</strong>
                <div>${variantControl}</div>
                <div class="tabular" style="font-size:0.86rem; font-weight:700;">${money(unitPrice(p, option))} &bull; <span style="font-size:0.74rem; color:var(--navy-60);">Safety ${p.safetyScore}</span></div>
                <button type="button" class="bag-remove-link" data-bag-remove="${key}">Remove</button>
              </div>
              <div class="mini-stepper">
                <button type="button" aria-label="Decrease" data-bag-key="${key}" data-delta="-1">&minus;</button>
                <span class="tabular">${qty}</span>
                <button type="button" aria-label="Increase" data-bag-key="${key}" data-delta="1">+</button>
              </div>
            </li>`;
        }).join("");
      }
      const bagProducts = entries.map(e => e.product);
      const upsellCandidate = PRODUCTS.find(p => !bagProducts.some(bp => bp.id === p.id)) || PRODUCTS[5];
      const upsellOpt = upsellCandidate.options[0];
      const compat = bagProducts.length > 1 ? evaluateRegimenCompatibility(bagProducts) : null;

      document.getElementById("bag-upsell").innerHTML = `
        <div style="font-size:0.72rem; font-weight:800; text-transform:uppercase; letter-spacing:0.08em; color:var(--navy-60);">
          Complete Your Ritual · Safety ${upsellCandidate.safetyScore}/100
        </div>
        <div class="upsell-row">
          <div>
            <strong>${upsellCandidate.name}</strong>
            <div class="tabular" style="font-size:0.78rem; color:var(--navy-80);">${money(unitPrice(upsellCandidate, upsellOpt))} &bull; ${upsellOpt}</div>
          </div>
          <button type="button" class="btn btn-outline btn-sm" data-add-id="${upsellCandidate.id}" data-add-opt="${upsellOpt}">+ Add</button>
        </div>
        ${compat ? `<div style="margin-top:8px; font-size:0.75rem; font-weight:600; color:var(--navy-80);">${compat.notes[0] || "Formulas layer smoothly."}</div>` : ""}`;

      const promoInput = document.getElementById("promo-input");
      if (promoInput && document.activeElement !== promoInput) {
        promoInput.value = promo || "";
      }

      const appliedWrap = document.getElementById("applied-promo-wrap");
      if (promo) {
        appliedWrap.hidden = false;
        appliedWrap.innerHTML = `
          <span class="applied-promo-pill">
            <span>Applied: ${promo}</span>
            <button type="button" id="remove-promo-btn" aria-label="Remove promo code">&times;</button>
          </span>`;
      } else {
        appliedWrap.hidden = true;
      }

      document.getElementById("bag-subtotal").textContent = money(subtotal);
      const discLine = document.getElementById("discount-line");
      if (discount > 0) {
        discLine.hidden = false;
        document.getElementById("promo-tag").textContent = promo;
        document.getElementById("bag-discount").textContent = "-" + money(discount);
      } else {
        discLine.hidden = true;
      }
      document.getElementById("bag-shipping").textContent = shipping === 0 ? "FREE" : money(shipping);
      document.getElementById("bag-total").textContent = money(total);
    }

    /* ========================================================================
       4. QUICK-VIEW (WITH TABS & REVIEWS), INCI CHECKER, ORDERS & CHECKOUT
       ======================================================================== */
    let activeQuickView = { id: null, option: "Standard", qty: 1, tab: "overview" };

    function updateQuickViewPriceDisplay(p) {
      const priceWrap = document.getElementById("qv-price-wrap");
      if (!priceWrap) return;
      const nowVal = unitPrice(p, activeQuickView.option);
      const hasSale = typeof p.salePrice === "number" && activeQuickView.option === p.options[0];
      priceWrap.innerHTML = hasSale
        ? `<span class="price-now tabular" style="font-size:1.35rem;">${money(nowVal)}</span><span class="price-was tabular">${money(p.price)}</span>`
        : `<span class="price-now tabular" style="font-size:1.35rem;">${money(nowVal)}</span>`;
    }

    function renderQuickViewTabBody(p) {
      const container = document.getElementById("qv-tab-panel");
      if (!container) return;

      if (activeQuickView.tab === "overview") {
        const steps = p.ritualSteps || [
          "Apply onto clean skin following your gentle cleanser.",
          "Press gently across face and neck until absorbed.",
          "Seal with moisturizer or daytime mineral SPF."
        ];
        container.innerHTML = `
          <div style="display:grid; gap:12px;">
            <span class="opt-label" style="margin:0;">Step-by-Step Application Ritual</span>
            <div class="ritual-steps-list">
              ${steps.map((st, idx) => `
                <div class="ritual-step-row">
                  <span class="ritual-num">${idx + 1}</span>
                  <span>${st}</span>
                </div>
              `).join("")}
            </div>
            <div class="pao-grid">
              <div class="pao-card">
                <strong class="tabular">${p.pao || "12M"}</strong>
                <span>Period After Opening</span>
              </div>
              <div class="pao-card">
                <strong class="tabular">${p.ph || "pH 5.3"}</strong>
                <span>Barrier Calibration</span>
              </div>
              <div class="pao-card">
                <strong>Patch Test</strong>
                <span>24h Inner Forearm</span>
              </div>
            </div>
            <div class="spec-box">
              <div class="spec-line"><span>Vessel &amp; Refill</span><span>${p.packaging || "Refillable UV-Protected Glass"}</span></div>
              <div class="spec-line"><span>Ritual Timing</span><span>${p.routineTime}</span></div>
              <div class="spec-line"><span>Volume / Format</span><span>${p.weight}</span></div>
            </div>
          </div>`;
        return;
      }

      if (activeQuickView.tab === "inci") {
        const inciRows = p.inci.map(raw => {
          const info = lookupIngredient(raw);
          const flagText = info.flags.length ? info.flags.join(" · ") : "Verified Clean";
          return `
            <div class="inci-row" data-inspect-inci="${info.name}">
              <div>
                <strong>${info.name}</strong>
                <small>${info.role} &bull; ${flagText}</small>
              </div>
              <span class="inci-score-tag ${info.score >= 92 ? "clean" : ""} tabular">${info.score}/100</span>
            </div>`;
        }).join("");

        const activeStdBadges = Object.entries(p.standards || {})
          .filter(([, ok]) => ok)
          .map(([k]) => `<span class="verified-pill">&#10003; ${SAFETY_LABELS[k] || k}</span>`)
          .join("");

        container.innerHTML = `
          <div style="display:grid; gap:12px;">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
              <span class="opt-label" style="margin:0;">Full INCI Audit (${p.inci.length} Ingredients)</span>
              <button type="button" class="btn btn-outline btn-xs" id="qv-open-scanner-btn">Open in INCI Scanner &rarr;</button>
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:6px;">${activeStdBadges}</div>
            <div class="inci-list">${inciRows}</div>
          </div>`;
        return;
      }

      if (activeQuickView.tab === "reviews") {
        const revData = getProductReviews(p);
        container.innerHTML = `
          <div style="display:grid; gap:12px;">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
              <div>
                <strong style="font-size:1.1rem;" class="tabular">&#9733; ${revData.rating} / 5.0</strong>
                <span style="font-size:0.82rem; color:var(--navy-60); margin-left:6px;">Based on ${revData.count} verified reviews</span>
              </div>
            </div>
            <div style="display:grid; gap:10px;">
              ${revData.list.map(r => `
                <div class="review-card">
                  <div class="review-head">
                    <div>
                      <strong>${r.author}</strong>
                      <span class="verified-pill" style="margin-left:6px;">Verified Buyer</span>
                      <span style="color:var(--navy-60); margin-left:6px;">${r.skin}</span>
                    </div>
                    <span class="tabular" style="font-weight:800;">${"&#9733;".repeat(r.rating)} &bull; <span style="font-weight:600; color:var(--navy-60);">${r.date}</span></span>
                  </div>
                  <strong style="font-size:0.88rem;">${r.title}</strong>
                  <p style="margin:0; font-size:0.84rem; color:var(--navy-80);">${r.body}</p>
                </div>
              `).join("")}
            </div>
            <form id="qv-review-form" class="review-form-box">
              <strong style="font-size:0.86rem;">Write a Verified Formulation Review</strong>
              <div class="form-grid">
                <div class="form-field">
                  <label for="rev-author">Your Name</label>
                  <input id="rev-author" name="author" type="text" required placeholder="Alex M.">
                </div>
                <div class="form-field">
                  <label for="rev-skin">Skin Profile</label>
                  <select id="rev-skin" name="skin">
                    <option value="Combination">Combination</option>
                    <option value="Dry & Barrier">Dry &amp; Barrier</option>
                    <option value="Sensitive / Reactive">Sensitive / Reactive</option>
                    <option value="Oily / Blemish-Prone">Oily / Blemish-Prone</option>
                  </select>
                </div>
                <div class="form-field">
                  <label for="rev-rating">Rating</label>
                  <select id="rev-rating" name="rating">
                    <option value="5">5 Stars — Exceptional</option>
                    <option value="4">4 Stars — Very Good</option>
                    <option value="3">3 Stars — Balanced</option>
                  </select>
                </div>
                <div class="form-field">
                  <label for="rev-title">Headline</label>
                  <input id="rev-title" name="title" type="text" required placeholder="Calm, hydrated finish">
                </div>
                <div class="form-field full">
                  <label for="rev-body">Experience &amp; Layering Notes</label>
                  <textarea id="rev-body" name="body" rows="2" required placeholder="Share texture, absorption, and barrier results..."></textarea>
                </div>
              </div>
              <button type="submit" class="btn btn-navy btn-sm">Submit Review</button>
            </form>
          </div>`;
      }
    }

    function openQuickView(id, initialTab = "overview") {
      const p = PRODUCTS.find(item => item.id === Number(id));
      if (!p) return;

      const defaultOpt = cardShadeSelections[p.id] || p.options[0];
      activeQuickView = { id: p.id, option: defaultOpt, qty: 1, tab: initialTab };
      const risk = getRiskLabel(p.safetyScore);
      const revMeta = getProductReviews(p);
      const isSaved = Store.getSaved().includes(p.id);
      const pairItems = (p.pairsWith || []).map(pid => PRODUCTS.find(x => x.id === pid)).filter(Boolean);

      document.getElementById("modal-slot").innerHTML = `
        <div class="modal-split">
          <div class="modal-photo">
            <img src="${p.image}" alt="${p.name}" onerror="this.src=fallbackImage('${p.name.replace(/'/g, "")}')">
          </div>
          <div class="modal-info">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; padding-right:34px;">
              <div class="kicker" style="margin:0;"><span class="kicker-shape"></span> ${p.category}</div>
              <span class="rating-inline tabular">&#9733; ${revMeta.rating} (${revMeta.count}) &bull; Safety ${p.safetyScore}/100 (${risk.label})</span>
            </div>
            <h2 style="font-size:1.75rem;">${p.name}</h2>
            <div class="price-wrap" id="qv-price-wrap">
              <span class="price-now tabular" style="font-size:1.35rem;">${money(unitPrice(p, activeQuickView.option))}</span>
              ${typeof p.salePrice === "number" && activeQuickView.option === p.options[0] ? `<span class="price-was tabular">${money(p.price)}</span>` : ""}
            </div>
            <p style="margin:0; font-size:0.92rem; color:var(--navy-80);">${p.description}</p>

            <div>
              <span class="opt-label">Size / Shade Selection</span>
              <div class="opt-row">
                ${p.options.map(opt => {
                  const hex = SHADE_SWATCHES[opt];
                  const dot = hex ? `<span class="swatch-dot" style="width:12px;height:12px;background-color:${hex};cursor:default;"></span>` : "";
                  return `<button type="button" class="opt-chip ${opt === activeQuickView.option ? "active" : ""}" data-qv-opt="${opt}">${dot}${opt}</button>`;
                }).join("")}
              </div>
            </div>

            <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap;">
              <div class="stepper">
                <button type="button" data-qv-qty="-1" aria-label="Decrease">&minus;</button>
                <span id="qv-qty-num" class="tabular">1</span>
                <button type="button" data-qv-qty="1" aria-label="Increase">+</button>
              </div>
              <button type="button" class="btn" style="flex:1; min-width:150px;" id="qv-add-btn">Add to Bag</button>
              <button type="button" class="btn btn-outline btn-sm" id="qv-save-btn" style="height:48px;">
                ${isSaved ? "&#9829; Saved" : "&#9825; Save"}
              </button>
            </div>

            <div class="qv-tabs" role="tablist" aria-label="Product details tabs">
              <button type="button" class="qv-tab-btn ${activeQuickView.tab === "overview" ? "active" : ""}" data-qv-tab="overview">Overview &amp; Usage</button>
              <button type="button" class="qv-tab-btn ${activeQuickView.tab === "inci" ? "active" : ""}" data-qv-tab="inci">Full INCI &amp; Safety Audit</button>
              <button type="button" class="qv-tab-btn ${activeQuickView.tab === "reviews" ? "active" : ""}" data-qv-tab="reviews">Verified Reviews (${revMeta.count})</button>
            </div>

            <div id="qv-tab-panel"></div>

            ${pairItems.length ? `
            <div style="margin-top:4px;">
              <span class="opt-label">Pairs Well With</span>
              <div class="opt-row">
                ${pairItems.map(item => `
                  <button type="button" class="opt-chip" data-quickview="${item.id}">${item.name} · ${money(unitPrice(item))}</button>
                `).join("")}
              </div>
            </div>` : ""}
          </div>
        </div>`;

      renderQuickViewTabBody(p);
      document.body.classList.add("modal-active");
    }

    /* Standalone INCI Checker (Single Scan, Side-by-Side Compare & Recent Scans) */
    let checkerMode = "single";

    function renderRecentScansBar() {
      const wrap = document.getElementById("recent-scans-wrap");
      if (!wrap) return;
      const scans = Store.getScans();
      if (scans.length === 0) {
        wrap.innerHTML = "";
        return;
      }
      wrap.innerHTML = `
        <div style="margin-top:12px; display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
          <span style="font-size:0.74rem; font-weight:800; color:var(--navy-60); text-transform:uppercase;">Recent Scans:</span>
          ${scans.map((s, i) => `
            <button type="button" class="opt-chip" style="padding:5px 10px; font-size:0.76rem;" data-load-scan="${i}">
              ${s.label} (${s.score}/100)
            </button>
          `).join("")}
        </div>`;
    }

    function renderCheckerAnalysis(text, compareText = null) {
      const out = document.getElementById("checker-output");
      if (!out) return;

      if (checkerMode === "compare" && compareText !== null) {
        const resA = analyzeCustomInci(text);
        const resB = analyzeCustomInci(compareText);
        out.innerHTML = `
          <div class="checker-compare-grid">
            <div class="score-gauge-card">
              <span style="font-size:0.74rem; font-weight:800; text-transform:uppercase; color:var(--offwhite-80);">Formula A Safety Index</span>
              <div class="score-big tabular">${resA.score} <span style="font-size:1rem; color:var(--offwhite-80);">/ 100</span></div>
              <strong>${resA.verdict} (${resA.items.length} ingredients)</strong>
              <div style="font-size:0.8rem; color:var(--coral);">${resA.warnings.length ? resA.warnings.join(" · ") : "No high-risk alerts."}</div>
            </div>
            <div class="score-gauge-card">
              <span style="font-size:0.74rem; font-weight:800; text-transform:uppercase; color:var(--offwhite-80);">Formula B Safety Index</span>
              <div class="score-big tabular">${resB.score} <span style="font-size:1rem; color:var(--offwhite-80);">/ 100</span></div>
              <strong>${resB.verdict} (${resB.items.length} ingredients)</strong>
              <div style="font-size:0.8rem; color:var(--coral);">${resB.warnings.length ? resB.warnings.join(" · ") : "No high-risk alerts."}</div>
            </div>
          </div>`;
        return;
      }

      const res = analyzeCustomInci(text);
      out.innerHTML = `
        <div class="checker-result-grid">
          <div class="score-gauge-card">
            <span style="font-size:0.74rem; font-weight:800; letter-spacing:0.1em; text-transform:uppercase; color:var(--offwhite-80);">Calculated Safety Index</span>
            <div class="score-big tabular">${res.score} <span style="font-size:1.1rem; color:var(--offwhite-80);">/ 100</span></div>
            <strong style="font-size:1rem;">${res.verdict}</strong>
            <p style="margin:0; font-size:0.84rem; color:var(--offwhite-80);">Analyzed ${res.items.length} ingredient entries. Click any ingredient row on the right for toxicological notes.</p>
            ${res.warnings.length ? `
              <div style="padding-top:10px; border-top:1px solid var(--offwhite-16); display:grid; gap:6px;">
                ${res.warnings.map(w => `<div style="font-size:0.8rem; color:var(--coral); font-weight:600;">&#9888; ${w}</div>`).join("")}
              </div>` : `<div style="font-size:0.82rem; color:var(--coral); font-weight:700;">&#10003; No high-risk conflicts detected in scanned list.</div>`}
            <div style="margin-top:auto; padding-top:12px; border-top:1px solid var(--offwhite-16);">
              <div style="font-size:0.72rem; font-weight:800; text-transform:uppercase; letter-spacing:0.08em; margin-bottom:8px; color:var(--offwhite-80);">Aurelia Clean Alternatives</div>
              <div style="display:grid; gap:6px;">
                ${res.matches.map(m => `
                  <button type="button" class="btn btn-outline-light btn-sm" style="justify-content:space-between;" data-quickview="${m.id}">
                    <span>${m.name}</span>
                    <span class="tabular">${m.safetyScore}/100 &bull; ${money(unitPrice(m))}</span>
                  </button>`).join("")}
              </div>
            </div>
          </div>
          <div>
            <span class="opt-label">Ingredient-by-Ingredient Breakdown (Click to Inspect)</span>
            <div id="ingredient-detail-box"></div>
            <div class="inci-list">
              ${res.items.map(it => `
                <div class="inci-row" data-inspect-inci="${it.name}">
                  <div>
                    <strong>${it.name}</strong>
                    <small>${it.role} &bull; ${it.flags.length ? it.flags.join(" · ") : "Clean"}</small>
                  </div>
                  <span class="inci-score-tag ${it.score >= 92 ? "clean" : ""} tabular">${it.score}/100</span>
                </div>`).join("")}
            </div>
          </div>
        </div>`;
    }

    function openIngredientCheckerModal(initialText = SAMPLE_INCI_LABELS.clean) {
      checkerMode = "single";
      document.getElementById("modal-slot").innerHTML = `
        <div class="checkout-body">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:12px; padding-right:36px;">
            <div>
              <div class="kicker" style="margin-bottom:8px;"><span class="kicker-shape"></span> Standalone INCI &amp; Safety Label Scanner</div>
              <h2>Ingredient &amp; Formula Checker</h2>
            </div>
            <div class="regimen-phase-tabs">
              <button type="button" class="phase-tab active" data-checker-mode="single">Single Label Scan</button>
              <button type="button" class="phase-tab" data-checker-mode="compare">Side-by-Side Compare</button>
            </div>
          </div>
          <p style="margin:8px 0 14px; font-size:0.92rem; color:var(--navy-80);">
            Paste any comma- or line-separated INCI ingredient list to audit safety scores, allergens, active conflicts, and toxicological notes.
          </p>
          <div class="opt-row" style="margin-bottom:12px;">
            <button type="button" class="opt-chip active" data-sample-inci="clean">Sample: Barrier Clean Formula</button>
            <button type="button" class="opt-chip" data-sample-inci="sensitizer">Sample: Retinol + Acid + Fragrance</button>
            <button type="button" class="opt-chip" data-sample-inci="mixed">Sample: Mixed Preservative &amp; UV</button>
          </div>
          <div id="checker-inputs-wrap">
            <textarea id="inci-checker-input" class="checker-textarea" aria-label="Paste INCI ingredients">${initialText}</textarea>
          </div>
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-top:12px;">
            <button type="button" class="btn btn-outline btn-sm" id="save-scan-btn">Save Scan to History</button>
            <button type="button" class="btn btn-sm" id="run-inci-scan-btn">Analyze Ingredients</button>
          </div>
          <div id="recent-scans-wrap"></div>
          <div id="checker-output"></div>
        </div>`;

      document.body.classList.add("modal-active");
      renderRecentScansBar();
      renderCheckerAnalysis(initialText);
    }

    /* Order History & Tracking Modal */
    function openOrdersModal() {
      const orders = Store.getOrders();
      document.getElementById("modal-slot").innerHTML = `
        <div class="checkout-body">
          <div class="kicker" style="margin-bottom:8px;"><span class="kicker-shape"></span> Apothecary Dispatch &amp; Order Ledger</div>
          <h2>Order History &amp; Compounding Status</h2>
          <p style="margin:8px 0 20px; font-size:0.92rem; color:var(--navy-80);">
            Track your cold-filled formulation batches, review complimentary deluxe miniatures, or reorder a previous ritual in one click.
          </p>
          ${orders.length === 0 ? `
            <div class="empty-catalog" style="padding:44px 20px;">
              <h3 style="margin-bottom:8px;">No orders placed yet</h3>
              <p style="margin:0 0 18px; color:var(--navy-80);">Once you complete checkout, your order receipt and live compounding tracker will appear here.</p>
              <button type="button" class="btn btn-sm" data-modal-close data-view="shop" data-set-category="All">Explore Formulations</button>
            </div>
          ` : `
            <div style="display:grid; gap:16px;">
              ${orders.map((ord, idx) => {
                const dateStr = new Date(ord.date).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
                return `
                  <div class="order-history-card">
                    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
                      <div>
                        <strong style="font-size:1.05rem;" class="tabular">${ord.id}</strong>
                        <span style="font-size:0.8rem; color:var(--navy-60); margin-left:8px;">Placed ${dateStr}</span>
                      </div>
                      <div style="display:flex; align-items:center; gap:10px;">
                        <span class="price-now tabular">${money(ord.total)}</span>
                        <button type="button" class="btn btn-sm" data-reorder-idx="${idx}">Reorder All Items</button>
                      </div>
                    </div>
                    <div class="order-status-track" aria-label="Order compounding status">
                      <div class="track-step done"><i></i>Order Verified</div>
                      <div class="track-step done"><i></i>Cold-Filled in Lab</div>
                      <div class="track-step done"><i></i>Quality &amp; pH Sealed</div>
                      <div class="track-step"><i></i>In Transit</div>
                    </div>
                    <div style="font-size:0.84rem; display:grid; gap:4px;">
                      ${ord.items.map(it => `
                        <div style="display:flex; justify-content:space-between;">
                          <span>${it.qty}&times; ${it.name} (${it.option})</span>
                          <span class="tabular">${money(it.price * it.qty)}</span>
                        </div>
                      `).join("")}
                      <div style="color:var(--navy-60); font-size:0.78rem; margin-top:4px;">
                        Complimentary Sample: <strong>${ord.sample}</strong> &bull; Ship to: ${ord.customer.address}, ${ord.customer.city}
                      </div>
                    </div>
                  </div>
                `;
              }).join("")}
            </div>
          `}
        </div>`;

      document.body.classList.add("modal-active");
    }

    /* Info Modal for Footer Policy / Refill Links */
    function openInfoModal(topic) {
      const content = topic === "refill" ? {
        kicker: "Closed-Loop Apothecary Glass",
        title: "Studio Refill & Vessel Return Program",
        lead: "Every Aurelia Skin glass dropper, jar, and pump is engineered for multi-year reuse with 60 ml – 300 ml studio refill pouches.",
        points: [
          ["1. Select Studio Refill Formats", "Choose 60 ml, 100 ml, or 240–300 ml refill options on any product card or Quick-View selector to save up to 22% per milliliter."],
          ["2. Sanitize & Replenish", "Rinse your UV-amber glass vessel with warm water, allow to air-dry, and decant your fresh cold-filled refill pouch."],
          ["3. Zero-Waste Marine Pledge", "All packaging is 100% free of virgin single-use plastics and paired with reef-safe mineral formulations."]
        ]
      } : {
        kicker: "72-Hour Cold-Fill Logistics",
        title: "Small-Batch Compounding & Shipping Policy",
        lead: "To protect heat-sensitive peptides, bakuchiol, and cold-pressed botanical lipids, we compound in micro-lots and dispatch within 72 hours.",
        points: [
          ["Complimentary Delivery ($75+)", "All orders of $75.00 or more automatically qualify for complimentary climate-protected standard shipping (or use code FREESHIP)."],
          ["Insulated Cold-Pack Transit", "Orders ship in recyclable cellulose thermal liners to prevent oxidation during seasonal temperature swings."],
          ["30-Day Barrier Guarantee", "If a formula does not suit your skin barrier, contact our lab team within 30 days for a personalized regimen exchange."]
        ]
      };

      document.getElementById("modal-slot").innerHTML = `
        <div class="checkout-body">
          <div class="kicker" style="margin-bottom:8px;"><span class="kicker-shape"></span> ${content.kicker}</div>
          <h2>${content.title}</h2>
          <p style="margin:10px 0 22px; font-size:0.96rem; color:var(--navy-80); max-width:62ch;">${content.lead}</p>
          <div class="ritual-steps-list" style="margin-bottom:24px;">
            ${content.points.map(([head, body]) => `
              <div class="ritual-step-row" style="flex-direction:column; gap:4px;">
                <strong>${head}</strong>
                <span style="color:var(--navy-80);">${body}</span>
              </div>
            `).join("")}
          </div>
          <button type="button" class="btn" data-modal-close data-view="shop" data-set-category="All">Shop Refillable Formulations</button>
        </div>`;

      document.body.classList.add("modal-active");
    }

    function openCheckoutModal() {
      const { entries, subtotal, discount, promo, shipping, total } = calculateTotals();
      if (entries.length === 0) {
        notify("Add at least one item to your bag first");
        return;
      }

      openBag(false);
      document.getElementById("modal-slot").innerHTML = `
        <div class="checkout-body">
          <div class="kicker" style="margin-bottom:8px;"><span class="kicker-shape"></span> Secure Apothecary Checkout</div>
          <h2>Complete Your Order</h2>
          <div class="checkout-grid">
            <form id="checkout-form" class="form-grid">
              <div class="form-field">
                <label for="co-name">Full Name</label>
                <input id="co-name" name="name" type="text" required placeholder="Elena Vance">
              </div>
              <div class="form-field">
                <label for="co-email">Email Address</label>
                <input id="co-email" name="email" type="email" required placeholder="elena@example.com">
              </div>
              <div class="form-field full">
                <label for="co-address">Delivery Street Address</label>
                <input id="co-address" name="address" type="text" required placeholder="742 Mercer St, Suite 3A">
              </div>
              <div class="form-field">
                <label for="co-city">City &amp; Postal Code</label>
                <input id="co-city" name="city" type="text" required placeholder="San Francisco, CA 94107">
              </div>
              <div class="form-field">
                <label for="co-speed">Small-Batch Dispatch Speed</label>
                <select id="co-speed" name="speed">
                  <option value="Standard Cold-Pack (72h Dispatch)">Standard Cold-Pack (72h Dispatch)</option>
                  <option value="Priority Climate-Controlled">Priority Climate-Controlled</option>
                </select>
              </div>
              <div class="sample-box">
                <span class="opt-label" style="margin-bottom:8px;">Complimentary Deluxe Miniature (Included Free)</span>
                <div class="opt-row" id="checkout-sample-row">
                  <button type="button" class="opt-chip active" data-co-sample="Luminous Peptide Serum (5 ml Mini)">Luminous Peptide Serum (5 ml)</button>
                  <button type="button" class="opt-chip" data-co-sample="Velvet Barrier Cream (10 ml Mini)">Velvet Barrier Cream (10 ml)</button>
                  <button type="button" class="opt-chip" data-co-sample="Mineral Sun Veil SPF 40 (10 ml Mini)">Mineral Sun Veil SPF 40 (10 ml)</button>
                </div>
              </div>
              <div class="form-field full" style="margin-top:8px;">
                <button type="submit" class="btn btn-block">Place Order &bull; <span class="tabular">${money(total)}</span></button>
              </div>
            </form>

            <div class="order-box">
              <h3 style="color:var(--coral);">Order Summary (${Store.bagCount()} items)</h3>
              <div style="display:grid; gap:8px; font-size:0.86rem;">
                ${entries.map(e => `
                  <div style="display:flex; justify-content:space-between; gap:8px;">
                    <span>${e.qty}&times; ${e.product.name} (${e.option})</span>
                    <span class="tabular">${money(unitPrice(e.product, e.option) * e.qty)}</span>
                  </div>
                `).join("")}
                <div style="display:flex; justify-content:space-between; gap:8px; color:var(--coral);">
                  <span id="co-sample-summary">Free Sample: Luminous Peptide Serum (5 ml Mini)</span>
                  <span>FREE</span>
                </div>
              </div>
              <hr>
              <div style="display:flex; justify-content:space-between; font-size:0.86rem;">
                <span>Subtotal</span><span class="tabular">${money(subtotal)}</span>
              </div>
              ${discount > 0 ? `
              <div style="display:flex; justify-content:space-between; font-size:0.86rem; color:var(--coral);">
                <span>Promo (${promo})</span><span class="tabular">-${money(discount)}</span>
              </div>` : ""}
              <div style="display:flex; justify-content:space-between; font-size:0.86rem;">
                <span>Shipping</span><span class="tabular">${shipping === 0 ? "FREE" : money(shipping)}</span>
              </div>
              <hr>
              <div style="display:flex; justify-content:space-between; font-size:1.1rem; font-weight:800;">
                <span>Total Due</span><span class="tabular" style="color:var(--coral);">${money(total)}</span>
              </div>
            </div>
          </div>
        </div>`;

      document.body.classList.add("modal-active");
    }

    function showOrderReceipt(order) {
      document.getElementById("modal-slot").innerHTML = `
        <div class="receipt-box">
          <div class="receipt-badge">&#10003;</div>
          <div class="kicker" style="margin-bottom:8px;"><span class="kicker-shape"></span> Formulation Queued</div>
          <h2 style="margin-bottom:10px;">Thank you, ${order.customer.name}.</h2>
          <p style="color:var(--navy-80); margin:0 0 20px;">
            Your apothecary order <strong>${order.id}</strong> has been queued for cold-fill compounding. A confirmation receipt has been prepared for <strong>${order.customer.email}</strong>.
          </p>
          <div class="spec-box" style="text-align:left; margin-bottom:24px;">
            <div class="spec-line"><span>Order Reference</span><span class="tabular" id="receipt-ref-code">${order.id}</span></div>
            <div class="spec-line"><span>Deluxe Sample</span><span>${order.sample}</span></div>
            <div class="spec-line"><span>Delivery Address</span><span>${order.customer.address}, ${order.customer.city}</span></div>
            <div class="spec-line"><span>Dispatch Method</span><span>${order.customer.speed}</span></div>
            <div class="spec-line"><span>Total Paid</span><span class="tabular">${money(order.total)}</span></div>
          </div>
          <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">
            <button type="button" class="btn btn-outline btn-sm" id="copy-ref-btn" data-ref="${order.id}">Copy Order ID</button>
            <button type="button" class="btn btn-outline btn-sm" id="receipt-view-orders-btn">Track in Orders</button>
            <button type="button" class="btn" data-modal-close>Continue Exploring</button>
          </div>
        </div>`;
    }

    function closeModal() {
      document.body.classList.remove("modal-active");
    }

    function openBag(state) {
      document.body.classList.toggle("bag-open", state);
      document.getElementById("bag-drawer").setAttribute("aria-hidden", String(!state));
    }

    function copyTextToClipboard(text) {
      const helper = document.createElement("textarea");
      helper.value = text;
      document.body.appendChild(helper);
      helper.select();
      try { document.execCommand("copy"); } catch {}
      document.body.removeChild(helper);
    }

    function notify(msg) {
      let toast = document.querySelector(".toast");
      if (!toast) {
        toast = document.createElement("div");
        toast.className = "toast";
        toast.setAttribute("role", "status");
        toast.innerHTML = `<span class="toast-dot"></span><span class="toast-txt"></span>`;
        document.body.appendChild(toast);
      }
      toast.querySelector(".toast-txt").textContent = msg;
      toast.classList.add("show");
      clearTimeout(toast._t);
      toast._t = setTimeout(() => toast.classList.remove("show"), 2600);
    }

    /* ========================================================================
       5. NAVIGATION & EVENT HANDLERS
       ======================================================================== */
    function switchView(view, category, scrollTarget, savedOnly) {
      const isShop = view === "shop";
      document.getElementById("home-view").hidden = isShop;
      document.getElementById("shop-view").hidden = !isShop;

      document.querySelectorAll(".nav-links a[data-view]").forEach(a => {
        const active = !a.dataset.scroll && a.dataset.view === view;
        if (active) a.setAttribute("aria-current", "page");
        else a.removeAttribute("aria-current");
      });

      const navLinks = document.querySelector(".nav-links");
      navLinks.classList.remove("open");
      document.querySelector(".nav-toggle").setAttribute("aria-expanded", "false");

      if (isShop) {
        if (category) filterState.category = category;
        filterState.savedOnly = Boolean(savedOnly);
        renderCatalog();
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (scrollTarget) {
        const el = document.getElementById(scrollTarget);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }

    let selectedCheckoutSample = "Luminous Peptide Serum (5 ml Mini)";

    document.addEventListener("change", e => {
      const regSwap = e.target.closest("[data-reg-swap]");
      if (regSwap) {
        const stepKey = regSwap.dataset.regSwap;
        regimenState.overrides[regimenState.phase][stepKey] = Number(regSwap.value);
        renderRegimenBuilder();
        return;
      }

      const bagVarSelect = e.target.closest("[data-bag-variant-key]");
      if (bagVarSelect) {
        const oldKey = bagVarSelect.dataset.bagVariantKey;
        const pid = Number(bagVarSelect.dataset.bagPid);
        const newOpt = bagVarSelect.value;
        Store.replaceVariant(oldKey, pid, newOpt);
        notify(`Updated selection to ${newOpt}`);
      }
    });

    document.addEventListener("click", e => {
      const themeBtn = e.target.closest("[data-set-theme]");
      if (themeBtn) {
        applyTheme(themeBtn.dataset.setTheme, true);
        return;
      }

      if (e.target.closest("#open-checker-btn, #hero-checker-btn, #shop-checker-btn, #footer-checker-link")) {
        e.preventDefault();
        openIngredientCheckerModal(SAMPLE_INCI_LABELS.clean);
        return;
      }

      if (e.target.closest("#open-orders-btn, #footer-orders-link, #receipt-view-orders-btn")) {
        e.preventDefault();
        openOrdersModal();
        return;
      }

      const infoTrigger = e.target.closest("[data-info-modal]");
      if (infoTrigger) {
        e.preventDefault();
        openInfoModal(infoTrigger.dataset.infoModal);
        return;
      }

      const reorderBtn = e.target.closest("[data-reorder-idx]");
      if (reorderBtn) {
        const orders = Store.getOrders();
        const ord = orders[Number(reorderBtn.dataset.reorderIdx)];
        if (ord && ord.items) {
          ord.items.forEach(it => {
            const prod = PRODUCTS.find(p => p.name === it.name);
            if (prod) Store.addItem(prod.id, it.option, it.qty);
          });
          closeModal();
          openBag(true);
          notify(`Reordered ${ord.items.length} item(s) from ${ord.id}`);
        }
        return;
      }

      if (e.target.closest("#qv-open-scanner-btn")) {
        const p = PRODUCTS.find(item => item.id === activeQuickView.id);
        if (p) openIngredientCheckerModal(p.inci.join(", "));
        return;
      }

      const qvTab = e.target.closest("[data-qv-tab]");
      if (qvTab) {
        activeQuickView.tab = qvTab.dataset.qvTab;
        document.querySelectorAll("[data-qv-tab]").forEach(b => b.classList.toggle("active", b === qvTab));
        const p = PRODUCTS.find(item => item.id === activeQuickView.id);
        if (p) renderQuickViewTabBody(p);
        return;
      }

      if (e.target.closest("#qv-save-btn")) {
        const p = PRODUCTS.find(item => item.id === activeQuickView.id);
        if (!p) return;
        const nowSaved = Store.toggleSaved(p.id);
        const btn = document.getElementById("qv-save-btn");
        if (btn) btn.innerHTML = nowSaved ? "&#9829; Saved" : "&#9825; Save";
        notify(nowSaved ? "Saved to your ritual list" : "Removed from saved");
        return;
      }

      const inspectRow = e.target.closest("[data-inspect-inci]");
      if (inspectRow) {
        const info = lookupIngredient(inspectRow.dataset.inspectInci);
        const detailBox = document.getElementById("ingredient-detail-box");
        if (detailBox && info) {
          detailBox.innerHTML = `
            <div class="ingredient-inspector-drawer" style="margin-bottom:10px;">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <strong>${info.name} — ${info.role}</strong>
                <span class="tabular" style="font-weight:800;">Score ${info.score}/100</span>
              </div>
              <p style="margin:6px 0 0; font-size:0.82rem;">${info.notes || "Verified cosmetic active."}</p>
            </div>`;
        } else if (info) {
          notify(`${info.name}: ${info.role} (${info.score}/100)`);
        }
        return;
      }

      const modeBtn = e.target.closest("[data-checker-mode]");
      if (modeBtn) {
        checkerMode = modeBtn.dataset.checkerMode;
        document.querySelectorAll("[data-checker-mode]").forEach(b => b.classList.toggle("active", b === modeBtn));
        const wrap = document.getElementById("checker-inputs-wrap");
        if (checkerMode === "compare") {
          wrap.innerHTML = `
            <div class="checker-compare-grid" style="margin-top:0;">
              <div>
                <span class="opt-label">Formula A</span>
                <textarea id="inci-checker-input" class="checker-textarea">${SAMPLE_INCI_LABELS.clean}</textarea>
              </div>
              <div>
                <span class="opt-label">Formula B</span>
                <textarea id="inci-checker-input-b" class="checker-textarea">${SAMPLE_INCI_LABELS.sensitizer}</textarea>
              </div>
            </div>`;
          renderCheckerAnalysis(SAMPLE_INCI_LABELS.clean, SAMPLE_INCI_LABELS.sensitizer);
        } else {
          wrap.innerHTML = `<textarea id="inci-checker-input" class="checker-textarea" aria-label="Paste INCI ingredients">${SAMPLE_INCI_LABELS.clean}</textarea>`;
          renderCheckerAnalysis(SAMPLE_INCI_LABELS.clean);
        }
        return;
      }

      if (e.target.closest("#save-scan-btn")) {
        const ta = document.getElementById("inci-checker-input");
        if (ta && ta.value.trim()) {
          const analysis = analyzeCustomInci(ta.value);
          const firstToken = ta.value.split(",")[0].trim().slice(0, 22);
          Store.saveScan({
            label: `${firstToken}… (${analysis.items.length} INCI)`,
            score: analysis.score,
            text: ta.value.trim()
          });
          renderRecentScansBar();
          notify("Saved INCI scan to history");
        }
        return;
      }

      const loadScanBtn = e.target.closest("[data-load-scan]");
      if (loadScanBtn) {
        const scans = Store.getScans();
        const item = scans[Number(loadScanBtn.dataset.loadScan)];
        const ta = document.getElementById("inci-checker-input");
        if (item && ta) {
          ta.value = item.text;
          renderCheckerAnalysis(item.text);
        }
        return;
      }

      if (e.target.closest("#regimen-inspect-btn")) {
        const steps = getRegimenProducts().map(s => s.item);
        const combinedInci = [...new Set(steps.flatMap(p => p.inci))].join(", ");
        openIngredientCheckerModal(combinedInci);
        return;
      }

      const sampleChip = e.target.closest("[data-sample-inci]");
      if (sampleChip) {
        const key = sampleChip.dataset.sampleInci;
        const txt = SAMPLE_INCI_LABELS[key] || SAMPLE_INCI_LABELS.clean;
        document.querySelectorAll("[data-sample-inci]").forEach(b => b.classList.toggle("active", b === sampleChip));
        const ta = document.getElementById("inci-checker-input");
        const tb = document.getElementById("inci-checker-input-b");
        if (ta) {
          ta.value = txt;
          renderCheckerAnalysis(txt, tb ? tb.value : null);
        }
        return;
      }

      if (e.target.closest("#run-inci-scan-btn")) {
        const ta = document.getElementById("inci-checker-input");
        const tb = document.getElementById("inci-checker-input-b");
        if (ta) renderCheckerAnalysis(ta.value, tb ? tb.value : null);
        return;
      }

      const coSample = e.target.closest("[data-co-sample]");
      if (coSample) {
        selectedCheckoutSample = coSample.dataset.coSample;
        document.querySelectorAll("[data-co-sample]").forEach(b => b.classList.toggle("active", b === coSample));
        const sumEl = document.getElementById("co-sample-summary");
        if (sumEl) sumEl.textContent = "Free Sample: " + selectedCheckoutSample;
        return;
      }

      const copyBtn = e.target.closest("#copy-ref-btn");
      if (copyBtn) {
        const ref = copyBtn.dataset.ref || "";
        copyTextToClipboard(ref);
        notify(`Copied order ID ${ref}`);
        return;
      }

      const regPhase = e.target.closest("[data-reg-phase]");
      if (regPhase) {
        regimenState.phase = regPhase.dataset.regPhase;
        renderRegimenBuilder();
        return;
      }

      const regSkin = e.target.closest("[data-reg-skin]");
      if (regSkin) {
        regimenState.skin = regSkin.dataset.regSkin;
        regimenState.overrides = {
          AM: { cleanse: null, treat: null, seal: null },
          PM: { cleanse: null, treat: null, seal: null }
        };
        renderRegimenBuilder();
        return;
      }

      const regGoal = e.target.closest("[data-reg-goal]");
      if (regGoal) {
        regimenState.goal = regGoal.dataset.regGoal;
        regimenState.overrides = {
          AM: { cleanse: null, treat: null, seal: null },
          PM: { cleanse: null, treat: null, seal: null }
        };
        renderRegimenBuilder();
        return;
      }

      if (e.target.closest("#copy-regimen-btn")) {
        const steps = getRegimenProducts();
        const summary = `Aurelia Skin ${regimenState.phase} Protocol (${regimenState.skin} · ${regimenState.goal}): ` +
          steps.map(s => `${s.stage}: ${s.item.name}`).join(" -> ");
        copyTextToClipboard(summary);
        notify(`Copied ${regimenState.phase} protocol to clipboard`);
        return;
      }

      if (e.target.closest("#save-regimen-btn")) {
        const steps = getRegimenProducts();
        steps.forEach(s => {
          if (!Store.getSaved().includes(s.item.id)) {
            Store.toggleSaved(s.item.id);
          }
        });
        try {
          localStorage.setItem(STORAGE_KEYS.regimen, JSON.stringify({
            phase: regimenState.phase,
            skin: regimenState.skin,
            goal: regimenState.goal,
            items: steps.map(s => s.item.id)
          }));
        } catch {}
        notify(`Saved ${regimenState.phase} 3-step regimen to your Saved list`);
        return;
      }

      if (e.target.closest("#add-regimen-btn")) {
        const steps = getRegimenProducts();
        steps.forEach(s => {
          Store.addItem(s.item.id, s.item.options[0], 1);
        });
        if (!Store.getPromo()) {
          Store.setPromo("REGIMEN15");
        }
        notify(`Added ${regimenState.phase} 3-step regimen & applied REGIMEN15 (15% off)`);
        openBag(true);
        return;
      }

      const swatchBtn = e.target.closest("[data-card-swatch]");
      if (swatchBtn) {
        e.stopPropagation();
        const pid = Number(swatchBtn.dataset.cardSwatch);
        const opt = swatchBtn.dataset.swatchOpt;
        cardShadeSelections[pid] = opt;
        renderHome();
        renderCatalog();
        return;
      }

      const viewEl = e.target.closest("[data-view]");
      if (viewEl) {
        e.preventDefault();
        if (viewEl.hasAttribute("data-bag-close")) openBag(false);
        if (viewEl.hasAttribute("data-modal-close")) closeModal();
        switchView(
          viewEl.dataset.view,
          viewEl.dataset.setCategory,
          viewEl.dataset.scroll,
          viewEl.dataset.savedOnly === "true"
        );
        return;
      }

      const saveBtn = e.target.closest("[data-save-id]");
      if (saveBtn) {
        const isNowSaved = Store.toggleSaved(saveBtn.dataset.saveId);
        notify(isNowSaved ? "Saved to your ritual list" : "Removed from saved");
        return;
      }

      const qvTrigger = e.target.closest("[data-quickview]");
      if (qvTrigger) {
        openQuickView(qvTrigger.dataset.quickview);
        return;
      }

      if (e.target.closest("[data-modal-close]")) {
        closeModal();
        return;
      }

      const qvOpt = e.target.closest("[data-qv-opt]");
      if (qvOpt) {
        activeQuickView.option = qvOpt.dataset.qvOpt;
        document.querySelectorAll("[data-qv-opt]").forEach(b => b.classList.toggle("active", b === qvOpt));        const p = PRODUCTS.find(item => item.id === activeQuickView.id);
        if (p) updateQuickViewPriceDisplay(p);
        return;
      }

      const qvQty = e.target.closest("[data-qv-qty]");
      if (qvQty) {
        activeQuickView.qty = Math.max(1, activeQuickView.qty + Number(qvQty.dataset.qvQty));
        document.getElementById("qv-qty-num").textContent = activeQuickView.qty;
        return;
      }

      if (e.target.closest("#qv-add-btn")) {
        const p = PRODUCTS.find(item => item.id === activeQuickView.id);
        if (!p) return;
        Store.addItem(p.id, activeQuickView.option, activeQuickView.qty);
        closeModal();
        notify(`Added ${activeQuickView.qty} × ${p.name} (${activeQuickView.option})`);
        return;
      }

      const addBtn = e.target.closest("[data-add-id]");
      if (addBtn) {
        const p = PRODUCTS.find(item => item.id === Number(addBtn.dataset.addId));
        if (!p) return;
        const opt = cardShadeSelections[p.id] || addBtn.dataset.addOpt || "Standard";
        Store.addItem(p.id, opt, 1);
        notify(`${p.name} (${opt}) added to bag`);
        return;
      }

      const bagStep = e.target.closest("[data-bag-key]");
      if (bagStep) {
        const key = bagStep.dataset.bagKey;
        const cur = Store.getBag()[key] || 0;
        Store.updateQty(key, cur + Number(bagStep.dataset.delta));
        return;
      }

      const bagRemove = e.target.closest("[data-bag-remove]");
      if (bagRemove) {
        Store.updateQty(bagRemove.dataset.bagRemove, 0);
        notify("Removed item from bag");
        return;
      }

      if (e.target.closest("#remove-promo-btn")) {
        Store.setPromo("");
        notify("Promo code removed");
        return;
      }

      const catPill = e.target.closest("[data-cat-pill]");
      if (catPill) {
        filterState.category = catPill.dataset.catPill;
        renderCatalog();
        return;
      }

      const safetyChip = e.target.closest("[data-safety-key]");
      if (safetyChip) {
        const sk = safetyChip.dataset.safetyKey;
        filterState.standards[sk] = !filterState.standards[sk];
        renderCatalog();
        return;
      }

      const removeFilterBtn = e.target.closest("[data-remove-filter]");
      if (removeFilterBtn) {
        const fType = removeFilterBtn.dataset.removeFilter;
        const fKey = removeFilterBtn.dataset.filterKey;
        if (fType === "category") filterState.category = "All";
        if (fType === "savedOnly") filterState.savedOnly = false;
        if (fType === "skin") {
          filterState.skin = "All";
          document.getElementById("skin-filter-select").value = "All";
        }
        if (fType === "minScore") {
          filterState.minScore = 0;
          document.getElementById("score-filter-select").value = "0";
        }
        if (fType === "search") {
          document.getElementById("search-input").value = "";
        }
        if (fType === "standard" && fKey) {
          filterState.standards[fKey] = false;
        }
        renderCatalog();
        return;
      }

      if (e.target.closest("#saved-filter-pill")) {
        filterState.savedOnly = !filterState.savedOnly;
        renderCatalog();
        return;
      }

      if (e.target.closest("[data-clear-filters]")) {
        filterState = {
          category: "All",
          savedOnly: false,
          skin: "All",
          minScore: 0,
          standards: {
            fragranceFree: false,
            parabenFree: false,
            sulfateFree: false,
            fungalAcneSafe: false,
            reefSafe: false,
            pregnancySafe: false
          }
        };
        document.getElementById("search-input").value = "";
        document.getElementById("skin-filter-select").value = "All";
        document.getElementById("score-filter-select").value = "0";
        document.getElementById("sort-select").value = "featured";
        renderCatalog();
        return;
      }

      if (e.target.closest("[data-bag-open]")) openBag(true);
      if (e.target.closest("[data-bag-close]")) openBag(false);
      if (e.target.closest("#open-checkout-btn")) openCheckoutModal();

      if (e.target.closest("#apply-promo-btn")) {
        const code = document.getElementById("promo-input").value.trim().toUpperCase();
        if (code === "GLOW15" || code === "REGIMEN15" || code === "FREESHIP") {
          Store.setPromo(code);
          notify(`Promo code ${code} applied!`);
        } else if (code === "") {
          Store.setPromo("");
          notify("Promo code cleared");
        } else {
          notify("Invalid code — try GLOW15, REGIMEN15, or FREESHIP");
        }
        return;
      }

      const navToggle = e.target.closest(".nav-toggle");
      if (navToggle) {
        const links = document.querySelector(".nav-links");
        const expanded = links.classList.toggle("open");
        navToggle.setAttribute("aria-expanded", String(expanded));
      }
    });

    document.addEventListener("submit", e => {
      if (e.target && e.target.id === "qv-review-form") {
        e.preventDefault();
        const p = PRODUCTS.find(item => item.id === activeQuickView.id);
        if (!p) return;
        const fd = new FormData(e.target);
        const review = {
          author: String(fd.get("author") || "Verified Guest").trim(),
          skin: String(fd.get("skin") || "All Skin Types"),
          rating: Number(fd.get("rating") || 5),
          date: "Just now",
          title: String(fd.get("title") || "Formulation Review").trim(),
          body: String(fd.get("body") || "").trim()
        };
        Store.addReview(p.id, review);
        notify("Thank you — your verified review is live!");
        openQuickView(p.id, "reviews");
        renderHome();
        renderCatalog();
        return;
      }

      if (e.target && e.target.id === "checkout-form") {
        e.preventDefault();
        const fd = new FormData(e.target);
        const totals = calculateTotals();
        const order = {
          id: "AS-" + new Date().getFullYear() + "-" + Math.floor(1000 + Math.random() * 9000),
          date: new Date().toISOString(),
          sample: selectedCheckoutSample,
          customer: {
            name: fd.get("name"),
            email: fd.get("email"),
            address: fd.get("address"),
            city: fd.get("city"),
            speed: fd.get("speed")
          },
          items: totals.entries.map(item => ({
            name: item.product.name,
            option: item.option,
            qty: item.qty,
            price: unitPrice(item.product, item.option)
          })),
          total: totals.total
        };

        Store.saveOrder(order);
        Store.saveBag({});
        Store.setPromo("");
        showOrderReceipt(order);
      }
    });

    document.addEventListener("keydown", e => {
      if (e.key === "Escape") {
        openBag(false);
        closeModal();
      }
    });

    document.addEventListener("DOMContentLoaded", () => {
      const pillsWrap = document.getElementById("filter-pills");
      const catButtons = ["All", ...CATEGORIES].map(c =>
        `<button type="button" class="filter-pill" data-cat-pill="${c}">${c}</button>`
      ).join("");
      pillsWrap.innerHTML = catButtons + `<button type="button" class="filter-pill saved-toggle" id="saved-filter-pill">Saved Only</button>`;

      document.getElementById("search-input").addEventListener("input", renderCatalog);
      document.getElementById("skin-filter-select").addEventListener("change", e => {
        filterState.skin = e.target.value;
        renderCatalog();
      });
      document.getElementById("score-filter-select").addEventListener("change", e => {
        filterState.minScore = Number(e.target.value) || 0;
        renderCatalog();
      });
      document.getElementById("sort-select").addEventListener("change", renderCatalog);

      const savedPromo = Store.getPromo();
      if (savedPromo) document.getElementById("promo-input").value = savedPromo;

      document.getElementById("saved-count").textContent = Store.getSaved().length;
      updateOrdersCountUI();
      renderHome();
      renderCatalog();
      renderBag();

      document.getElementById("year").textContent = new Date().getFullYear();
    });
