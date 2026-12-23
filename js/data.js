/* ============================================================
   ZD Global — Store data  (EDIT THIS FILE for your real products)
   - price        = single/retail price (USD base)
   - wholesale    = bulk price per piece (USD base)
   - minWholesale = minimum pieces for wholesale price
   - frames       = array of 360° image URLs (drag to rotate)
   - video        = short product video URL (model clip)
   - group        = top menu group (Apparel / Caps / Jewelry / Makeup)
   ============================================================ */

const STORE = {
  name: "ZD Global",
  tagline: "Premium Apparel & Lifestyle, Based in the UAE",
  email: "zdglobalofficial@gmail.com",
  whatsapp: "923006114899",
  whatsappSecond: "971547580781",
  waLink: function(){ return "https://wa.me/" + this.whatsapp; },
  baseCurrency: "USD",
  rates: { USD:1, GBP:0.79, EUR:0.92, AED:3.67, PKR:278 },
  symbols: { USD:"$", GBP:"£", EUR:"€", AED:"AED ", PKR:"Rs " },
  groups: ["Apparel", "Caps", "Jewelry", "Makeup", "Digital Designs"],
  uaeDelivery: 30/3.67,
  pkrDelivery: 280/278,
  wholesaleMin: 10
};

// NOTE: prices are stored in USD. 1 USD = 3.67 AED (see STORE.rates).
// A product priced "15 AED retail / 8 AED bulk" is stored as ~4.09 / ~2.18 USD,
// so switching the store currency to AED displays exactly 15 / 8.

// Categories supplied by the owner; products are assigned when their details are confirmed.
const SHOP_CATEGORIES = [
  {id:"mens-polo", name:"Men’s Polo T-Shirts"},
  {id:"mens-swim-shorts", name:"Men’s Swimming Shorts"},
  {id:"mens-short-sleeve", name:"Men’s Short-Sleeve T-Shirts"},
  {id:"mens-long-sleeve", name:"Men’s Long-Sleeve T-Shirts"},
  {id:"mens-long-collar", name:"Men’s Long-Sleeve Collared T-Shirts"},
  {id:"mens-short-polo", name:"Men’s Short-Sleeve Polo Shirts"},
  {id:"ladies-crop-tops", name:"Ladies’ Crop Tops"},
  {id:"unisex-hoodies", name:"Unisex Hoodies"},
  {id:"ladies-shirts", name:"Ladies’ Shirts"},
  {id:"baby-boys-tshirts", name:"Baby Boys’ T-Shirts"},
  {id:"mens-trousers", name:"Men’s Trousers"},
  {id:"canopy-cover", name:"Canopy Covers"},
  {id:"ladies-polo", name:"Ladies’ Polo Shirts"},
  {id:"digital-designs", name:"Digital Designs"},
  {id:"pakistan-only", name:"Pakistan Only"}
];

const PRODUCTS = [
  /* ---- REAL PRODUCT ADDED (bulk stock from owner) ---- */
  {
    id:"polo-lacoste-bulk", shopCategories:["mens-polo", "mens-short-polo"], group:"Apparel", category:"Polo Shirts",
    name:"Men's Striped Polo T-Shirt", price:19/3.67, wholesale:9/3.67, minWholesale:10,
    oldPrice:null, rating:null, reviews:0, badge:"Bulk Available",
    colors:["Striped — confirm color on WhatsApp"], sizes:["S","M","L","XL","XXL"],
    desc:"Men's polo shirt. Stock: 1,272 pieces. Five colours available; contact us to confirm shades. Brand as supplied: Lacoste.",
    image:"assets/img/striped-polo-clean.jpg", cardImage:"assets/img/striped-polo-model.jpg", imageEdited:true, aiModel:"assets/img/striped-polo-model.jpg", aiViews:[{label:"Front · original photo",src:"assets/img/striped-polo-original.jpg"},{label:"Side · AI illustration",src:"assets/img/polo-ai-side.jpg"},{label:"Back · AI illustration",src:"assets/img/polo-ai-back-clean.jpg"}], imageBg:"#f3eee8",
    frames:[], video:"", stock:1272, brandNote:"Lacoste"

  },
  /* ---- REAL PRODUCT ADDED (bulk stock from owner) ---- */
  {
    id:"polo-uspolo-bulk", shopCategories:["mens-polo"], group:"Apparel", category:"Polo Shirts",
    name:"Men's Polo T-Shirt", price:4.09, wholesale:2.18, minWholesale:10,
    oldPrice:null, rating:4.7, reviews:3010, badge:"Bulk Deal",
    colors:["Color 1"], sizes:["S","M","L","XL","XXL"],
    desc:"Classic fitted men's polo t-shirt, premium cotton blend. Bulk stock 3010 pcs. Sizes S–XXL. Single piece also available.",
    image:"assets/img/uspolo-model-f1.png", imageBg:"#eef0f4",
    frames:["assets/img/uspolo-model-f1.png","assets/img/uspolo-model-f2.png","assets/img/uspolo-model-f3.png"],
    video:"", stock:3010, brandNote:"US Polo", colorsImage:"assets/img/uspolo-colors.jpg"
  },
  {
    id:"mens-swimming-shorts-hm", shopCategories:["mens-swim-shorts"], group:"Apparel", category:"Swimming Shorts",
    name:"Men’s Swimming Shorts", price:13/3.67, wholesale:8/3.67, minWholesale:10,
    rating:null, reviews:0, badge:"Bulk Available", stock:3120, brandNote:"H&M",
    colors:["Palm print","Green floral","Pink and green swirl","Other design — confirm on WhatsApp"], sizes:["S","M","L","XL"],
    desc:"Men’s swimming shorts. Brand as supplied: H&M. Stock: 3,120 pieces, 20 colours/designs. Please confirm your chosen design and availability on WhatsApp.",
    image:"assets/img/swim-palm-clear.jpg", imageBg:"#f4eee6", cardImage:"assets/img/swim-palm-model.jpg", aiModel:"assets/img/swim-palm-model.jpg",
    gallery:[{label:"Palm print",src:"assets/img/swim-palm-clear.jpg",original:"assets/img/swim-palm-original.jpg"},{label:"Green floral",src:"assets/img/swim-green-clear.jpg",original:"assets/img/swim-green-original.jpg"},{label:"Pink and green swirl",src:"assets/img/swim-pink-clear.jpg",original:"assets/img/swim-pink-original.jpg"},{label:"Assorted designs",src:"assets/img/swim-assortment-clear.jpg",original:"assets/img/swim-assortment-original.jpg"}],
    aiViews:[{label:"Front · original photo",src:"assets/img/swim-palm-original.jpg"},{label:"Side · AI illustration",src:"assets/img/swim-palm-side-ai.jpg"},{label:"Back · AI illustration",src:"assets/img/swim-palm-back-ai.jpg"}], frames:[], video:""
  },
  {
    id:"viessmann-mens-half-sleeve-tshirt", shopCategories:["mens-short-sleeve"], group:"Apparel", category:"T-Shirts",
    name:"Men’s Half Sleeve T-Shirt", price:12/3.67, wholesale:8/3.67, minWholesale:10,
    rating:null, reviews:0, badge:"Bulk Available", stock:1382, brandNote:"Viessman",
    colors:["Black"], sizes:["S","M","L","XL","XXL"],
    desc:"Men’s half sleeve T-shirt. Brand as supplied: Viessman. Stock: 1,382 pieces; one colour available.",
    image:"assets/img/viessmann-studio.jpg", photoNote:"AI-enhanced and background edited; details may differ. See the original for accuracy.", mainImage:"assets/img/viessmann-model-final.jpg", originalImage:"assets/img/viessmann-original.jpg", imageBg:"#f3f1ef",
    cardImage:"assets/img/viessmann-model-final.jpg", aiModel:"assets/img/viessmann-model-final.jpg",
    aiViews:[{label:"Front · AI-enhanced",src:"assets/img/viessmann-studio.jpg"},{label:"Side · AI illustration",src:"assets/img/viessmann-side-ai.jpg"},{label:"Back · AI illustration",src:"assets/img/viessmann-back-ai.jpg"}], frames:[], video:""
  },
  {
    id:"viessmann-mens-full-sleeve-tshirt", shopCategories:["mens-long-sleeve"], group:"Apparel", category:"T-Shirts",
    name:"Men’s Full Sleeve T-Shirt", price:13/3.67, wholesale:8/3.67, minWholesale:10,
    rating:null, reviews:0, badge:"Bulk Available", stock:1045, brandNote:"Viessman",
    colors:["Black"], sizes:["S","M","L","XL","XXL"],
    desc:"Men’s full sleeve T-shirt. Brand as supplied: Viessman. Stock: 1,045 pieces; one colour available.",
    image:"assets/img/viessmann-long-studio.jpg", mainImage:"assets/img/viessmann-long-model.jpg", originalImage:"assets/img/viessmann-long-original.jpg", photoNote:"AI-enhanced and background edited; details may differ. See the original for accuracy.", imageBg:"#f3f1ef",
    cardImage:"assets/img/viessmann-long-model.jpg", aiModel:"assets/img/viessmann-long-model.jpg",
    aiViews:[{label:"Front · AI-enhanced",src:"assets/img/viessmann-long-studio.jpg"},{label:"Side · AI illustration",src:"assets/img/viessmann-long-side-fixed.jpg"},{label:"Back · AI illustration",src:"assets/img/viessmann-long-back-clean.jpg"}], frames:[], video:""
  },
  {
    id:"tahari-ladies-printed-shirts", shopCategories:["ladies-shirts"], group:"Apparel", category:"Ladies’ Shirts",
    name:"Tahari Ladies’ Printed Shirt", price:23/3.67, wholesale:16/3.67, minWholesale:10,
    rating:null, reviews:0, badge:"Bulk Available", stock:1800, brandNote:"Tahari",
    colors:["Green & rust leaves","Blue mosaic","Navy & peach","Blue paisley","Cream & black","Mauve","Rust swirls","Green & white","Black swirls","Pink & white"], sizes:["S","M","L","XL","XXL"],
    desc:"Ladies’ printed shirts. Brand as supplied: Tahari. Stock: 1,800 pieces; 10 colours/designs. Select a design and confirm availability on WhatsApp. Model images are AI illustrations; prints, colours and garment details may differ from the supplied photos.",
    image:"assets/img/tahari/assorted-reference.jpg", imageBg:"#f3f1ec", cardImage:"assets/img/tahari/model-leaf.jpg", mainImage:"assets/img/tahari/model-leaf.jpg",
    mainImages:{"Green & rust leaves":"assets/img/tahari/model-leaf.jpg","Blue mosaic":"assets/img/tahari/model-mosaic.jpg","Navy & peach":"assets/img/tahari/model-navy.jpg","Blue paisley":"assets/img/tahari/model-paisley.jpg","Cream & black":"assets/img/tahari/model-cream-black.jpg","Mauve":"assets/img/tahari/model-purple.jpg","Rust swirls":"assets/img/tahari/model-rust.jpg","Green & white":"assets/img/tahari/model-green.jpg","Black swirls":"assets/img/tahari/model-swirls.jpg","Pink & white":"assets/img/tahari/model-pink.jpg"},
    aiViewsByColor:{"Green & rust leaves":[{label:"Front · AI model",src:"assets/img/tahari/model-leaf.jpg"},{label:"Side · AI estimate",src:"assets/img/tahari/leaf-side.jpg"},{label:"Back · AI estimate",src:"assets/img/tahari/leaf-back.jpg"}],"Blue mosaic":[{label:"Front · AI model",src:"assets/img/tahari/model-mosaic.jpg"},{label:"Side · AI estimate",src:"assets/img/tahari/mosaic-side.jpg"},{label:"Back · AI estimate",src:"assets/img/tahari/mosaic-back.jpg"}],"Navy & peach":[{label:"Front · AI model",src:"assets/img/tahari/model-navy.jpg"},{label:"Side · AI estimate",src:"assets/img/tahari/navy-side.jpg"},{label:"Back · AI estimate",src:"assets/img/tahari/navy-back.jpg"}],"Blue paisley":[{label:"Front · AI model",src:"assets/img/tahari/model-paisley.jpg"},{label:"Side · AI estimate",src:"assets/img/tahari/paisley-side.jpg"},{label:"Back · AI estimate",src:"assets/img/tahari/paisley-back.jpg"}],"Cream & black":[{label:"Front · AI model",src:"assets/img/tahari/model-cream-black.jpg"},{label:"Side · AI estimate",src:"assets/img/tahari/cream-black-side.jpg"},{label:"Back · AI estimate",src:"assets/img/tahari/cream-black-back.jpg"}],"Mauve":[{label:"Front · AI model",src:"assets/img/tahari/model-purple.jpg"},{label:"Side · AI estimate",src:"assets/img/tahari/purple-side.jpg"},{label:"Back · AI estimate",src:"assets/img/tahari/purple-back.jpg"}],"Rust swirls":[{label:"Front · AI model",src:"assets/img/tahari/model-rust.jpg"},{label:"Side · AI estimate",src:"assets/img/tahari/rust-side.jpg"},{label:"Back · AI estimate",src:"assets/img/tahari/rust-back.jpg"}],"Green & white":[{label:"Front · AI model",src:"assets/img/tahari/model-green.jpg"},{label:"Side · AI estimate",src:"assets/img/tahari/green-side.jpg"},{label:"Back · AI estimate",src:"assets/img/tahari/green-back.jpg"}],"Black swirls":[{label:"Front · AI model",src:"assets/img/tahari/model-swirls.jpg"},{label:"Side · AI estimate",src:"assets/img/tahari/swirls-side.jpg"},{label:"Back · AI estimate",src:"assets/img/tahari/swirls-back.jpg"}],"Pink & white":[{label:"Front · AI model",src:"assets/img/tahari/model-pink.jpg"},{label:"Side · AI estimate",src:"assets/img/tahari/pink-side.jpg"},{label:"Back · AI estimate",src:"assets/img/tahari/pink-back.jpg"}]},
    missingViewsNote:"Side and back illustrations for this design are coming soon.",
    galleryNote:"Select a colour above to see its AI model illustration. These illustrations are approximate, especially where the supplied shirts were folded. Refer to the supplied photos for prints and confirm the design before ordering.", galleryOriginalLabel:"View supplied photo ↗",
    gallery:[{label:"Assorted designs · supplied photo",src:"assets/img/tahari/assorted-reference.jpg",original:"assets/img/tahari/assorted-reference.jpg"},{label:"Navy print · supplied photo",src:"assets/img/tahari/hanging-reference.jpg",original:"assets/img/tahari/hanging-reference.jpg"},{label:"Leaf print · supplied reference",src:"assets/img/tahari/leaf-reference.jpg",original:"assets/img/tahari/leaf-reference.jpg"},{label:"Mosaic print · supplied reference",src:"assets/img/tahari/mosaic-reference.jpg",original:"assets/img/tahari/mosaic-reference.jpg"}], frames:[], video:""
  },
  {
    id:"next-mens-relaxed-trousers", shopCategories:["mens-trousers"], group:"Apparel", category:"Trousers",
    name:"Next Men’s Relaxed Drawstring Trousers", price:25/3.67, wholesale:16/3.67, minWholesale:10,
    rating:null, reviews:0, badge:"Bulk Available", stock:876, brandNote:"Next",
    colors:["Cream", "Light blue", "Beige", "Dark brown", "Olive grey", "Sage green", "Navy", "Grey check"], sizes:["32","34","36","38"],
    desc:"Men’s relaxed drawstring trousers. Brand as supplied: Next. Stock: 876 pieces. Eight colours pictured (cream, light blue, beige, dark brown, olive grey, sage green, navy, grey check). Waist sizes 32, 34, 36 & 38. Model images are AI illustrations for Cream, Sage green and Grey check; please confirm colours, designs and stock on WhatsApp.",
    image:"assets/img/next-trousers/ironed-cream.jpg", imageBg:"#f3f1ec", cardImage:"assets/img/next-trousers/model-cream.jpg", mainImage:"assets/img/next-trousers/model-cream.jpg",
    mainImages:{"Cream":"assets/img/next-trousers/model-cream.jpg", "Light blue":"assets/img/next-trousers/ironed-lightblue.jpg", "Beige":"assets/img/next-trousers/ironed-beige.jpg", "Dark brown":"assets/img/next-trousers/ironed-darkbrown.jpg", "Olive grey":"assets/img/next-trousers/ironed-olive.jpg", "Sage green":"assets/img/next-trousers/model-sage.jpg", "Navy":"assets/img/next-trousers/ironed-navy.jpg", "Grey check":"assets/img/next-trousers/model-gray.jpg"},
    galleryNote:"Flat product photos have been AI-ironed and cleaned. Cream and Grey check open on AI model illustrations; other designs show AI-ironed product photos. All model and AI images are approximate and may differ from the supplied photos; please confirm colour, design and stock on WhatsApp.", galleryOriginalLabel:"View supplied photo ↗",
    gallery:[{label:"Cream · AI-ironed",src:"assets/img/next-trousers/ironed-cream.jpg",original:"assets/img/next-trousers/supplied-cream.jpg"},{label:"Light blue · AI-ironed",src:"assets/img/next-trousers/ironed-lightblue.jpg",original:"assets/img/next-trousers/supplied-assorted.jpg"},{label:"Beige · AI-ironed",src:"assets/img/next-trousers/ironed-beige.jpg",original:"assets/img/next-trousers/supplied-assorted.jpg"},{label:"Dark brown · AI-ironed",src:"assets/img/next-trousers/ironed-darkbrown.jpg",original:"assets/img/next-trousers/supplied-assorted.jpg"},{label:"Olive grey · AI-ironed",src:"assets/img/next-trousers/ironed-olive.jpg",original:"assets/img/next-trousers/supplied-assorted.jpg"},{label:"Sage green · AI-ironed",src:"assets/img/next-trousers/ironed-sage.jpg",original:"assets/img/next-trousers/supplied-folded.jpg"},{label:"Navy · AI-ironed",src:"assets/img/next-trousers/ironed-navy.jpg",original:"assets/img/next-trousers/supplied-folded.jpg"},{label:"Grey check · AI-ironed",src:"assets/img/next-trousers/ironed-gray.jpg",original:"assets/img/next-trousers/supplied-folded.jpg"}],
    aiViewsByColor:{"Cream":[{label:"Front · AI model",src:"assets/img/next-trousers/model-cream.jpg"},{label:"Side · AI estimate",src:"assets/img/next-trousers/view-cream-side.jpg"},{label:"Back · AI estimate",src:"assets/img/next-trousers/view-cream-back.jpg"}],"Sage green":[{label:"Front · AI model",src:"assets/img/next-trousers/model-sage.jpg"},{label:"Side · AI estimate",src:"assets/img/next-trousers/view-sage-side.jpg"},{label:"Back · AI estimate",src:"assets/img/next-trousers/view-sage-back.jpg"}],"Grey check":[{label:"Front · AI model",src:"assets/img/next-trousers/model-gray.jpg"},{label:"Side · AI estimate",src:"assets/img/next-trousers/view-gray-side.jpg"},{label:"Back · AI estimate",src:"assets/img/next-trousers/view-gray-back.jpg"}]},
    framesByColor:{"Cream":["assets/img/next-trousers/model-cream.jpg","assets/img/next-trousers/view-cream-side.jpg","assets/img/next-trousers/view-cream-back.jpg"],"Sage green":["assets/img/next-trousers/model-sage.jpg","assets/img/next-trousers/view-sage-side.jpg","assets/img/next-trousers/view-sage-back.jpg"],"Grey check":["assets/img/next-trousers/model-gray.jpg","assets/img/next-trousers/view-gray-side.jpg","assets/img/next-trousers/view-gray-back.jpg"]}, missingViewsNote:"Estimated side/back AI views are available for Cream, Sage green and Grey check. The other colours show AI-ironed product photos. Model and AI images are approximate.", frames:[], video:""
  },
  {
    id:"moin-unisex-hoodie", shopCategories:["unisex-hoodies"], group:"Apparel", category:"Hoodies",
    name:"Moin Unisex Hoodie", price:20/3.67, wholesale:14/3.67, minWholesale:10,
    rating:null, reviews:0, badge:"Bulk Available", stock:1311, brandNote:"Moin",
    colors:["Cream", "Knockout Pink", "Teal green", "Neon green", "Royal blue", "Neon yellow"], sizes:["S","M","L","XL","XXL","XXXL"],
    desc:"Unisex hoodie. Brand as supplied: Moin. Stock: 1,311 pieces; 5 colours reported, six pictured (cream, knockout pink, teal green, neon green, royal blue, neon yellow). Sizes S–XXXL. Model images are AI illustrations and may differ from the supplied photos; please confirm availability on WhatsApp.",
    image:"assets/img/moin-hoodies/ironed-cream.jpg", imageBg:"#f3f1ec", cardImage:"assets/img/moin-hoodies/model-cream.jpg", mainImage:"assets/img/moin-hoodies/model-cream.jpg",
    mainImages:{"Cream":"assets/img/moin-hoodies/model-cream.jpg", "Knockout Pink":"assets/img/moin-hoodies/model-pink.jpg", "Teal green":"assets/img/moin-hoodies/ironed-teal.jpg", "Neon green":"assets/img/moin-hoodies/ironed-neon-green.jpg", "Royal blue":"assets/img/moin-hoodies/ironed-blue.jpg", "Neon yellow":"assets/img/moin-hoodies/ironed-neon-yellow.jpg"},
    galleryNote:"Flat product photos have been AI-ironed and cleaned; tags and stock notes were removed. Cream and Knockout Pink open on AI model illustrations; other designs show AI-ironed product photos. All model and AI images are approximate and may differ; please confirm colour, design and stock on WhatsApp.", galleryOriginalLabel:"View supplied photo ↗",
    gallery:[{label:"Cream · AI-ironed",src:"assets/img/moin-hoodies/ironed-cream.jpg",original:"assets/img/moin-hoodies/supplied-cream.jpg"},{label:"Knockout Pink · AI-ironed",src:"assets/img/moin-hoodies/ironed-pink.jpg",original:"assets/img/moin-hoodies/supplied-pink.jpg"},{label:"Teal green · AI-ironed",src:"assets/img/moin-hoodies/ironed-teal.jpg",original:"assets/img/moin-hoodies/supplied-teal.jpg"},{label:"Neon green · AI-ironed",src:"assets/img/moin-hoodies/ironed-neon-green.jpg",original:"assets/img/moin-hoodies/supplied-packaged.jpg"},{label:"Royal blue · AI-ironed",src:"assets/img/moin-hoodies/ironed-blue.jpg",original:"assets/img/moin-hoodies/supplied-packaged.jpg"},{label:"Neon yellow · AI-ironed",src:"assets/img/moin-hoodies/ironed-neon-yellow.jpg",original:"assets/img/moin-hoodies/supplied-packaged.jpg"},{label:"White · AI-ironed",src:"assets/img/moin-hoodies/ironed-white.jpg",original:"assets/img/moin-hoodies/supplied-packaged.jpg"},{label:"Royal blue · AI model",src:"assets/img/moin-hoodies/model-blue.jpg",original:"assets/img/moin-hoodies/ironed-blue.jpg"}],
    aiViewsByColor:{"Cream":[{label:"Front · AI model",src:"assets/img/moin-hoodies/model-cream.jpg"},{label:"Side · AI estimate",src:"assets/img/moin-hoodies/view-cream-side.jpg"},{label:"Back · AI estimate",src:"assets/img/moin-hoodies/view-cream-back.jpg"}],"Knockout Pink":[{label:"Front · AI model",src:"assets/img/moin-hoodies/model-pink.jpg"},{label:"Side · AI estimate",src:"assets/img/moin-hoodies/view-pink-side.jpg"},{label:"Back · AI estimate",src:"assets/img/moin-hoodies/view-pink-back.jpg"}],"Teal green":[{label:"Front · AI model",src:"assets/img/moin-hoodies/model-teal.jpg"},{label:"Side · AI estimate",src:"assets/img/moin-hoodies/view-teal-side-v2.jpg"},{label:"Back · AI estimate",src:"assets/img/moin-hoodies/view-teal-back.jpg"}],"Neon green":[{label:"Front · AI model",src:"assets/img/moin-hoodies/model-neon-green.jpg"},{label:"Side · AI estimate",src:"assets/img/moin-hoodies/view-neon-green-side.jpg"},{label:"Back · AI estimate",src:"assets/img/moin-hoodies/view-neon-green-back.jpg"}],"Neon yellow":[{label:"Front · AI model",src:"assets/img/moin-hoodies/model-neon-yellow.jpg"},{label:"Side · AI estimate",src:"assets/img/moin-hoodies/view-neon-yellow-side.jpg"},{label:"Back · AI estimate",src:"assets/img/moin-hoodies/view-neon-yellow-back.jpg"}]},
    framesByColor:{"Cream":["assets/img/moin-hoodies/model-cream.jpg","assets/img/moin-hoodies/view-cream-side.jpg","assets/img/moin-hoodies/view-cream-back.jpg"],"Knockout Pink":["assets/img/moin-hoodies/model-pink.jpg","assets/img/moin-hoodies/view-pink-side.jpg","assets/img/moin-hoodies/view-pink-back.jpg"],"Teal green":["assets/img/moin-hoodies/model-teal.jpg","assets/img/moin-hoodies/view-teal-side.jpg","assets/img/moin-hoodies/view-teal-back.jpg"],"Neon green":["assets/img/moin-hoodies/model-neon-green.jpg","assets/img/moin-hoodies/view-neon-green-side.jpg","assets/img/moin-hoodies/view-neon-green-back.jpg"],"Neon yellow":["assets/img/moin-hoodies/model-neon-yellow.jpg","assets/img/moin-hoodies/view-neon-yellow-side.jpg","assets/img/moin-hoodies/view-neon-yellow-back.jpg"]}, missingViewsNote:"Estimated side/back AI views are available for Cream, Knockout Pink, Teal green, Neon green and Neon yellow. Royal blue shows an AI model front only (side/back coming soon); other views show AI-ironed product photos. Model and AI images are approximate.", frames:[], video:""
  },
  {
    id:"pepco-baby-boys-tshirts", shopCategories:["baby-boys-tshirts"], group:"Apparel", category:"T-Shirts",
    name:"Pepco Baby Boys’ T-Shirt", price:11/3.67, wholesale:6/3.67, minWholesale:10,
    rating:null, reviews:0, badge:"Bulk Available", stock:4603, brandNote:"Pepco",
    colors:["Charcoal speckle", "White floral", "Navy & green stripe", "Sage paisley", "White navy dots", "Light blue print"], sizes:["104","110","116","122","128","134"],
    desc:"Baby boys’ T-shirts. Brand as supplied: Pepco. Stock: 4,603 pieces; 12 colours/designs available, six pictured. Contact us on WhatsApp to confirm remaining designs and size availability. Model images are AI illustrations; prints, colours and details may differ from the supplied photos.",
    image:"assets/img/pepco-baby/ironed-speckle.jpg", imageBg:"#f3f1ec", cardImage:"assets/img/pepco-baby/model-speckle.jpg", mainImage:"assets/img/pepco-baby/model-speckle.jpg",
    mainImages:{"Charcoal speckle":"assets/img/pepco-baby/model-speckle.jpg", "White floral":"assets/img/pepco-baby/model-flower.jpg", "Navy & green stripe":"assets/img/pepco-baby/model-stripe.jpg", "Sage paisley":"assets/img/pepco-baby/model-paisley.jpg", "White navy dots":"assets/img/pepco-baby/model-dots.jpg", "Light blue print":"assets/img/pepco-baby/model-blue.jpg"},
    galleryNote:"Flat product photos have been AI-ironed and cleaned; creases, stock notes, tape and tags were removed. The front opens on an AI model illustration. Models and side/back views are AI illustrations/estimates and may differ; please confirm print, colour and stock on WhatsApp.", galleryOriginalLabel:"View supplied photo ↗",
    gallery:[{label:"Charcoal speckle · AI-ironed",src:"assets/img/pepco-baby/ironed-speckle.jpg",original:"assets/img/pepco-baby/photo-speckle.jpg"}, {label:"White floral · AI-ironed",src:"assets/img/pepco-baby/ironed-flower.jpg",original:"assets/img/pepco-baby/photo-flower.jpg"}, {label:"Navy & green stripe · AI-ironed",src:"assets/img/pepco-baby/ironed-stripe.jpg",original:"assets/img/pepco-baby/photo-stripe.jpg"}, {label:"Sage paisley · AI-ironed",src:"assets/img/pepco-baby/ironed-paisley.jpg",original:"assets/img/pepco-baby/photo-paisley.jpg"}, {label:"White navy dots · AI-ironed",src:"assets/img/pepco-baby/ironed-dots.jpg",original:"assets/img/pepco-baby/photo-dots.jpg"}, {label:"Light blue print · AI-ironed",src:"assets/img/pepco-baby/ironed-blue.jpg",original:"assets/img/pepco-baby/photo-blue.jpg"}],
    aiViewsByColor:{"Charcoal speckle":[{label:"Front · AI model",src:"assets/img/pepco-baby/model-speckle.jpg"},{label:"Side · AI estimate",src:"assets/img/pepco-baby/view-speckle-side.jpg"},{label:"Back · AI estimate",src:"assets/img/pepco-baby/view-speckle-back.jpg"}],"White floral":[{label:"Front · AI model",src:"assets/img/pepco-baby/model-flower.jpg"},{label:"Side · AI estimate",src:"assets/img/pepco-baby/view-flower-side.jpg"},{label:"Back · AI estimate",src:"assets/img/pepco-baby/view-flower-back.jpg"}],"Navy & green stripe":[{label:"Front · AI model",src:"assets/img/pepco-baby/model-stripe.jpg"},{label:"Side · AI estimate",src:"assets/img/pepco-baby/view-stripe-side.jpg"},{label:"Back · AI estimate",src:"assets/img/pepco-baby/view-stripe-back.jpg"}],"Sage paisley":[{label:"Front · AI model",src:"assets/img/pepco-baby/model-paisley.jpg"},{label:"Side · AI estimate",src:"assets/img/pepco-baby/view-paisley-side.jpg"},{label:"Back · AI estimate",src:"assets/img/pepco-baby/view-paisley-back.jpg"}],"White navy dots":[{label:"Front · AI model",src:"assets/img/pepco-baby/model-dots.jpg"},{label:"Side · AI estimate",src:"assets/img/pepco-baby/view-dots-side.jpg"},{label:"Back · AI estimate",src:"assets/img/pepco-baby/view-dots-back.jpg"}],"Light blue print":[{label:"Front · AI model",src:"assets/img/pepco-baby/model-blue.jpg"},{label:"Side · AI estimate",src:"assets/img/pepco-baby/view-blue-side.jpg"},{label:"Back · AI estimate",src:"assets/img/pepco-baby/view-blue-back.jpg"}]},
    framesByColor:{"Charcoal speckle":["assets/img/pepco-baby/model-speckle.jpg","assets/img/pepco-baby/view-speckle-side.jpg","assets/img/pepco-baby/view-speckle-back.jpg"],"White floral":["assets/img/pepco-baby/model-flower.jpg","assets/img/pepco-baby/view-flower-side.jpg","assets/img/pepco-baby/view-flower-back.jpg"],"Navy & green stripe":["assets/img/pepco-baby/model-stripe.jpg","assets/img/pepco-baby/view-stripe-side.jpg","assets/img/pepco-baby/view-stripe-back.jpg"],"Sage paisley":["assets/img/pepco-baby/model-paisley.jpg","assets/img/pepco-baby/view-paisley-side.jpg","assets/img/pepco-baby/view-paisley-back.jpg"],"White navy dots":["assets/img/pepco-baby/model-dots.jpg","assets/img/pepco-baby/view-dots-side.jpg","assets/img/pepco-baby/view-dots-back.jpg"],"Light blue print":["assets/img/pepco-baby/model-blue.jpg","assets/img/pepco-baby/view-blue-side.jpg","assets/img/pepco-baby/view-blue-back.jpg"]}, frames:[], video:""
  },
  {
    id:"pepco-mens-printed-half-sleeve-tshirt", shopCategories:["mens-short-sleeve"], group:"Apparel", category:"T-Shirts",
    name:"Pepco Men’s Printed Half Sleeve T-Shirt", price:12/3.67, wholesale:7/3.67, minWholesale:10,
    rating:null, reviews:0, badge:"Bulk Available", stock:2570, brandNote:"Pepco",
    colors:["Black · Brave","Blue · Deserts"], sizes:["M","L","XL","XXL"],
    desc:"Men’s printed half sleeve T-shirts. Brand supplied: Pepco. The black shirt’s neck label reads Alphar One. Stock: 2,570 pieces, two pictured colours/designs. Confirm size and design availability.",
    image:"assets/img/pepco/black-tag-removed.jpg", imageBg:"#f3f1ec", cardImage:"assets/img/pepco/black-model.jpg", mainImage:"assets/img/pepco/black-model.jpg",
    mainImages:{"Black · Brave":"assets/img/pepco/black-model.jpg","Blue · Deserts":"assets/img/pepco/blue-model.jpg"},
    galleryNote:"Product photos have been edited to remove tags and clean the background. Wrinkles remain. AI-ironed and model images are approximations and may change print or details.", galleryOriginalLabel:"View edited product photo ↗",
    gallery:[{label:"Black · edited product photo",src:"assets/img/pepco/black-tag-removed.jpg",original:"assets/img/pepco/black-tag-removed.jpg"},{label:"Blue · edited product photo",src:"assets/img/pepco/blue-tag-removed.jpg",original:"assets/img/pepco/blue-tag-removed.jpg"},{label:"Black · AI-ironed",src:"assets/img/pepco/black-ironed.jpg",original:"assets/img/pepco/black-tag-removed.jpg"},{label:"Blue · AI-ironed",src:"assets/img/pepco/blue-ironed.jpg",original:"assets/img/pepco/blue-tag-removed.jpg"}],
    aiViewsByColor:{"Black · Brave":[{label:"Front · edited product photo",src:"assets/img/pepco/black-tag-removed.jpg"},{label:"Side · AI estimate",src:"assets/img/pepco/black-side.jpg"},{label:"Back · AI estimate",src:"assets/img/pepco/black-back.jpg"}],"Blue · Deserts":[{label:"Front · edited product photo",src:"assets/img/pepco/blue-tag-removed.jpg"},{label:"Side · AI estimate",src:"assets/img/pepco/blue-side.jpg"},{label:"Back · AI estimate",src:"assets/img/pepco/blue-back.jpg"}]}, frames:[], video:""
  },
  {
    id:"moin-mens-half-sleeve-tshirt", shopCategories:["mens-short-sleeve"], group:"Apparel", category:"T-Shirts",
    name:"Moin Men’s Half Sleeve T-Shirt", price:13/3.67, wholesale:7/3.67, minWholesale:10,
    rating:null, reviews:0, badge:"Bulk Available", stock:610, brandNote:"Moin",
    colors:["Orange","Green"], sizes:["M","L","XL","XXL"],
    desc:"Men’s half sleeve T-shirt. Brand as supplied: Moin. Stock: 610 pieces; 3 colours reported. Orange and green are pictured; please ask about the third colour and availability.",
    image:"assets/img/moin/orange-clean.jpg", imageBg:"#f3f1ec", cardImage:"assets/img/moin/orange-model.jpg", mainImage:"assets/img/moin/orange-model.jpg",
    mainImages:{Orange:"assets/img/moin/orange-model.jpg",Green:"assets/img/moin/green-model.jpg"},
    galleryNote:"Original shirt photos have been cropped and their backgrounds cleaned. AI-enhanced images and model views are approximations; open the unedited originals to check details.",
    gallery:[{label:"Orange · cleaned original",src:"assets/img/moin/orange-photo-enhanced.jpg",original:"assets/img/moin/orange-original.jpg"},{label:"Green · cleaned original",src:"assets/img/moin/green-photo-enhanced.jpg",original:"assets/img/moin/green-original.jpg"},{label:"Orange · AI-enhanced",src:"assets/img/moin/orange-clean.jpg",original:"assets/img/moin/orange-original.jpg"},{label:"Green · AI-enhanced",src:"assets/img/moin/green-clean.jpg",original:"assets/img/moin/green-original.jpg"}],
    aiViewsByColor:{Orange:[{label:"Front · cleaned original",src:"assets/img/moin/orange-photo-enhanced.jpg"},{label:"Side · AI estimate",src:"assets/img/moin/orange-side.jpg"},{label:"Back · AI estimate",src:"assets/img/moin/orange-back.jpg"}],Green:[{label:"Front · cleaned original",src:"assets/img/moin/green-photo-enhanced.jpg"},{label:"Side · AI estimate",src:"assets/img/moin/green-side.jpg"},{label:"Back · AI estimate",src:"assets/img/moin/green-back.jpg"}]}, frames:[], video:""
  },
  {
    id:"livergy-half-sleeve-polo", shopCategories:["mens-polo","mens-short-polo"], group:"Apparel", category:"Polo Shirts",
    name:"Men’s Half Sleeve Polo", price:13/3.67, wholesale:8/3.67, minWholesale:10,
    rating:null, reviews:0, badge:"Bulk Available", stock:596, brandNote:"Livergy",
    colors:["Blue","Yellow"], sizes:["S","M","L","XL"], desc:"Men’s half sleeve polo. Brand as supplied: Livergy. Stock: 596 pieces, two colours. Confirm size and colour availability on WhatsApp.",
    image:"assets/img/livergy/blue-studio.jpg", imageBg:"#f3f1ec", cardImage:"assets/img/livergy/blue-model.jpg", mainImage:"assets/img/livergy/blue-model.jpg",
    mainImages:{Blue:"assets/img/livergy/blue-model.jpg", Yellow:"assets/img/livergy/yellow-model.jpg"},
    galleryNote:"AI-enhanced product images may differ from the originals. Blue shirt was partly covered in the original photo.",
    gallery:[{label:"Blue · AI-enhanced",src:"assets/img/livergy/blue-studio.jpg",original:"assets/img/livergy/blue-original.jpg"},{label:"Yellow · AI-enhanced",src:"assets/img/livergy/yellow-studio.jpg",original:"assets/img/livergy/yellow-original.jpg"},{label:"Blue collar · original",src:"assets/img/livergy/blue-collar-clear.jpg",original:"assets/img/livergy/blue-collar-original.jpg"}],
    aiViewsByColor:{Blue:[{label:"Blue front · AI-enhanced",src:"assets/img/livergy/blue-studio.jpg"},{label:"Blue side · AI illustration",src:"assets/img/livergy/blue-side-ai.jpg"},{label:"Blue back · AI illustration",src:"assets/img/livergy/blue-back-ai.jpg"}],Yellow:[{label:"Yellow front · AI-enhanced",src:"assets/img/livergy/yellow-studio.jpg"},{label:"Yellow side · AI illustration",src:"assets/img/livergy/yellow-side-ai.jpg"},{label:"Yellow back · AI illustration",src:"assets/img/livergy/yellow-back-ai.jpg"}]}, frames:[], video:""
  },
  {
    id:"ladies-ribbed-crop-tops", shopCategories:["ladies-crop-tops"], group:"Apparel", category:"Crop Tops",
    name:"Ladies’ Ribbed Sleeveless Crop Top", price:15/3.67, wholesale:6/3.67, minWholesale:10,
    rating:null, reviews:0, badge:"Bulk Available", stock:2270,
    colors:["Pink","Blush Pink","Black","White","Grey Marl","Green","Yellow","Lavender"],
    sizes:["XS","S","M","L","XL"],
    desc:"Ladies’ ribbed sleeveless crop top. Sizes XS–XL. 2,270 pieces. Colours: Pink, Blush Pink, Black, White, Grey Marl, Green, Yellow and Lavender. Ribbed stretch cotton. Please confirm colour, size and stock on WhatsApp before ordering. Model images and 360 frames are approximate AI illustrations and may differ in fit or shade; supplied photos have been edited to remove garment tags.",
    image:"assets/img/crop-tops/model-pink.jpg", imageBg:"#f6f3ef", cardImage:"assets/img/crop-tops/model-pink.jpg", mainImage:"assets/img/crop-tops/model-pink.jpg",
    mainImages:{"Pink":"assets/img/crop-tops/model-pink.jpg","Black":"assets/img/crop-tops/model-black.jpg","Grey Marl":"assets/img/crop-tops/model-grey-marl.jpg","White":"assets/img/crop-tops/flat-white.jpg","Green":"assets/img/crop-tops/flat-green.jpg","Yellow":"assets/img/crop-tops/flat-yellow.jpg"},
    galleryNote:"Supplied product photos have been edited to remove garment tags; background kept simple. Model and 360 frames are approximate AI illustrations and may differ from the supplied stock; please confirm colour, size and stock on WhatsApp.",
    galleryOriginalLabel:"View supplied photo ↗",
    gallery:[{label:"Pink · supplied photo (edited)",src:"assets/img/crop-tops/flat-pink.jpg",original:"assets/img/crop-tops/flat-pink.jpg"},{label:"Black · supplied photo (edited)",src:"assets/img/crop-tops/flat-black.jpg",original:"assets/img/crop-tops/flat-black.jpg"},{label:"Grey Marl · supplied photo (edited)",src:"assets/img/crop-tops/flat-grey-marl.jpg",original:"assets/img/crop-tops/flat-grey-marl.jpg"},{label:"White · supplied photo (edited)",src:"assets/img/crop-tops/flat-white.jpg",original:"assets/img/crop-tops/flat-white.jpg"},{label:"Green · supplied photo (edited)",src:"assets/img/crop-tops/flat-green.jpg",original:"assets/img/crop-tops/flat-green.jpg"},{label:"Yellow · supplied photo (edited)",src:"assets/img/crop-tops/flat-yellow.jpg",original:"assets/img/crop-tops/flat-yellow.jpg"},{label:"Pink · AI model",src:"assets/img/crop-tops/model-pink.jpg",original:"assets/img/crop-tops/model-pink.jpg"},{label:"Black · AI model",src:"assets/img/crop-tops/model-black.jpg",original:"assets/img/crop-tops/model-black.jpg"},{label:"Grey Marl · AI model",src:"assets/img/crop-tops/model-grey-marl.jpg",original:"assets/img/crop-tops/model-grey-marl.jpg"}],
    aiViewsByColor:{"Pink":[{label:"Front · AI model",src:"assets/img/crop-tops/model-pink.jpg"},{label:"Side · AI estimate",src:"assets/img/crop-tops/view-pink-side.jpg"},{label:"Back · AI estimate",src:"assets/img/crop-tops/view-pink-back.jpg"}],"Black":[{label:"Front · AI model",src:"assets/img/crop-tops/model-black.jpg"},{label:"Side · AI estimate",src:"assets/img/crop-tops/view-black-side.jpg"},{label:"Back · AI estimate",src:"assets/img/crop-tops/view-black-back.jpg"}],"Grey Marl":[{label:"Front · AI model",src:"assets/img/crop-tops/model-grey-marl.jpg"},{label:"Side · AI estimate",src:"assets/img/crop-tops/view-grey-marl-side.jpg"},{label:"Back · AI estimate",src:"assets/img/crop-tops/view-grey-marl-back.jpg"}]},
    framesByColor:{"Pink":["assets/img/crop-tops/model-pink.jpg","assets/img/crop-tops/view-pink-side.jpg","assets/img/crop-tops/view-pink-back.jpg"],"Black":["assets/img/crop-tops/model-black.jpg","assets/img/crop-tops/view-black-side.jpg","assets/img/crop-tops/view-black-back.jpg"],"Grey Marl":["assets/img/crop-tops/model-grey-marl.jpg","assets/img/crop-tops/view-grey-marl-side.jpg","assets/img/crop-tops/view-grey-marl-back.jpg"]},
    missingViewsNote:"Approximate AI frames, not a continuous 360° spin. AI model images are estimates. Lavender has no supplied photo yet — ask on WhatsApp for availability.",
    frames:[], video:""
  },
  /* ---- DIGITAL DESIGN SERVICES (files only; no physical printing/shipping) ---- */
  {
    id:"digital-tshirt-design", shopCategories:["digital-designs"], group:"Digital Designs", category:"Digital Designs",
    name:"Custom T-Shirt Design (Digital File)", price:15/3.67, wholesale:15/3.67, minWholesale:1,
    rating:null, reviews:0, badge:"Digital Only", stock:9999,
    colors:["Custom — your choice"], sizes:["Digital file (PNG/PDF/AI)"],
    desc:"Custom T-shirt designs made to your brief — front, back or all-over print. We deliver print-ready digital artwork (PNG/PDF, vector on request) via WhatsApp or email. Digital files only — physical printing, garments and shipping are NOT included. Confirm layout, colours, delivery time and price on WhatsApp. Sample artwork shown is AI-illustrative.",
    image:"assets/img/digital-designs/tshirt-mockup.jpg", imageBg:"#f4f1ea",
    gallery:[{label:"Sample design · AI mock-up (illustrative)",src:"assets/img/digital-designs/tshirt-mockup.jpg",original:"assets/img/digital-designs/tshirt-mockup.jpg"}],
    galleryNote:"Sample artwork is AI-illustrative; the final design is made to your brief. Delivered digitally via WhatsApp/email — physical printing and shipping are not included.",
    frames:[], video:""
  },
  {
    id:"digital-jersey-design", shopCategories:["digital-designs"], group:"Digital Designs", category:"Digital Designs",
    name:"Custom Polo / Jersey Design (Digital File)", price:18/3.67, wholesale:18/3.67, minWholesale:1,
    rating:null, reviews:0, badge:"Digital Only", stock:9999,
    colors:["Custom — your choice"], sizes:["Digital file (PNG/PDF/AI)"],
    desc:"Custom polo and team jersey designs — stripes, gradients, numbers, crest and sponsor placements. Print-ready digital artwork delivered via WhatsApp or email. Digital files only — physical printing, garments and shipping are NOT included. Confirm layout, delivery time and price on WhatsApp. Sample artwork shown is AI-illustrative.",
    image:"assets/img/digital-designs/jersey-mockup.jpg", imageBg:"#eef0f2",
    gallery:[{label:"Sample design · AI mock-up (illustrative)",src:"assets/img/digital-designs/jersey-mockup.jpg",original:"assets/img/digital-designs/jersey-mockup.jpg"}],
    galleryNote:"Sample artwork is AI-illustrative; the final design is made to your brief. Delivered digitally via WhatsApp/email — physical printing and shipping are not included.",
    frames:[], video:""
  },
  {
    id:"digital-trouser-print-design", shopCategories:["digital-designs"], group:"Digital Designs", category:"Digital Designs",
    name:"Trouser / All-Over Print Design (Digital File)", price:16/3.67, wholesale:16/3.67, minWholesale:1,
    rating:null, reviews:0, badge:"Digital Only", stock:9999,
    colors:["Custom — your choice"], sizes:["Digital file (PNG/PDF/AI)"],
    desc:"Custom all-over print designs for trousers, joggers and shorts — abstract, floral, geometric and themed patterns. Seamless tile-ready digital artwork delivered via WhatsApp or email. Digital files only — physical printing, garments and shipping are NOT included. Confirm layout, delivery time and price on WhatsApp. Sample artwork shown is AI-illustrative.",
    image:"assets/img/digital-designs/trouser-print-mockup.jpg", imageBg:"#f1ece6",
    gallery:[{label:"Sample design · AI mock-up (illustrative)",src:"assets/img/digital-designs/trouser-print-mockup.jpg",original:"assets/img/digital-designs/trouser-print-mockup.jpg"}],
    galleryNote:"Sample artwork is AI-illustrative; the final design is made to your brief. Delivered digitally via WhatsApp/email — physical printing and shipping are not included.",
    frames:[], video:""
  },
  {
    id:"digital-mug-design", shopCategories:["digital-designs"], group:"Digital Designs", category:"Digital Designs",
    name:"Mug Print Design (Digital File)", price:10/3.67, wholesale:10/3.67, minWholesale:1,
    rating:null, reviews:0, badge:"Digital Only", stock:9999,
    colors:["Custom — your choice"], sizes:["Digital file (PNG/PDF)"],
    desc:"Custom mug artwork — illustrations, quotes, photos and full-wrap sublimation-ready designs. Digital files delivered via WhatsApp or email. Digital files only — physical mug printing and shipping are NOT included. Confirm layout, delivery time and price on WhatsApp. Sample artwork shown is AI-illustrative.",
    image:"assets/img/digital-designs/mug-mockup.jpg", imageBg:"#f2f4f0",
    gallery:[{label:"Sample design · AI mock-up (illustrative)",src:"assets/img/digital-designs/mug-mockup.jpg",original:"assets/img/digital-designs/mug-mockup.jpg"}],
    galleryNote:"Sample artwork is AI-illustrative; the final design is made to your brief. Delivered digitally via WhatsApp/email — physical printing and shipping are not included.",
    frames:[], video:""
  },
  {
    id:"digital-cap-design", shopCategories:["digital-designs"], group:"Digital Designs", category:"Digital Designs",
    name:"Cap / Embroidery Design (Digital File)", price:12/3.67, wholesale:12/3.67, minWholesale:1,
    rating:null, reviews:0, badge:"Digital Only", stock:9999,
    colors:["Custom — your choice"], sizes:["Digital file (PNG/dst-ready artwork)"],
    desc:"Custom cap and embroidery artwork — logos, patches and emblems sized for caps and chest logos. Digital artwork delivered via WhatsApp or email (embroidery-digitized files on request). Digital files only — physical embroidery, caps and shipping are NOT included. Confirm layout, delivery time and price on WhatsApp. Sample artwork shown is AI-illustrative.",
    image:"assets/img/digital-designs/cap-mockup.jpg", imageBg:"#e9e9ee",
    gallery:[{label:"Sample design · AI mock-up (illustrative)",src:"assets/img/digital-designs/cap-mockup.jpg",original:"assets/img/digital-designs/cap-mockup.jpg"}],
    galleryNote:"Sample artwork is AI-illustrative; the final design is made to your brief. Delivered digitally via WhatsApp/email — physical embroidery and shipping are not included.",
    frames:[], video:""
  },
  {
    id:"digital-logo-design", shopCategories:["digital-designs"], group:"Digital Designs", category:"Digital Designs",
    name:"Logo Design (Digital File)", price:20/3.67, wholesale:20/3.67, minWholesale:1,
    rating:null, reviews:0, badge:"Digital Only", stock:9999,
    colors:["Custom — your choice"], sizes:["Digital file (PNG/PDF/AI/SVG)"],
    desc:"Custom logo design for your brand — icon, wordmark, colour palette and usage versions. Delivered as digital files (PNG/PDF/AI/SVG) via WhatsApp or email. Digital files only — no physical print, signage or shipping included. Confirm style, number of revisions, delivery time and price on WhatsApp. Sample presentation shown is AI-illustrative.",
    image:"assets/img/digital-designs/logo-mockup.jpg", imageBg:"#f5f2ec",
    gallery:[{label:"Sample presentation · AI mock-up (illustrative)",src:"assets/img/digital-designs/logo-mockup.jpg",original:"assets/img/digital-designs/logo-mockup.jpg"}],
    galleryNote:"Sample presentation is AI-illustrative; your logo is designed to your brief. Delivered digitally via WhatsApp/email — physical print and shipping are not included.",
    frames:[], video:""
  },
  {
    id:"digital-label-tag-design", shopCategories:["digital-designs"], group:"Digital Designs", category:"Digital Designs",
    name:"Clothing Label & Tag Design (Digital File)", price:10/3.67, wholesale:10/3.67, minWholesale:1,
    rating:null, reviews:0, badge:"Digital Only", stock:9999,
    colors:["Custom — your choice"], sizes:["Digital file (PNG/PDF/AI)"],
    desc:"Custom clothing hang-tag, woven-label and care-tag designs — layout, icon set, size and fabric notes. Print-ready digital artwork delivered via WhatsApp or email. Digital files only — physical printing, tags and shipping are NOT included. Confirm layout, delivery time and price on WhatsApp. Sample artwork shown is AI-illustrative.",
    image:"assets/img/digital-designs/label-mockup.jpg", imageBg:"#f3efe6",
    gallery:[{label:"Sample design · AI mock-up (illustrative)",src:"assets/img/digital-designs/label-mockup.jpg",original:"assets/img/digital-designs/label-mockup.jpg"}],
    galleryNote:"Sample artwork is AI-illustrative; the final design is made to your brief. Delivered digitally via WhatsApp/email — physical printing and shipping are not included.",
    frames:[], video:""
  },
  {
    id:"pk-hoodie-ski-brown", shopCategories:["pakistan-only"], group:"Apparel", category:"Hoodies",
    name:"\u2018SKI\u2019 Embroidered Fleece Hoodie — Brown", price:5.392086330935252, wholesale:null, minWholesale:0, pakistanOnly:true,
    oldPrice:11.510791366906474, rating:null, reviews:0, badge:"Pakistan Only",
    colors:["Brown"], sizes:["S","M","L","XL","XXL"],
    desc:"Men's fleece hoodie (basic & fashion styles) with embroidered front graphic and kangaroo pocket. Fresh condition — brand new. 280 GSM heavyweight fleece, regular fit. Sold in Pakistan and shipped only within Pakistan — delivery Rs 280 anywhere in Pakistan. Confirm size and availability on WhatsApp before ordering.",
    image:"assets/img/pakistan-only/straight/pakistan-hoodie-ski-brown-straight.jpg", cardImage:"assets/img/pakistan-only/model/pk-hoodie-ski-brown/front.jpg", mainImage:"assets/img/pakistan-only/model/pk-hoodie-ski-brown/front.jpg", frames:["assets/img/pakistan-only/model/pk-hoodie-ski-brown/front.jpg","assets/img/pakistan-only/model/pk-hoodie-ski-brown/side-left.jpg","assets/img/pakistan-only/model/pk-hoodie-ski-brown/back.jpg","assets/img/pakistan-only/model/pk-hoodie-ski-brown/side-right.jpg"], aiViews:[{label:"Front · AI model illustration",src:"assets/img/pakistan-only/model/pk-hoodie-ski-brown/front.jpg"},{label:"Side · AI model illustration",src:"assets/img/pakistan-only/model/pk-hoodie-ski-brown/side-left.jpg"},{label:"Back · AI model illustration",src:"assets/img/pakistan-only/model/pk-hoodie-ski-brown/back.jpg"}], originalImage:"assets/img/pakistan-only/pakistan-hoodie-ski-brown.jpg", photoNote:"Model and angle views are AI illustrations; colors and details may differ. See the product photo and original for accuracy.", imageBg:"#ececea",
video:""
  },
  {
    id:"pk-hoodie-lakelife-sage", shopCategories:["pakistan-only"], group:"Apparel", category:"Hoodies",
    name:"\u2018Lake Life Never Salty\u2019 Hoodie — Sage Green", price:5.392086330935252, wholesale:null, minWholesale:0, pakistanOnly:true,
    oldPrice:11.510791366906474, rating:null, reviews:0, badge:"Pakistan Only",
    colors:["Sage green"], sizes:["S","M","L","XL","XXL"],
    desc:"Men's fleece hoodie (basic & fashion styles) with embroidered front graphic and kangaroo pocket. Fresh condition — brand new. 280 GSM heavyweight fleece, regular fit. Sold in Pakistan and shipped only within Pakistan — delivery Rs 280 anywhere in Pakistan. Confirm size and availability on WhatsApp before ordering.",
    image:"assets/img/pakistan-only/straight/pakistan-hoodie-lakelife-sage-straight.jpg", cardImage:"assets/img/pakistan-only/model/pk-hoodie-lakelife-sage/front.jpg", mainImage:"assets/img/pakistan-only/model/pk-hoodie-lakelife-sage/front.jpg", frames:["assets/img/pakistan-only/model/pk-hoodie-lakelife-sage/front.jpg","assets/img/pakistan-only/model/pk-hoodie-lakelife-sage/side-left.jpg","assets/img/pakistan-only/model/pk-hoodie-lakelife-sage/back.jpg","assets/img/pakistan-only/model/pk-hoodie-lakelife-sage/side-right.jpg"], aiViews:[{label:"Front · AI model illustration",src:"assets/img/pakistan-only/model/pk-hoodie-lakelife-sage/front.jpg"},{label:"Side · AI model illustration",src:"assets/img/pakistan-only/model/pk-hoodie-lakelife-sage/side-left.jpg"},{label:"Back · AI model illustration",src:"assets/img/pakistan-only/model/pk-hoodie-lakelife-sage/back.jpg"}], originalImage:"assets/img/pakistan-only/pakistan-hoodie-lakelife-sage.jpg", photoNote:"Model and angle views are AI illustrations; colors and details may differ. See the product photo and original for accuracy.", imageBg:"#e8ebe6",
video:""
  },
  {
    id:"pk-hoodie-lakelife-olive", shopCategories:["pakistan-only"], group:"Apparel", category:"Hoodies",
    name:"\u2018Lake Life Never Salty\u2019 Hoodie — Olive Green", price:5.392086330935252, wholesale:null, minWholesale:0, pakistanOnly:true,
    oldPrice:11.510791366906474, rating:null, reviews:0, badge:"Pakistan Only",
    colors:["Olive green"], sizes:["S","M","L","XL","XXL"],
    desc:"Men's fleece hoodie (basic & fashion styles) with embroidered front graphic and kangaroo pocket. Fresh condition — brand new. 280 GSM heavyweight fleece, regular fit. Sold in Pakistan and shipped only within Pakistan — delivery Rs 280 anywhere in Pakistan. Confirm size and availability on WhatsApp before ordering.",
    image:"assets/img/pakistan-only/straight/pakistan-hoodie-lakelife-olive-straight.jpg", cardImage:"assets/img/pakistan-only/model/pk-hoodie-lakelife-olive/front.jpg", mainImage:"assets/img/pakistan-only/model/pk-hoodie-lakelife-olive/front.jpg", frames:["assets/img/pakistan-only/model/pk-hoodie-lakelife-olive/front.jpg","assets/img/pakistan-only/model/pk-hoodie-lakelife-olive/side-left.jpg","assets/img/pakistan-only/model/pk-hoodie-lakelife-olive/back.jpg","assets/img/pakistan-only/model/pk-hoodie-lakelife-olive/side-right.jpg"], aiViews:[{label:"Front · AI model illustration",src:"assets/img/pakistan-only/model/pk-hoodie-lakelife-olive/front.jpg"},{label:"Side · AI model illustration",src:"assets/img/pakistan-only/model/pk-hoodie-lakelife-olive/side-left.jpg"},{label:"Back · AI model illustration",src:"assets/img/pakistan-only/model/pk-hoodie-lakelife-olive/back.jpg"}], originalImage:"assets/img/pakistan-only/pakistan-hoodie-lakelife-olive.jpg", photoNote:"Model and angle views are AI illustrations; colors and details may differ. See the product photo and original for accuracy.", imageBg:"#e6e8e3",
video:""
  },
  {
    id:"pk-hoodie-northern-neck-pink", shopCategories:["pakistan-only"], group:"Apparel", category:"Hoodies",
    name:"\u2018Northern Neck\u2019 Embroidered Hoodie — Dusty Pink", price:5.392086330935252, wholesale:null, minWholesale:0, pakistanOnly:true,
    oldPrice:11.510791366906474, rating:null, reviews:0, badge:"Pakistan Only",
    colors:["Dusty pink"], sizes:["S","M","L","XL","XXL"],
    desc:"Men's fleece hoodie (basic & fashion styles) with embroidered front graphic and kangaroo pocket. Fresh condition — brand new. 280 GSM heavyweight fleece, regular fit. Sold in Pakistan and shipped only within Pakistan — delivery Rs 280 anywhere in Pakistan. Confirm size and availability on WhatsApp before ordering.",
    image:"assets/img/pakistan-only/straight/pakistan-hoodie-northern-neck-pink-straight.jpg", cardImage:"assets/img/pakistan-only/model/pk-hoodie-northern-neck-pink/front.jpg", mainImage:"assets/img/pakistan-only/model/pk-hoodie-northern-neck-pink/front.jpg", frames:["assets/img/pakistan-only/model/pk-hoodie-northern-neck-pink/front.jpg","assets/img/pakistan-only/model/pk-hoodie-northern-neck-pink/side-left.jpg","assets/img/pakistan-only/model/pk-hoodie-northern-neck-pink/back.jpg","assets/img/pakistan-only/model/pk-hoodie-northern-neck-pink/side-right.jpg"], aiViews:[{label:"Front · AI model illustration",src:"assets/img/pakistan-only/model/pk-hoodie-northern-neck-pink/front.jpg"},{label:"Side · AI model illustration",src:"assets/img/pakistan-only/model/pk-hoodie-northern-neck-pink/side-left.jpg"},{label:"Back · AI model illustration",src:"assets/img/pakistan-only/model/pk-hoodie-northern-neck-pink/back.jpg"}], originalImage:"assets/img/pakistan-only/pakistan-hoodie-northern-neck-pink.jpg", photoNote:"Model and angle views are AI illustrations; colors and details may differ. See the product photo and original for accuracy.", imageBg:"#ede7e6",
video:""
  },
  {
    id:"pk-hoodie-hilton-head-blue", shopCategories:["pakistan-only"], group:"Apparel", category:"Hoodies",
    name:"\u2018Hilton Head\u2019 Octopus Hoodie — Light Blue", price:5.392086330935252, wholesale:null, minWholesale:0, pakistanOnly:true,
    oldPrice:11.510791366906474, rating:null, reviews:0, badge:"Pakistan Only",
    colors:["Light blue"], sizes:["S","M","L","XL","XXL"],
    desc:"Men's fleece hoodie (basic & fashion styles) with printed octopus graphic and kangaroo pocket. Fresh condition — brand new. 280 GSM heavyweight fleece, regular fit. Sold in Pakistan and shipped only within Pakistan — delivery Rs 280 anywhere in Pakistan. Confirm size and availability on WhatsApp before ordering.",
    image:"assets/img/pakistan-only/straight/pakistan-hoodie-hilton-head-blue-straight.jpg", cardImage:"assets/img/pakistan-only/model/pk-hoodie-hilton-head-blue/front.jpg", mainImage:"assets/img/pakistan-only/model/pk-hoodie-hilton-head-blue/front.jpg", frames:["assets/img/pakistan-only/model/pk-hoodie-hilton-head-blue/front.jpg","assets/img/pakistan-only/model/pk-hoodie-hilton-head-blue/side-left.jpg","assets/img/pakistan-only/model/pk-hoodie-hilton-head-blue/back.jpg","assets/img/pakistan-only/model/pk-hoodie-hilton-head-blue/side-right.jpg"], aiViews:[{label:"Front · AI model illustration",src:"assets/img/pakistan-only/model/pk-hoodie-hilton-head-blue/front.jpg"},{label:"Side · AI model illustration",src:"assets/img/pakistan-only/model/pk-hoodie-hilton-head-blue/side-left.jpg"},{label:"Back · AI model illustration",src:"assets/img/pakistan-only/model/pk-hoodie-hilton-head-blue/back.jpg"}], originalImage:"assets/img/pakistan-only/pakistan-hoodie-hilton-head-blue.jpg", photoNote:"Model and angle views are AI illustrations; colors and details may differ. See the product photo and original for accuracy.", imageBg:"#e9edf1",
video:""
  },
  {
    id:"pk-hoodie-tahoe-love-beige", shopCategories:["pakistan-only"], group:"Apparel", category:"Hoodies",
    name:"\u2018Tahoe Love\u2019 Chenille Hoodie — Beige", price:5.392086330935252, wholesale:null, minWholesale:0, pakistanOnly:true,
    oldPrice:11.510791366906474, rating:null, reviews:0, badge:"Pakistan Only",
    colors:["Beige"], sizes:["S","M","L","XL","XXL"],
    desc:"Men's fleece hoodie (basic & fashion styles) with chenille front lettering and kangaroo pocket. Fresh condition — brand new. 280 GSM heavyweight fleece, regular fit. Sold in Pakistan and shipped only within Pakistan — delivery Rs 280 anywhere in Pakistan. Confirm size and availability on WhatsApp before ordering.",
    image:"assets/img/pakistan-only/straight/pakistan-hoodie-tahoe-love-beige-straight.jpg", cardImage:"assets/img/pakistan-only/model/pk-hoodie-tahoe-love-beige/front.jpg", mainImage:"assets/img/pakistan-only/model/pk-hoodie-tahoe-love-beige/front.jpg", frames:["assets/img/pakistan-only/model/pk-hoodie-tahoe-love-beige/front.jpg","assets/img/pakistan-only/model/pk-hoodie-tahoe-love-beige/side-left.jpg","assets/img/pakistan-only/model/pk-hoodie-tahoe-love-beige/back.jpg","assets/img/pakistan-only/model/pk-hoodie-tahoe-love-beige/side-right.jpg"], aiViews:[{label:"Front · AI model illustration",src:"assets/img/pakistan-only/model/pk-hoodie-tahoe-love-beige/front.jpg"},{label:"Side · AI model illustration",src:"assets/img/pakistan-only/model/pk-hoodie-tahoe-love-beige/side-left.jpg"},{label:"Back · AI model illustration",src:"assets/img/pakistan-only/model/pk-hoodie-tahoe-love-beige/back.jpg"}], originalImage:"assets/img/pakistan-only/pakistan-hoodie-tahoe-love-beige.jpg", photoNote:"Model and angle views are AI illustrations; colors and details may differ. See the product photo and original for accuracy.", imageBg:"#efede9",
video:""
  },
  {
    id:"pk-hoodie-atlanta-ivory", shopCategories:["pakistan-only"], group:"Apparel", category:"Hoodies",
    name:"“Atlanta 98 — United States” Fleece Hoodie — Ivory", price:5.392086330935252, wholesale:null, minWholesale:0, pakistanOnly:true,
    oldPrice:11.510791366906474, rating:null, reviews:0, badge:"Pakistan Only",
    colors:["Ivory"], sizes:["S","M","L","XL","XXL"],
    desc:"Men's oversized washed-fleece pullover hoodie. Front: navy script “Atlanta” over “GEORGIA” block letters. Back: “ATLANTA 98” varsity numerals over “United States” script. Sold in Pakistan and shipped only within Pakistan — delivery Rs 280 anywhere in Pakistan. Confirm colour, size and availability on WhatsApp before ordering. Model images are AI illustrations; see the real photos in the gallery.",
    image:"assets/img/atlanta-hoodie/front.jpeg", cardImage:"assets/img/atlanta-hoodie/female-ai.jpg", mainImage:"assets/img/atlanta-hoodie/female-ai.jpg", aiModel:"assets/img/atlanta-hoodie/male-ai.jpg", imageBg:"#efe9dd",
    aiViews:[{label:"Front · AI male model",src:"assets/img/atlanta-hoodie/male-ai.jpg"},{label:"Front · AI female model",src:"assets/img/atlanta-hoodie/female-ai.jpg"}], frames:[], video:"",
    gallery:[{src:"assets/img/atlanta-hoodie/front.jpeg",label:"Front · real photo",original:"assets/img/atlanta-hoodie/front.jpeg"},{src:"assets/img/atlanta-hoodie/back.jpeg",label:"Back · real photo",original:"assets/img/atlanta-hoodie/back.jpeg"}],
    originalImage:"assets/img/atlanta-hoodie/front.jpeg", photoNote:"Model views are AI illustrations; colors and details may differ. See the original photos for accuracy.",
    galleryNote:"Real photos of the actual stock — print exactly as shown. Confirm on WhatsApp.", galleryOriginalLabel:"View original photos ↗"
  },
  {
    id:"pk-hoodie-mauve-plain", shopCategories:["pakistan-only"], group:"Apparel", category:"Hoodies",
    name:"Plain Dusty Mauve Fleece Hoodie", price:5.392086330935252, wholesale:null, minWholesale:0, pakistanOnly:true,
    oldPrice:11.510791366906474, rating:null, reviews:0, badge:"Pakistan Only",
    colors:["Dusty Mauve"], sizes:["S","M","L","XL","XXL"],
    desc:"Men's oversized dusty-mauve pullover hoodie with zero prints — garment-washed look, dropped shoulders, kangaroo pocket, wide ribbed hem. Sold in Pakistan and shipped only within Pakistan — delivery Rs 280 anywhere in Pakistan. Confirm colour, size and availability on WhatsApp before ordering. Model images are AI illustrations; see the real photos in the gallery.",
    image:"assets/img/mauve-hoodie/front.jpeg", cardImage:"assets/img/mauve-hoodie/female-ai.jpg", mainImage:"assets/img/mauve-hoodie/female-ai.jpg", aiModel:"assets/img/mauve-hoodie/male-ai.jpg", imageBg:"#eadfe3",
    aiViews:[{label:"Front · AI male model",src:"assets/img/mauve-hoodie/male-ai.jpg"},{label:"Front · AI female model",src:"assets/img/mauve-hoodie/female-ai.jpg"}], frames:[], video:"",
    gallery:[{src:"assets/img/mauve-hoodie/front.jpeg",label:"Front · real photo",original:"assets/img/mauve-hoodie/front.jpeg"},{src:"assets/img/mauve-hoodie/back.jpeg",label:"Back · real photo",original:"assets/img/mauve-hoodie/back.jpeg"}],
    originalImage:"assets/img/mauve-hoodie/front.jpeg", photoNote:"Model views are AI illustrations; colors and details may differ. See the original photos for accuracy.",
    galleryNote:"Real photos of the actual stock. Confirm on WhatsApp.", galleryOriginalLabel:"View original photos ↗"
  },
  {
    id:"pk-hoodie-nothing-to-declare-black", shopCategories:["pakistan-only"], group:"Apparel", category:"Hoodies",
    name:"“Nothing To Declare” Fleece Hoodie — Black", price:5.392086330935252, wholesale:null, minWholesale:0, pakistanOnly:true,
    oldPrice:11.510791366906474, rating:null, reviews:0, badge:"Pakistan Only",
    colors:["Black"], sizes:["S","M","L","XL","XXL"],
    desc:"Men's oversized jet-black pullover hoodie with the signature white “NOTHING / TO DECLARE” chest print; plain back. Kangaroo pocket, wide ribbed hem. Sold in Pakistan and shipped only within Pakistan — delivery Rs 280 anywhere in Pakistan. Confirm size and availability on WhatsApp before ordering. Model images are AI illustrations; see the real photos in the gallery.",
    image:"assets/img/nothing-to-declare-hoodie/front.jpeg", cardImage:"assets/img/nothing-to-declare-hoodie/female-ai.jpg", mainImage:"assets/img/nothing-to-declare-hoodie/female-ai.jpg", aiModel:"assets/img/nothing-to-declare-hoodie/male-ai.jpg", imageBg:"#e8e8e8",
    aiViews:[{label:"Front · AI male model",src:"assets/img/nothing-to-declare-hoodie/male-ai.jpg"},{label:"Front · AI female model",src:"assets/img/nothing-to-declare-hoodie/female-ai.jpg"}], frames:[], video:"",
    gallery:[{src:"assets/img/nothing-to-declare-hoodie/front.jpeg",label:"Front · real photo",original:"assets/img/nothing-to-declare-hoodie/front.jpeg"},{src:"assets/img/nothing-to-declare-hoodie/back.jpeg",label:"Back · real photo",original:"assets/img/nothing-to-declare-hoodie/back.jpeg"}],
    originalImage:"assets/img/nothing-to-declare-hoodie/front.jpeg", photoNote:"Model views are AI illustrations; colors and details may differ. See the original photos for accuracy.",
    galleryNote:"Real photos of the actual stock — print exactly as shown. Confirm on WhatsApp.", galleryOriginalLabel:"View original photos ↗"
  },
  {
    id:"pk-hoodie-rhinestone-grey", shopCategories:["pakistan-only"], group:"Apparel", category:"Hoodies",
    name:"Rhinestone Scatter Fleece Hoodie — Heather Grey", price:5.392086330935252, wholesale:null, minWholesale:0, pakistanOnly:true,
    oldPrice:11.510791366906474, rating:null, reviews:0, badge:"Pakistan Only",
    colors:["Heather Grey"], sizes:["S","M","L","XL","XXL"],
    desc:"Men's heather-grey marled oversized pullover hoodie with a hand-finished scatter of silver rhinestones across the chest, mid-torso and kangaroo pocket. Front view: stones cover the wearer's right sleeve; back view: stones cover the wearer's left sleeve — an asymmetric one-face-per-sleeve layout, see the photos for exactly how it sits. The upper back also carries a scatter. Sold in Pakistan and shipped only within Pakistan — delivery Rs 280 anywhere in Pakistan. Confirm size and availability on WhatsApp before ordering. Model and angle views are AI illustrations — the scatter is approximate; real photos of the actual stock are in the gallery.",
    image:"assets/img/rhinestone-hoodie/front.jpeg", cardImage:"assets/img/rhinestone-hoodie/female-model-front-ai.jpg", mainImage:"assets/img/rhinestone-hoodie/female-model-front-ai.jpg", imageBg:"#eceae4",
    frames:["assets/img/rhinestone-hoodie/female-model-front-ai.jpg","assets/img/rhinestone-hoodie/female-model-side-left-ai.jpg","assets/img/rhinestone-hoodie/female-model-back-ai.jpg","assets/img/rhinestone-hoodie/female-model-side-right-ai.jpg"], aiViews:[{label:"Front · AI model illustration",src:"assets/img/rhinestone-hoodie/female-model-front-ai.jpg"},{label:"Side · AI model illustration",src:"assets/img/rhinestone-hoodie/female-model-side-left-ai.jpg"},{label:"Back · AI model illustration",src:"assets/img/rhinestone-hoodie/female-model-back-ai.jpg"},{label:"Side · AI model illustration",src:"assets/img/rhinestone-hoodie/female-model-side-right-ai.jpg"}], video:"",
    gallery:[{src:"assets/img/rhinestone-hoodie/front.jpeg",label:"Front · real photo",original:"assets/img/rhinestone-hoodie/front.jpeg"},{src:"assets/img/rhinestone-hoodie/back.jpeg",label:"Back · real photo",original:"assets/img/rhinestone-hoodie/back.jpeg"},{src:"assets/img/rhinestone-hoodie/detail.jpeg",label:"Rhinestone detail · real photo",original:"assets/img/rhinestone-hoodie/detail.jpeg"}],
    originalImage:"assets/img/rhinestone-hoodie/detail.jpeg", photoNote:"Model and angle views are AI illustrations; rhinestone placement per panel follows the supplied photos but may differ slightly. See the original photos for accuracy.",
    galleryNote:"Real photos of the actual stock — rhinestone layout exactly as shown. Confirm on WhatsApp.", galleryOriginalLabel:"View original photos ↗"
  },
  {
    id:"la-dolce-vita-sweatshirt-pink", shopCategories:["pakistan-only"], group:"Apparel", category:"Sweatshirts",
    name:"“LA DOLCE VITA” Pink Sweatshirt", price:5.392086330935252, wholesale:null, minWholesale:0, pakistanOnly:true,
    oldPrice:11.510791366906474, rating:null, reviews:0, badge:"Pakistan Only",
    colors:["Pink"], sizes:["S","M","L","XL","XXL"],
    desc:"Unisex soft-pink oversized crewneck sweatshirt. Front: cream print — “It is what it is” above a four-panel fruit and daisy illustration with “LA DOLCE VITA” brush script. Back: clean, with a small champagne-gold embroidered four-line text on the upper back. Sold in Pakistan and shipped only within Pakistan — delivery Rs 280 anywhere in Pakistan. Confirm size and availability on WhatsApp before ordering. Model and angle views are AI illustrations — print layout matches, but micro-text may differ. Real photos of the actual stock are in the gallery.",
    image:"assets/img/la-dolce-vita-sweatshirt/front.jpeg", cardImage:"assets/img/la-dolce-vita-sweatshirt/female-model-front-ai.jpg", mainImage:"assets/img/la-dolce-vita-sweatshirt/female-model-front-ai.jpg", imageBg:"#f7e3e7",
    frames:["assets/img/la-dolce-vita-sweatshirt/female-model-front-ai.jpg","assets/img/la-dolce-vita-sweatshirt/female-model-side-left-ai.jpg","assets/img/la-dolce-vita-sweatshirt/female-model-back-ai.jpg","assets/img/la-dolce-vita-sweatshirt/female-model-side-right-ai.jpg"], aiViews:[{label:"Front · AI model illustration",src:"assets/img/la-dolce-vita-sweatshirt/female-model-front-ai.jpg"},{label:"Side · AI model illustration",src:"assets/img/la-dolce-vita-sweatshirt/female-model-side-left-ai.jpg"},{label:"Back · AI model illustration",src:"assets/img/la-dolce-vita-sweatshirt/female-model-back-ai.jpg"},{label:"Side · AI model illustration",src:"assets/img/la-dolce-vita-sweatshirt/female-model-side-right-ai.jpg"}], video:"",
    gallery:[{src:"assets/img/la-dolce-vita-sweatshirt/front.jpeg",label:"Front · real photo",original:"assets/img/la-dolce-vita-sweatshirt/front.jpeg"},{src:"assets/img/la-dolce-vita-sweatshirt/back.jpeg",label:"Back · real photo",original:"assets/img/la-dolce-vita-sweatshirt/back.jpeg"},{src:"assets/img/la-dolce-vita-sweatshirt/back-detail.jpeg",label:"Back embroidery · real photo",original:"assets/img/la-dolce-vita-sweatshirt/back-detail.jpeg"}],
    originalImage:"assets/img/la-dolce-vita-sweatshirt/front.jpeg", photoNote:"Model and angle views are AI illustrations; print and micro-text may differ slightly. See the original photos for accuracy.",
    galleryNote:"Real photos of the actual stock — front print exactly as shown. Confirm on WhatsApp.", galleryOriginalLabel:"View original photos ↗"
  }
];
