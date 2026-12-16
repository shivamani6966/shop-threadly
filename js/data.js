// All content lives here. Prices are demo values.
// photo key, name, type, for, price, rating
const PRODUCTS = [
  ["shirt_0","White Oxford Shirt","Shirts","Men",1499,4.7],["shirt_1","Printed Summer Shirt","Shirts","Men",1199,4.4],["shirt_2","Sky Blue Formal Shirt","Shirts","Men",1599,4.6],["shirt_3","Check Shirt Pack","Shirts","Men",2299,4.3],
  ["tee_0","Sunshine Co-ord Set","T-Shirts","Women",1899,4.5],["tee_1","Plain White Tee","T-Shirts","Unisex",599,4.8],["tee_2","Street White Tee","T-Shirts","Women",799,4.4],["tee_3","Black Print Tee","T-Shirts","Unisex",699,4.6],
  ["dress_0","Blush Day Dress","Dresses","Women",2199,4.5],["dress_1","Ivory Flare Dress","Dresses","Women",2499,4.8],["dress_2","Garden Print Dress","Dresses","Women",2699,4.7],["dress_3","Monochrome Layer Top","Dresses","Women",1399,4.2],
  ["jacket_0","Black Biker Jacket","Jackets","Men",3999,4.9],["jacket_1","Two Tone Jacket","Jackets","Men",2999,4.5],["jacket_2","Tan Suede Jacket","Jackets","Men",3499,4.6],["jacket_3","Maroon Leather Jacket","Jackets","Men",3799,4.7],
  ["jeans_0","Classic Blue Denim","Jeans","Unisex",1599,4.4],["jeans_1","High Waist Jeans","Jeans","Women",1899,4.6],["jeans_2","Light Wash Jeans","Jeans","Unisex",1799,4.5],["jeans_3","Indigo Raw Denim","Jeans","Men",2099,4.3],
  ["shoes_0","Orange Canvas Sneakers","Shoes","Unisex",1299,4.3],["shoes_1","Navy Derby Shoes","Shoes","Men",2799,4.6],["shoes_2","Tan Oxford Shoes","Shoes","Men",3199,4.8],["shoes_3","Brown Brogues","Shoes","Men",2999,4.7],
  ["bags_0","Grey Satchel","Bags","Unisex",1999,4.5],["bags_2","Black Barrel Bag","Bags","Women",2299,4.6],["bags_3","Teal Handbag","Bags","Women",2499,4.7],
].map(([id,name,type,who,price,rating]) => ({ id,name,type,who,price,rating }));

const ABOUT = {
  Shirts: ["Breathable cotton blend", "Regular fit", "Machine wash cold"],
  "T-Shirts": ["Soft combed cotton", "Relaxed fit", "Wash inside out"],
  Dresses: ["Light, flowing fabric", "True to size", "Gentle wash"],
  Jackets: ["Warm lined layer", "Room for a tee below", "Wipe or dry clean"],
  Jeans: ["Sturdy denim with a little stretch", "Mid to high rise", "Wash in cold water"],
  Shoes: ["Cushioned insole", "Grippy sole", "Keep dry and brush clean"],
  Bags: ["Roomy main compartment", "Adjustable or carry handle", "Wipe with a soft cloth"],
};

const COLLECTIONS = [
  { id:"office", name:"Office Ready", img:"shirt_2", text:"Sharp pieces for work days.", items:["shirt_0","shirt_2","shoes_2","bags_0","jeans_3"] },
  { id:"weekend", name:"Weekend Easy", img:"tee_0", text:"Comfort first, style close behind.", items:["tee_1","tee_3","jeans_2","shoes_0","tee_0"] },
  { id:"evening", name:"Evening Out", img:"store_2", text:"For dinners and celebrations.", items:["dress_1","dress_2","jacket_0","bags_3","shoes_3"] },
  { id:"layers", name:"Cool Layers", img:"jacket_2", text:"Jackets for breezy nights.", items:["jacket_0","jacket_1","jacket_2","jacket_3"] },
];

const OFFERS = [
  { code:"WELCOME10", off:10, min:0, text:"On your first demo order." },
  { code:"STYLE15", off:15, min:3000, text:"On bags of ₹3,000 and more." },
  { code:"BIG20", off:20, min:6000, text:"On bags of ₹6,000 and more." },
];

const POSTS = [
  { id:"capsule", title:"Build a small wardrobe", img:"store_0", text:["Start with a white tee, good jeans and one jacket.","Pick colours that mix with each other.","Buy less, wear more."] },
  { id:"care", title:"Make clothes last longer", img:"store_3", text:["Wash in cold water and dry in shade.","Turn prints and denim inside out.","Fold knits instead of hanging them."] },
  { id:"fit", title:"Find the right fit", img:"store_1", text:["Measure chest and waist with a soft tape.","Compare with the size guide.","When between sizes, pick the larger one."] },
];

const REVIEWS = [
  ["Meghana","Ivory Flare Dress",5,"Falls beautifully and feels light."],
  ["Rohit","Black Biker Jacket",5,"Solid zips and a clean fit."],
  ["Farheen","Teal Handbag",4,"Lovely colour, fits my daily things."],
  ["Karthik","Plain White Tee",5,"Soft, and it kept its shape."],
];

const FAQS = [
  ["Can I really buy these?","No. This is a demo store; nothing is charged or sent."],
  ["How do offer codes work?","Type the code in your bag. Some need a minimum amount."],
  ["Which size should I choose?","Open the size guide and match your measurements."],
  ["Where is my bag saved?","Only in this browser."],
];
