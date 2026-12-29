// Frontend-only catalogue. Photos live in src/assets/products as `<slug>-<role>.webp`
// where role is ext (outside) | inn (inside) | d1..d3 (close-ups) | life (in use).
// NOTE: prices, materials and descriptions are draft copy written from the photos —
// please review them before launch.
// Free-to-use photo by Elio Santos on Unsplash. Swap in a portrait of your own maker here.
const founder = "https://images.unsplash.com/photo-1568288796918-03e7d93306bd?auto=format&fit=crop&w=800&h=1000&q=80";

const files = import.meta.glob("/src/assets/products/*.webp", { eager: true, import: "default" }) as Record<string, string>;
const asset = (slug: string, role: string): string | undefined => files[`/src/assets/products/${slug}-${role}.webp`];
// Card-size copies (<=720px) — grids load these; product pages and full-screen views load the large ones.
const assetSm = (slug: string, role: string): string | undefined => files[`/src/assets/products/${slug}-${role}-sm.webp`];

export const images = { founder };

export type Collection = {
  slug: string; name: string; tagline: string; headline: string; mood: string;
  image: string; imageSm: string; focus: string; tint: string; labels?: string[];
};
const cover = (slug: string, role = "ext") => asset(slug, role)!;
const coverSm = (slug: string, role = "ext") => assetSm(slug, role)!;

export const collections: Collection[] = [
  { slug: "tote-bags", name: "Tote Bags", tagline: "Everyday, but never ordinary.", headline: "Your everyday, made beautiful.", mood: "Everyday luxury", image: cover("patchwork-bloom-tote"), imageSm: coverSm("patchwork-bloom-tote"), focus: "50% 55%", tint: "var(--pink)" },
  { slug: "sling-bags", name: "Sling Bags", tagline: "Just enough. Always with you.", headline: "Just enough. Always with you.", mood: "Playful, effortless", image: cover("paisley-crescent-sling"), imageSm: coverSm("paisley-crescent-sling"), focus: "50% 50%", tint: "var(--lavender)" },
  { slug: "laptop-bags", name: "Laptop Sleeves & Bags", tagline: "For ideas on the move.", headline: "Carry your everyday ideas.", mood: "Modern creative", image: cover("red-gingham-laptop-sleeve"), imageSm: coverSm("red-gingham-laptop-sleeve"), focus: "50% 55%", tint: "var(--powder)" },
  { slug: "travel-bags", name: "Travel Bags", tagline: "Pack a little more joy.", headline: "Pack a little more joy.", mood: "Adventure & escape", image: cover("lavender-bloom-duffel"), imageSm: coverSm("lavender-bloom-duffel"), focus: "50% 45%", tint: "var(--lavender)", labels: ["Weekend", "Away", "Escape"] },
  { slug: "storage-bags", name: "Storage Bags", tagline: "A home for little things.", headline: "Beautifully organised.", mood: "Peaceful, practical", image: cover("rose-garden-storage"), imageSm: coverSm("rose-garden-storage"), focus: "50% 55%", tint: "var(--butter)" },
  { slug: "multipurpose-bags", name: "Multipurpose Bags", tagline: "One bag, many lives.", headline: "One bag. So many little things.", mood: "Versatile, playful", image: cover("orange-gingham-pouch"), imageSm: coverSm("orange-gingham-pouch"), focus: "50% 55%", tint: "var(--sage)" },
  { slug: "dhobi-bags", name: "Dhobi Bags", tagline: "Utility, transformed.", headline: "Made for the everyday ritual.", mood: "Utility as design", image: cover("blue-gingham-dhobi"), imageSm: coverSm("blue-gingham-dhobi"), focus: "50% 55%", tint: "var(--peach)" },
  { slug: "denim", name: "Denim", tagline: "A little rebellious.", headline: "Denim, reimagined.", mood: "Cool, contemporary", image: cover("navy-denim-baguette", "inn"), imageSm: coverSm("navy-denim-baguette", "inn"), focus: "50% 50%", tint: "var(--powder)" },
];

export type Shot = { src: string; thumb: string; label: string };
export type Product = {
  slug: string; name: string; price: number; collection: string;
  blurb: string; description: string; colours: string[]; material: string;
  exterior: string; exteriorSm: string; interior: string | undefined; interiorSm: string | undefined; shots: Shot[];
  portrait: boolean; bg: string; focus: string;
};

const ORANGE = "oklch(0.72 0.17 50)";
const mk = (
  slug: string,
  d: { name: string; price: number; collection: string; blurb: string; description: string; colours: string[]; material: string; bg: string; portrait?: boolean; focus?: string },
): Product => {
  const ext = asset(slug, "ext")!;
  const inn = asset(slug, "inn");
  const shots: Shot[] = [{ src: ext, thumb: assetSm(slug, "ext")!, label: "Outside" }];
  if (inn) shots.push({ src: inn, thumb: assetSm(slug, "inn")!, label: "Inside" });
  for (const r of ["d1", "d2", "d3"]) { const s = asset(slug, r); if (s) shots.push({ src: s, thumb: assetSm(slug, r)!, label: "Up close" }); }
  const life = asset(slug, "life"); if (life) shots.push({ src: life, thumb: assetSm(slug, "life")!, label: "In use" });
  const { portrait = false, focus = "50% 50%", ...rest } = d;
  return { slug, exterior: ext, exteriorSm: assetSm(slug, "ext")!, interior: inn, interiorSm: inn ? assetSm(slug, "inn") : undefined, shots, portrait, focus, ...rest };
};

export const products: Product[] = [
  mk("patchwork-bloom-tote", { name: "Patchwork Bloom Tote", price: 1490, collection: "tote-bags", bg: "var(--pink)", blurb: "Patchwork prints, a gingham bow, pockets inside.", description: "Hand-pieced panels of red florals, block prints and marigold, finished with a gingham bow and a magnetic snap. The cream lining holds slip pockets and a zip pocket for keys and cards.", colours: ["var(--brick)", "var(--butter)", "var(--ivory)"], material: "Patchwork cotton prints, cream cotton lining" }),
  mk("gingham-heart-handbag", { name: "Gingham Heart Handbag", price: 1790, collection: "tote-bags", bg: "var(--pink)", blurb: "A red gingham heart with ruffles and a bow.", description: "Heart-shaped, ruffle-trimmed and tied with a gingham bow. It zips closed and is lined in cream, with slip pockets and a zip pocket for the small things.", colours: ["var(--brick)", "var(--pink)", "var(--ivory)"], material: "Red gingham cotton, cream cotton lining" }),
  mk("pink-gingham-everyday-tote", { name: "Pink Gingham Everyday Tote", price: 1390, collection: "tote-bags", bg: "var(--pink)", blurb: "A puffy quilted tote with a place for everything.", description: "Channel-quilted pink gingham with soft matching handles. The inside is built for the day: room for a laptop, a bottle and slip pockets for the rest.", colours: ["var(--pink)", "var(--ivory)"], material: "Quilted gingham cotton, cream lining" }),
  mk("paisley-crescent-sling", { name: "Paisley Crescent Sling", price: 1190, collection: "sling-bags", bg: "var(--lavender)", blurb: "A crescent sling in paisley, with a knotted strap.", description: "Rich paisley tapestry fabric with a printed strap tied at the side, and a zip top. Open it up to a lined interior with slip pockets and a zip pocket.", colours: ["var(--brick)", "var(--denim)", "var(--ivory)"], material: "Paisley tapestry fabric, cotton lining" }),
  mk("paisley-scrunchie-crossbody", { name: "Paisley Scrunchie Crossbody", price: 1290, collection: "sling-bags", bg: "var(--lavender)", portrait: true, blurb: "Paisley crossbody with a sunflower scrunchie.", description: "A structured crossbody in paisley with a wide printed strap and a sunflower-yellow scrunchie knotted on. Inside, roomy pockets, a zip pocket and space for a small laptop.", colours: ["var(--brick)", "var(--butter)", "var(--denim)"], material: "Paisley tapestry fabric, printed strap, cotton lining" }),
  mk("red-gingham-ruffle-crossbody", { name: "Red Gingham Ruffle Crossbody", price: 990, collection: "sling-bags", bg: "var(--pink)", portrait: true, blurb: "A flap crossbody trimmed in gingham ruffles.", description: "A slim gingham crossbody with a ruffled edge, a magnetic snap and a long shoulder strap on swivel clips. Cream lining, two slip pockets and a zip pocket inside.", colours: ["var(--brick)", "var(--ivory)"], material: "Red gingham cotton, cream cotton lining" }),
  mk("red-gingham-laptop-sleeve", { name: "Red Gingham Laptop Sleeve", price: 1490, collection: "laptop-bags", bg: "var(--powder)", blurb: "Quilted laptop sleeve with a ruffled flap.", description: "Diamond-quilted red gingham with a ruffled flap and magnetic snaps. The cream interior is padded for your laptop, with slip pockets for chargers and notebooks.", colours: ["var(--brick)", "var(--ivory)"], material: "Quilted gingham cotton, cream lining" }),
  mk("petal-pop-duffel", { name: "Petal Pop Duffel", price: 2690, collection: "travel-bags", bg: "var(--powder)", blurb: "Blue and pink petals on a quilted duffel.", description: "A roomy quilted duffel in a bold petal print, with cream webbing handles, a shoulder strap and a blush-pink lining. Inside: a laptop pocket, slip pockets and bottle sleeves.", colours: ["var(--powder)", "var(--pink)", "var(--ivory)"], material: "Quilted printed cotton, pink cotton lining" }),
  mk("lavender-bloom-duffel", { name: "Lavender Bloom Duffel", price: 2790, collection: "travel-bags", bg: "var(--lavender)", blurb: "Soft lavender florals, quilted for weekends away.", description: "Painterly lavender florals on a quilted duffel, with cream handles and a shoulder strap. The lilac lining keeps a laptop pocket, slip pockets and bottle sleeves.", colours: ["var(--lavender)", "var(--powder)", "var(--ivory)"], material: "Quilted printed cotton, lilac cotton lining" }),
  mk("leaf-garden-duffel", { name: "Leaf Garden Duffel", price: 2690, collection: "travel-bags", bg: "var(--sage)", blurb: "Fresh green leaves, sage-green lining.", description: "A leaf-print duffel with cream webbing handles and a detachable strap. Open it to a sage lining with a laptop pocket, slip pockets and bottle sleeves.", colours: ["var(--sage)", "var(--butter)", "var(--ivory)"], material: "Quilted printed cotton, sage cotton lining" }),
  mk("block-print-duffel", { name: "Block Print Duffel", price: 2890, collection: "travel-bags", bg: "var(--peach)", blurb: "Rust block prints on black, lined in tan.", description: "Block-style motifs in rust and cream on a black base, with black webbing handles and a tan lining. A laptop pocket, slip pockets and bottle sleeves sit inside.", colours: ["var(--ink)", "var(--brick)", "var(--peach)"], material: "Quilted printed cotton, tan cotton lining" }),
  mk("pink-gingham-duffel", { name: "Pink Gingham Duffel", price: 2590, collection: "travel-bags", bg: "var(--pink)", blurb: "Pink gingham weekender, pink lining.", description: "A quilted gingham duffel with cream handles and a shoulder strap, lined in pink with a laptop pocket, slip pockets and bottle sleeves.", colours: ["var(--pink)", "var(--ivory)"], material: "Quilted gingham cotton, pink cotton lining" }),
  mk("rose-garden-storage", { name: "Rose Garden Storage Bag", price: 1190, collection: "storage-bags", bg: "var(--butter)", blurb: "A big quilted storage bag in pink florals.", description: "Roomy enough for duvets and winter woollens: a wide zip top, sturdy cream handles and a soft quilted body in a rose-and-leaf print.", colours: ["var(--pink)", "var(--sage)", "var(--ivory)"], material: "Quilted printed cotton" }),
  mk("teal-meadow-storage", { name: "Teal Meadow Storage Bag", price: 1190, collection: "storage-bags", bg: "var(--butter)", blurb: "Teal leaves and marigold blooms.", description: "A storage bag in teal leaves and apricot blooms, with a double zip, cream handles and a cream lining that opens wide over your blankets.", colours: ["var(--powder)", "var(--peach)", "var(--ivory)"], material: "Quilted printed cotton, cream lining" }),
  mk("green-leaf-storage", { name: "Green Leaf Storage Bag", price: 1190, collection: "storage-bags", bg: "var(--sage)", blurb: "Leaf print, with room for your blankets.", description: "A fresh leaf print with cream handles and a cream lining. Also available in gingham, blue floral, lavender and block-print.", colours: ["var(--sage)", "var(--butter)", "var(--ivory)"], material: "Quilted printed cotton, cream lining" }),
  mk("pink-gingham-storage", { name: "Pink Gingham Storage Bag", price: 1190, collection: "storage-bags", bg: "var(--pink)", blurb: "Pink gingham, big enough for a whole season.", description: "A generous quilted gingham storage bag with a long zip and two sturdy handles. It looks lovely at the foot of a bed.", colours: ["var(--pink)", "var(--ivory)"], material: "Quilted gingham cotton" }),
  mk("orange-gingham-pouch", { name: "Orange Gingham Pouch", price: 590, collection: "multipurpose-bags", bg: "var(--peach)", blurb: "A puffy orange pouch for everything small.", description: "Diamond-quilted gingham with a cream zip, brass pulls and a woven WillowTote label. Inside, slip pockets and a zip pocket in a soft cream lining.", colours: [ORANGE, "var(--ivory)"], material: "Quilted gingham cotton, cream lining" }),
  mk("pink-gingham-pouch-set", { name: "Pink Gingham Pouch Set", price: 1290, collection: "multipurpose-bags", bg: "var(--pink)", blurb: "Three nesting pouches in pink gingham.", description: "Three quilted pouches in graduated sizes with brass zip pulls. The cream interiors have slip pockets and a zip pocket, for cosmetics, cables and chargers.", colours: ["var(--pink)", "var(--ivory)"], material: "Quilted gingham cotton, cream lining" }),
  mk("blue-gingham-dhobi", { name: "Blue Gingham Dhobi Bag", price: 1590, collection: "dhobi-bags", bg: "var(--powder)", blurb: "Powder-blue gingham with a tie-bow lining.", description: "A soft, quilted dhobi bag in powder-blue gingham with wide cream handles and a long zip. Inside, slip pockets, a zip pocket and a gingham tie.", colours: ["var(--powder)", "var(--ivory)"], material: "Quilted gingham cotton, cream lining" }),
  mk("navy-denim-baguette", { name: "Navy Denim Baguette", price: 1690, collection: "denim", bg: "var(--powder)", portrait: true, focus: "50% 62%", blurb: "A navy denim baguette with a silver chain.", description: "Washed navy denim with a buckled flap, silver chain and a detachable strap. The cream lining holds slip pockets and a zip pocket.", colours: ["var(--denim)", "var(--ivory)"], material: "Navy denim, cream cotton lining, silver hardware" }),
];

export const featuredSlugs = ["gingham-heart-handbag", "paisley-scrunchie-crossbody", "lavender-bloom-duffel", "red-gingham-laptop-sleeve", "pink-gingham-pouch-set", "patchwork-bloom-tote", "navy-denim-baguette", "blue-gingham-dhobi"];

export const formatPrice = (n: number) => `₹${n.toLocaleString("en-IN")}`;
export const getCollection = (slug: string) => collections.find((c) => c.slug === slug);
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const productsIn = (slug: string) => products.filter((p) => p.collection === slug);
export const featured = featuredSlugs.map((s) => getProduct(s)!);
export const detailShots = {
  stitching: assetSm("orange-gingham-pouch", "d1")!,
  fabric: assetSm("paisley-scrunchie-crossbody", "d1")!,
  lining: assetSm("lavender-bloom-duffel", "inn")!,
};
