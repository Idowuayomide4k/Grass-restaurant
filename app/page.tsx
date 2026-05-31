"use client";

import { useState, useEffect, useRef } from "react";

// ── TYPES ──────────────────────────────────────────────────────────────────
interface DishItem { id: number; name: string; desc: string; price: string; img: string; tag: string; }
interface MenuItem { name: string; desc: string; price: string; img: string; }
interface MenuData { [key: string]: MenuItem[]; }
interface ReviewItem { name: string; role: string; rating: number; text: string; date: string; initials: string; c: string; }
interface GalleryItem { img: string; alt: string; rows?: number; }
interface FormState { name: string; phone: string; date: string; time: string; guests: string; seating: string; requests: string; }
interface SectionHeaderProps { eyebrow: string; title: string; subtitle?: string; }
type SectionKey = "home" | "about" | "menu" | "fullmenu" | "reviews" | "gallery" | "reservation" | "contact";

// ── CSS ────────────────────────────────────────────────────────────────────
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Montserrat:wght@300;400;500;600;700&display=swap');
  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
  :root{
    --gold:#C9A84C;--gold-l:#E8C97A;--gold-d:#8B6914;
    --bg:#07070A;--bg2:#0E0B06;--bg3:#161008;
    --warm:#F5EDD8;--muted:#9A8E7A;--muted2:#6A5E4A;
    --border-g:rgba(201,168,76,0.18);--border-g2:rgba(201,168,76,0.35);
  }
  html{scroll-behavior:smooth;}
  body{background:#07070A;}
  .serif{font-family:'Cormorant Garamond',Georgia,serif;}
  .sans{font-family:'Montserrat',system-ui,sans-serif;}
  @keyframes fadeUp{from{opacity:0;transform:translateY(32px);}to{opacity:1;transform:translateY(0);}}
  @keyframes fadeIn{from{opacity:0;}to{opacity:1;}}
  @keyframes shimmer{0%,100%{background-position:0% 50%;}50%{background-position:100% 50%;}}
  @keyframes float{0%,100%{transform:translateY(0);}50%{transform:translateY(-10px);}}
  @keyframes pulseGold{0%,100%{box-shadow:0 0 0 0 rgba(201,168,76,0.5);}60%{box-shadow:0 0 0 12px rgba(201,168,76,0);}}
  @keyframes scaleIn{from{opacity:0;transform:scale(0.92);}to{opacity:1;transform:scale(1);}}
  @keyframes slideDown{from{opacity:0;transform:translateY(-12px);}to{opacity:1;transform:translateY(0);}}
  .fade-up{animation:fadeUp 0.85s cubic-bezier(0.22,1,0.36,1) both;}
  .fade-up-2{animation:fadeUp 0.85s 0.15s cubic-bezier(0.22,1,0.36,1) both;}
  .fade-up-3{animation:fadeUp 0.85s 0.3s cubic-bezier(0.22,1,0.36,1) both;}
  .fade-up-4{animation:fadeUp 0.85s 0.45s cubic-bezier(0.22,1,0.36,1) both;}
  .float-anim{animation:float 5s ease-in-out infinite;}
  .scale-in{animation:scaleIn 0.4s cubic-bezier(0.22,1,0.36,1) both;}
  .pulse-gold{animation:pulseGold 2.5s infinite;}
  .slide-down{animation:slideDown 0.3s ease both;}
  .gold-text{
    background:linear-gradient(135deg,#C9A84C 0%,#E8C97A 40%,#C9A84C 70%,#A07820 100%);
    background-size:200% auto;-webkit-background-clip:text;-webkit-text-fill-color:transparent;
    background-clip:text;animation:shimmer 5s ease infinite;
  }
  .glass{background:rgba(14,11,6,0.78);backdrop-filter:blur(28px);-webkit-backdrop-filter:blur(28px);border:1px solid var(--border-g);}
  .nav{position:fixed;top:0;left:0;right:0;z-index:200;transition:all 0.45s;}
  .nav.scrolled{background:rgba(7,7,10,0.96);backdrop-filter:blur(20px);border-bottom:1px solid rgba(201,168,76,0.1);}
  .nav-inner{display:flex;align-items:center;justify-content:space-between;padding:22px 5%;max-width:1400px;margin:0 auto;}
  .nav-links{display:flex;align-items:center;gap:36px;}
  .nav-link{font-family:'Montserrat',sans-serif;font-size:10px;letter-spacing:3px;text-transform:uppercase;color:rgba(245,237,216,0.6);background:none;border:none;cursor:pointer;padding:4px 0;position:relative;transition:color 0.3s;text-decoration:none;}
  .nav-link::after{content:'';position:absolute;bottom:0;left:0;width:0;height:1px;background:#C9A84C;transition:width 0.35s;}
  .nav-link:hover,.nav-link.active{color:#C9A84C;}
  .nav-link:hover::after,.nav-link.active::after{width:100%;}
  .hamburger{display:none;flex-direction:column;gap:5px;background:none;border:none;cursor:pointer;padding:4px;}
  .hamburger span{display:block;width:22px;height:1px;background:#C9A84C;transition:all 0.3s;}
  @media(max-width:900px){.nav-links{display:none;}.hamburger{display:flex;}}
  .mobile-nav{position:fixed;top:0;left:0;right:0;bottom:0;z-index:190;background:rgba(7,7,10,0.98);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:32px;}
  .btn-gold{background:linear-gradient(135deg,#C9A84C,#8B6914);color:#07070A;font-family:'Montserrat',sans-serif;font-weight:700;font-size:10px;letter-spacing:3px;text-transform:uppercase;padding:16px 40px;border:none;cursor:pointer;transition:all 0.35s;display:inline-block;text-decoration:none;white-space:nowrap;}
  .btn-gold:hover{transform:translateY(-3px);box-shadow:0 14px 40px rgba(201,168,76,0.35);}
  .btn-outline{background:transparent;color:#C9A84C;font-family:'Montserrat',sans-serif;font-weight:500;font-size:10px;letter-spacing:3px;text-transform:uppercase;padding:15px 40px;border:1px solid #C9A84C;cursor:pointer;transition:all 0.35s;display:inline-block;text-decoration:none;white-space:nowrap;}
  .btn-outline:hover{background:rgba(201,168,76,0.08);transform:translateY(-3px);}
  .btn-sm{padding:11px 24px;font-size:9px;letter-spacing:2px;}
  .dish-card{background:rgba(14,11,6,0.7);border:1px solid var(--border-g);transition:all 0.45s;overflow:hidden;cursor:default;}
  .dish-card:hover{border-color:var(--border-g2);transform:translateY(-8px);box-shadow:0 24px 60px rgba(0,0,0,0.55);}
  .dish-img-wrap{overflow:hidden;position:relative;}
  .dish-img-wrap img{width:100%;height:220px;object-fit:cover;transition:transform 0.65s;display:block;}
  .dish-card:hover .dish-img-wrap img{transform:scale(1.1);}
  .dish-tag{position:absolute;top:14px;left:14px;background:rgba(201,168,76,0.9);color:#07070A;font-family:'Montserrat',sans-serif;font-size:8.5px;font-weight:700;letter-spacing:2px;text-transform:uppercase;padding:5px 12px;}
  .fav-btn{position:absolute;top:12px;right:12px;background:rgba(7,7,10,0.7);border:1px solid rgba(201,168,76,0.3);width:34px;height:34px;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:all 0.3s;color:#C9A84C;font-size:16px;backdrop-filter:blur(8px);}
  .fav-btn:hover,.fav-btn.active{background:rgba(201,168,76,0.2);border-color:#C9A84C;}
  .fav-btn.active{color:#ff6b6b;}
  .tab-bar{display:flex;flex-wrap:wrap;gap:4px;justify-content:center;margin-bottom:48px;}
  .tab-btn{font-family:'Montserrat',sans-serif;font-size:9.5px;letter-spacing:2px;text-transform:uppercase;padding:10px 20px;border:1px solid transparent;background:transparent;color:rgba(245,237,216,0.4);cursor:pointer;transition:all 0.3s;}
  .tab-btn.active,.tab-btn:hover{color:#C9A84C;border-color:rgba(201,168,76,0.3);background:rgba(201,168,76,0.06);}
  .gal-item{overflow:hidden;position:relative;cursor:pointer;}
  .gal-item img{width:100%;height:100%;object-fit:cover;transition:transform 0.65s;display:block;}
  .gal-item:hover img{transform:scale(1.12);}
  .gal-overlay{position:absolute;inset:0;background:rgba(7,7,10,0.55);opacity:0;transition:opacity 0.4s;display:flex;align-items:center;justify-content:center;}
  .gal-item:hover .gal-overlay{opacity:1;}
  .form-input{background:rgba(255,255,255,0.04);border:1px solid rgba(201,168,76,0.2);color:#F5EDD8;font-family:'Montserrat',sans-serif;font-size:13px;padding:15px 18px;width:100%;outline:none;transition:all 0.3s;appearance:none;}
  .form-input:focus{border-color:rgba(201,168,76,0.55);background:rgba(255,255,255,0.07);}
  .form-input::placeholder{color:rgba(245,237,216,0.22);}
  .form-input option{background:#161008;color:#F5EDD8;}
  .review-card{background:rgba(14,11,6,0.65);border:1px solid var(--border-g);padding:30px;transition:all 0.4s;}
  .review-card:hover{border-color:var(--border-g2);transform:translateY(-4px);}
  ::-webkit-scrollbar{width:3px;}
  ::-webkit-scrollbar-track{background:#07070A;}
  ::-webkit-scrollbar-thumb{background:#C9A84C;}
  .gras-divider{display:flex;align-items:center;gap:18px;justify-content:center;margin-bottom:20px;}
  .div-diamond{width:7px;height:7px;background:#C9A84C;transform:rotate(45deg);flex-shrink:0;}
  .eyebrow{font-family:'Montserrat',sans-serif;font-size:9.5px;letter-spacing:4.5px;text-transform:uppercase;color:#C9A84C;display:block;margin-bottom:14px;}
  .star{color:#C9A84C;}
  .float-btn{position:fixed;bottom:36px;right:36px;z-index:150;}
  .info-bar{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:0;}
  .info-item{display:flex;align-items:center;gap:8px;padding:18px 32px;border-right:1px solid rgba(201,168,76,0.15);}
  .info-item:last-child{border-right:none;}
  @media(max-width:768px){.info-item{padding:14px 18px;flex:0 0 50%;border-right:none;border-bottom:1px solid rgba(201,168,76,0.1);}.float-btn{bottom:20px;right:20px;}}
`;

// ── DATA ───────────────────────────────────────────────────────────────────
const POPULAR: DishItem[] = [
  {id:1,name:"Ribeye Steak & Potato Cubes",desc:"28-day aged prime ribeye with herb-buttered potato cubes and bone marrow jus",price:"₦65,000",img:"https://images.unsplash.com/photo-1558030006-450675393462?w=600&q=80",tag:"Chef's Choice"},
  {id:2,name:"Tomahawk Steak",desc:"40oz dry-aged tomahawk flame-grilled with chimichurri and roasted garlic",price:"₦120,000",img:"https://images.unsplash.com/photo-1547592180-85f173990554?w=600&q=80",tag:"Signature"},
  {id:3,name:"Salmon Fillet & Mashed Potatoes",desc:"Pan-seared Norwegian salmon over truffle cream mash with beurre blanc",price:"₦45,000",img:"https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&q=80",tag:"Popular"},
  {id:4,name:"Lamb Shank",desc:"Slow-braised Moroccan-spiced lamb with saffron couscous and harissa butter",price:"₦55,000",img:"https://images.unsplash.com/photo-1507048331197-7d4ac70811cf?w=600&q=80",tag:"Classic"},
  {id:5,name:"Spring Rolls & Peppered Sauce",desc:"Golden-fried crispy rolls with our signature house peppered dipping sauce",price:"₦8,500",img:"https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=600&q=80",tag:"Starter"},
  {id:6,name:"Mango Daiquiri",desc:"Fresh Alphonso mango with premium white rum and freshly squeezed lime",price:"₦8,000",img:"https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600&q=80",tag:"Cocktail"},
  {id:7,name:"Orange Mojito",desc:"Fresh orange zest with garden mint, aged rum and sparkling soda water",price:"₦7,500",img:"https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=600&q=80",tag:"Cocktail"},
  {id:8,name:"Vanilla Milkshake",desc:"Madagascar vanilla bean blended with premium double cream and whole milk",price:"₦5,500",img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80",tag:"Mocktail"},
];

const MENU: MenuData = {
  Starters:[
    {name:"Spring Rolls & Peppered Sauce",desc:"Crispy golden rolls with fiery peppered dipping sauce",price:"₦8,500",img:"https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=400&q=80"},
    {name:"Beef Carpaccio",desc:"Thinly sliced wagyu with truffle oil and aged parmesan shavings",price:"₦14,500",img:"https://images.unsplash.com/photo-1615361200141-f45040f367be?w=400&q=80"},
    {name:"Grilled Tiger Prawns",desc:"Tiger prawns with garlic herb butter, lemon and micro herbs",price:"₦22,000",img:"https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=400&q=80"},
    {name:"Burrata & Heirloom Tomato",desc:"Fresh burrata with heirloom tomatoes and aged balsamic reduction",price:"₦16,000",img:"https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=400&q=80"},
  ],
  "Main Course":[
    {name:"Ribeye Steak & Potato Cubes",desc:"28-day aged prime ribeye with herb potato cubes and bone marrow butter",price:"₦65,000",img:"https://images.unsplash.com/photo-1558030006-450675393462?w=400&q=80"},
    {name:"Tomahawk Steak",desc:"40oz dry-aged tomahawk with chimichurri and roasted bone marrow",price:"₦120,000",img:"https://images.unsplash.com/photo-1547592180-85f173990554?w=400&q=80"},
    {name:"Salmon Fillet & Mashed Potatoes",desc:"Pan-seared Norwegian salmon with truffle mashed potatoes",price:"₦45,000",img:"https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&q=80"},
    {name:"Lamb Shank",desc:"Slow-braised Moroccan-spiced lamb shank with saffron couscous",price:"₦55,000",img:"https://images.unsplash.com/photo-1507048331197-7d4ac70811cf?w=400&q=80"},
  ],
  Desserts:[
    {name:"Dark Chocolate Fondant",desc:"Warm lava cake with Madagascar vanilla bean ice cream and gold leaf",price:"₦12,000",img:"https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400&q=80"},
    {name:"Crème Brûlée",desc:"Classic vanilla custard with a perfectly caramelized sugar crust",price:"₦9,500",img:"https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=400&q=80"},
    {name:"New York Cheesecake",desc:"Velvety cheesecake with mixed berry compote and whipped cream",price:"₦11,000",img:"https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&q=80"},
  ],
  Cocktails:[
    {name:"Mango Daiquiri",desc:"Fresh Alphonso mango, white rum, and fresh lime juice",price:"₦8,000",img:"https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&q=80"},
    {name:"Orange Mojito",desc:"Fresh orange, garden mint, aged rum and sparkling soda",price:"₦7,500",img:"https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=400&q=80"},
    {name:"GRAS Signature",desc:"House elderflower cordial, champagne, and 24k gold dust",price:"₦15,000",img:"https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400&q=80"},
  ],
  Mocktails:[
    {name:"Vanilla Milkshake",desc:"Madagascar vanilla bean blended with premium double cream",price:"₦5,500",img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80"},
    {name:"Tropical Sunrise",desc:"Mango, pineapple and passion fruit with fresh ginger",price:"₦5,000",img:"https://images.unsplash.com/photo-1497534446932-c925b458314e?w=400&q=80"},
    {name:"Berry Lemonade",desc:"Fresh strawberries and blueberries with house lemonade",price:"₦4,500",img:"https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=400&q=80"},
  ],
  Wines:[
    {name:"Château Margaux 2018",desc:"Premier Grand Cru Classé — elegant and complex Bordeaux",price:"₦380,000",img:"https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400&q=80"},
    {name:"Dom Pérignon 2012",desc:"Vintage champagne with white flower and citrus notes",price:"₦450,000",img:"https://images.unsplash.com/photo-1547595628-c61a29f496f0?w=400&q=80"},
    {name:"Opus One 2019",desc:"Napa Valley finest — rich, structured and supremely age-worthy",price:"₦320,000",img:"https://images.unsplash.com/photo-1474722883778-792e7fb1f5a9?w=400&q=80"},
  ],
};

const REVIEWS: ReviewItem[] = [
  {name:"Adaeze Okonkwo",role:"Food Critic",rating:5,text:"GRAS has redefined luxury dining in Lagos entirely. The ambience is breathtaking — warm candlelight, live violin, impeccable service. An evening I will never forget.",date:"March 2024",initials:"AO",c:"#2A1408"},
  {name:"Emeka Chukwuemeka",role:"Business Executive",rating:5,text:"The Tomahawk Steak was cooked to absolute perfection. I have dined at Nobu London and Zuma Dubai — GRAS holds its own magnificently. Truly world-class.",date:"February 2024",initials:"EC",c:"#0C1A28"},
  {name:"Tunde & Funmi Adeyemi",role:"Anniversary Couple",rating:5,text:"We celebrated our 10th anniversary at GRAS and it exceeded every expectation. Staff impossibly attentive, food divine. Our forever celebration restaurant.",date:"January 2024",initials:"TF",c:"#18100A"},
  {name:"Ngozi Eze",role:"Lifestyle Blogger",rating:4,text:"The interior alone deserves a magazine cover. Every detail thoughtfully curated — the golden accents, custom crockery, hushed elegance. A true sensory experience.",date:"April 2024",initials:"NE",c:"#0A1A10"},
  {name:"Babatunde Fashola",role:"Corporate Client",rating:5,text:"Perfect for high-level business entertainment. Private booths, refined elegance, and a sommelier who truly understands fine wine. Lagos's finest, without question.",date:"March 2024",initials:"BF",c:"#1A1008"},
  {name:"Chisom Obiora",role:"Returning Guest",rating:5,text:"My fourth visit and it keeps getting better. The Salmon Fillet is extraordinary every time. The Mango Daiquiri? Absolutely divine. My happy place in Lagos.",date:"May 2024",initials:"CO",c:"#281018"},
];

const GALLERY: GalleryItem[] = [
  {img:"https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",alt:"Elegant Dining Room",rows:2},
  {img:"https://images.unsplash.com/photo-1558030006-450675393462?w=600&q=80",alt:"Signature Steak"},
  {img:"https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=600&q=80",alt:"Craft Cocktails"},
  {img:"https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600&q=80",alt:"Wine Selection"},
  {img:"https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&q=80",alt:"Salmon Dish"},
  {img:"https://images.unsplash.com/photo-1579697096985-41fe1430e5df?w=800&q=80",alt:"Dining Ambience",rows:2},
  {img:"https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=600&q=80",alt:"Mojito Bar"},
  {img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80",alt:"Dessert Experience"},
];

// ── HELPER COMPONENTS ──────────────────────────────────────────────────────
const Stars = ({n=5}:{n?:number}) => (
  <span>{Array.from({length:n}).map((_,i)=><span key={i} className="star">★</span>)}</span>
);

const Divider = () => (
  <div className="gras-divider">
    <div style={{width:"60px",height:"1px",background:"linear-gradient(to right,transparent,#C9A84C)"}}/>
    <div className="div-diamond"/>
    <div style={{width:"60px",height:"1px",background:"linear-gradient(to left,transparent,#C9A84C)"}}/>
  </div>
);

const SectionHeader = ({eyebrow,title,subtitle}:SectionHeaderProps) => (
  <div style={{textAlign:"center",marginBottom:"56px"}}>
    <span className="eyebrow">{eyebrow}</span>
    <Divider/>
    <h2 className="serif gold-text" style={{fontSize:"clamp(2.2rem,5vw,3.8rem)",fontWeight:300,lineHeight:1.1,marginBottom:subtitle?"18px":"0"}}>
      {title}
    </h2>
    {subtitle && (
      <p className="sans" style={{color:"#9A8E7A",fontSize:"14px",letterSpacing:"0.5px",lineHeight:1.8,maxWidth:"560px",margin:"0 auto"}}>
        {subtitle}
      </p>
    )}
  </div>
);

// ── MAIN COMPONENT ─────────────────────────────────────────────────────────
export default function App() {
  const [scrolled,setScrolled]     = useState(false);
  const [mobileOpen,setMobileOpen] = useState(false);
  const [menuTab,setMenuTab]       = useState("Starters");
  const [form,setForm]             = useState<FormState>({name:"",phone:"",date:"",time:"",guests:"2",seating:"Indoor",requests:""});
  const [submitted,setSubmitted]   = useState(false);
  const [lightbox,setLightbox]     = useState<GalleryItem|null>(null);
  const [favorites,setFavorites]   = useState<Set<number>>(new Set());
  const [activeSection,setActiveSection] = useState<SectionKey>("home");

  const homeRef        = useRef<HTMLElement>(null);
  const aboutRef       = useRef<HTMLElement>(null);
  const menuRef        = useRef<HTMLElement>(null);
  const fullMenuRef    = useRef<HTMLElement>(null);
  const reviewsRef     = useRef<HTMLElement>(null);
  const galleryRef     = useRef<HTMLElement>(null);
  const reservationRef = useRef<HTMLElement>(null);
  const contactRef     = useRef<HTMLElement>(null);

  const sectionRefs: Record<SectionKey, React.RefObject<HTMLElement | null>> = {
    home:homeRef, about:aboutRef, menu:menuRef, fullmenu:fullMenuRef,
    reviews:reviewsRef, gallery:galleryRef, reservation:reservationRef, contact:contactRef,
  };

  useEffect(()=>{
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      const entries = Object.entries(sectionRefs) as [SectionKey, React.RefObject<HTMLElement | null>][];
      for(let i = entries.length - 1; i >= 0; i--){
        const [key, ref] = entries[i];
        if(ref.current && ref.current.getBoundingClientRect().top <= 120){
          setActiveSection(key);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, {passive:true});
    return () => window.removeEventListener("scroll", onScroll);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[]);

  const scrollTo = (key: SectionKey) => {
    sectionRefs[key]?.current?.scrollIntoView({behavior:"smooth"});
    setMobileOpen(false);
  };

  const toggleFav = (id: number) => {
    setFavorites(prev => { const s = new Set(prev); s.has(id) ? s.delete(id) : s.add(id); return s; });
  };

  const handleSubmit = () => {
    if(form.name && form.phone && form.date && form.time) setSubmitted(true);
  };

  const navItems: {key:SectionKey; label:string}[] = [
    {key:"about",label:"About"},{key:"menu",label:"Menu"},
    {key:"reviews",label:"Reviews"},{key:"gallery",label:"Gallery"},
    {key:"reservation",label:"Reserve"},{key:"contact",label:"Contact"},
  ];

  return (
    <div style={{background:"#07070A",color:"#F5EDD8",minHeight:"100vh",overflowX:"hidden" as const}}>
      <style>{CSS}</style>

      {/* NAV */}
      <nav className={`nav${scrolled?" scrolled":""}`}>
        <div className="nav-inner">
          <button onClick={()=>scrollTo("home")} style={{background:"none",border:"none",cursor:"pointer",textAlign:"left"}}>
            <div className="serif gold-text" style={{fontSize:"1.7rem",fontWeight:600,letterSpacing:"3px",lineHeight:1}}>GRAS</div>
            <div className="sans" style={{fontSize:"8px",letterSpacing:"5px",color:"#9A8E7A",textTransform:"uppercase",marginTop:"2px"}}>Lagos</div>
          </button>
          <div className="nav-links">
            {navItems.map(n=>(
              <button key={n.key} className={`nav-link${activeSection===n.key?" active":""}`} onClick={()=>scrollTo(n.key)}>{n.label}</button>
            ))}
          </div>
          <button className="hamburger" onClick={()=>setMobileOpen(o=>!o)} aria-label="Menu">
            <span style={{transform:mobileOpen?"rotate(45deg) translate(4px,4px)":"none"}}/>
            <span style={{opacity:mobileOpen?0:1}}/>
            <span style={{transform:mobileOpen?"rotate(-45deg) translate(4px,-4px)":"none"}}/>
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      {mobileOpen && (
        <div className="mobile-nav slide-down">
          <div className="serif gold-text" style={{fontSize:"2.5rem",fontWeight:600,letterSpacing:"4px",marginBottom:"8px"}}>GRAS</div>
          <div className="sans" style={{fontSize:"9px",letterSpacing:"6px",color:"#9A8E7A",marginBottom:"40px",textTransform:"uppercase"}}>Restaurant Lagos</div>
          {navItems.map(n=>(
            <button key={n.key} className="nav-link" onClick={()=>scrollTo(n.key)} style={{fontSize:"14px",letterSpacing:"5px"}}>{n.label}</button>
          ))}
          <button className="btn-gold" onClick={()=>scrollTo("reservation")} style={{marginTop:"24px"}}>Reserve a Table</button>
        </div>
      )}

      {/* HERO */}
      <section ref={homeRef} style={{position:"relative",height:"100vh",minHeight:"620px",overflow:"hidden",display:"flex",alignItems:"center",justifyContent:"center"}}>
        <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=85" alt="GRAS Restaurant"
          style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",filter:"brightness(0.45)"}}/>
        <div style={{position:"absolute",inset:0,background:"linear-gradient(to bottom,rgba(7,7,10,0.3) 0%,rgba(7,7,10,0.1) 40%,rgba(7,7,10,0.7) 100%)"}}/>
        <div style={{position:"relative",zIndex:2,textAlign:"center",padding:"0 20px",maxWidth:"900px"}}>
          <span className="eyebrow fade-up" style={{fontSize:"10px",letterSpacing:"8px"}}>Victoria Island · Lagos</span>
          <h1 className="serif gold-text fade-up-2" style={{fontSize:"clamp(3.5rem,10vw,8rem)",fontWeight:300,lineHeight:0.9,letterSpacing:"8px",marginBottom:"8px"}}>GRAS</h1>
          <p className="serif fade-up-3" style={{fontSize:"clamp(1rem,2.5vw,1.5rem)",fontStyle:"italic",color:"rgba(245,237,216,0.75)",letterSpacing:"3px",marginBottom:"48px",fontWeight:300}}>
            Where Every Meal Becomes a Memory
          </p>
          <div className="fade-up-4" style={{display:"flex",gap:"16px",justifyContent:"center",flexWrap:"wrap"}}>
            <button className="btn-gold" onClick={()=>scrollTo("reservation")}>Reserve a Table</button>
            <button className="btn-outline" onClick={()=>scrollTo("menu")}>View Menu</button>
          </div>
        </div>
        <div style={{position:"absolute",bottom:"40px",left:"50%",transform:"translateX(-50%)",cursor:"pointer"}} onClick={()=>scrollTo("about")}>
          <div className="float-anim" style={{display:"flex",flexDirection:"column",alignItems:"center",gap:"8px"}}>
            <div className="sans" style={{fontSize:"8px",letterSpacing:"4px",color:"rgba(201,168,76,0.6)",textTransform:"uppercase"}}>Discover</div>
            <div style={{width:"1px",height:"40px",background:"linear-gradient(to bottom,rgba(201,168,76,0.6),transparent)"}}/>
          </div>
        </div>
      </section>

      {/* INFO BAR */}
      <div style={{background:"#0E0B06",borderTop:"1px solid rgba(201,168,76,0.12)",borderBottom:"1px solid rgba(201,168,76,0.12)"}}>
        <div className="info-bar" style={{maxWidth:"1200px",margin:"0 auto"}}>
          {[
            {label:"Rating",val:"4.4 / 5.0"},
            {label:"Price Range",val:"Premium Dining"},
            {label:"Location",val:"Victoria Island, Lagos"},
            {label:"Hours",val:"12pm – 11pm Daily"},
          ].map((it,i)=>(
            <div key={i} className="info-item">
              <div>
                <div className="sans" style={{fontSize:"8.5px",letterSpacing:"3px",textTransform:"uppercase" as const,color:"#C9A84C",marginBottom:"4px"}}>{it.label}</div>
                <div className="sans" style={{fontSize:"13px",color:"#F5EDD8",fontWeight:500}}>{it.val}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ABOUT */}
      <section ref={aboutRef} style={{background:"#07070A",padding:"100px 5%"}}>
        <div style={{maxWidth:"1200px",margin:"0 auto",display:"grid",gridTemplateColumns:"1fr 1fr",gap:"80px",alignItems:"center"}}>
          <div>
            <span className="eyebrow">Our Story</span>
            <Divider/>
            <h2 className="serif" style={{fontSize:"clamp(2rem,4vw,3.2rem)",fontWeight:300,lineHeight:1.15,marginBottom:"28px",color:"#F5EDD8"}}>
              A Lagos Icon of<br/><span className="gold-text">Fine Dining Excellence</span>
            </h2>
            <p className="sans" style={{color:"#9A8E7A",fontSize:"14px",lineHeight:2,marginBottom:"20px"}}>
              Born from a singular vision — to create Lagos&apos;s most refined dining experience — GRAS Restaurant has become the city&apos;s definitive address for culinary excellence. Nestled in the heart of Victoria Island, we have curated a world where extraordinary cuisine meets breathtaking ambience.
            </p>
            <p className="sans" style={{color:"#9A8E7A",fontSize:"14px",lineHeight:2,marginBottom:"36px"}}>
              Every evening at GRAS is elevated by the soulful notes of our resident violinist, whose live performances weave through the warm candlelit room, creating an atmosphere that transcends mere dining and becomes pure theatre.
            </p>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"24px",marginBottom:"36px"}}>
              {([{n:"8+",l:"Years of Excellence"},{n:"200+",l:"Curated Wine Labels"},{n:"12",l:"Signature Dishes"},{n:"★4.4",l:"Average Rating"}] as const).map((s,i)=>(
                <div key={i} style={{borderLeft:"2px solid #C9A84C",paddingLeft:"18px"}}>
                  <div className="serif gold-text" style={{fontSize:"2rem",fontWeight:600,lineHeight:1}}>{s.n}</div>
                  <div className="sans" style={{fontSize:"10px",letterSpacing:"2px",color:"#9A8E7A",textTransform:"uppercase" as const,marginTop:"4px"}}>{s.l}</div>
                </div>
              ))}
            </div>
            <button className="btn-outline" onClick={()=>scrollTo("reservation")}>Experience GRAS</button>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"12px",height:"520px"}}>
            <img src="https://images.unsplash.com/photo-1579697096985-41fe1430e5df?w=500&q=80" alt="Dining room" style={{width:"100%",height:"100%",objectFit:"cover",filter:"brightness(0.85)"}}/>
            <div style={{display:"flex",flexDirection:"column",gap:"12px"}}>
              <img src="https://images.unsplash.com/photo-1547592180-85f173990554?w=500&q=80" alt="Signature dish" style={{width:"100%",height:"49%",objectFit:"cover",filter:"brightness(0.85)"}}/>
              <img src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=500&q=80" alt="Cocktails" style={{width:"100%",height:"49%",objectFit:"cover",filter:"brightness(0.85)"}}/>
            </div>
          </div>
        </div>
      </section>

      {/* POPULAR DISHES */}
      <section ref={menuRef} style={{background:"#0E0B06",padding:"96px 5%"}}>
        <div style={{maxWidth:"1300px",margin:"0 auto"}}>
          <SectionHeader eyebrow="Signature Selection" title="Popular Dishes & Drinks"
            subtitle="A curated showcase of our most beloved creations — each dish a masterpiece of flavour, technique, and presentation."/>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:"24px"}}>
            {POPULAR.map(d=>(
              <div key={d.id} className="dish-card">
                <div className="dish-img-wrap" style={{position:"relative"}}>
                  <img src={d.img} alt={d.name} loading="lazy"/>
                  <span className="dish-tag">{d.tag}</span>
                  <button className={`fav-btn${favorites.has(d.id)?" active":""}`} onClick={()=>toggleFav(d.id)} aria-label="Favourite">
                    {favorites.has(d.id)?"♥":"♡"}
                  </button>
                </div>
                <div style={{padding:"22px 20px 20px"}}>
                  <h3 className="serif" style={{fontSize:"1.15rem",fontWeight:400,color:"#F5EDD8",marginBottom:"8px",lineHeight:1.3}}>{d.name}</h3>
                  <p className="sans" style={{fontSize:"12px",color:"#9A8E7A",lineHeight:1.75,marginBottom:"16px"}}>{d.desc}</p>
                  <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                    <span className="serif gold-text" style={{fontSize:"1.2rem",fontWeight:600}}>{d.price}</span>
                    <button className="btn-gold btn-sm" onClick={()=>scrollTo("reservation")}>Reserve</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FULL MENU */}
      <section ref={fullMenuRef} style={{background:"#07070A",padding:"96px 5%"}}>
        <div style={{maxWidth:"1300px",margin:"0 auto"}}>
          <SectionHeader eyebrow="Full Offerings" title="Explore Our Menu"
            subtitle="From delicate starters to decadent desserts, every item is crafted with premium ingredients and artisan technique."/>
          <div className="tab-bar">
            {Object.keys(MENU).map(tab=>(
              <button key={tab} className={`tab-btn${menuTab===tab?" active":""}`} onClick={()=>setMenuTab(tab)}>{tab}</button>
            ))}
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",gap:"20px"}}>
            {(MENU[menuTab] ?? []).map((it: MenuItem, i: number)=>(
              <div key={i} className="dish-card" style={{display:"flex",flexDirection:"column"}}>
                <div className="dish-img-wrap">
                  <img src={it.img} alt={it.name} loading="lazy" style={{height:"180px"}}/>
                </div>
                <div style={{padding:"18px 18px 16px",flex:1,display:"flex",flexDirection:"column",justifyContent:"space-between"}}>
                  <div>
                    <h3 className="serif" style={{fontSize:"1.05rem",fontWeight:400,color:"#F5EDD8",marginBottom:"6px"}}>{it.name}</h3>
                    <p className="sans" style={{fontSize:"11.5px",color:"#9A8E7A",lineHeight:1.7,marginBottom:"14px"}}>{it.desc}</p>
                  </div>
                  <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                    <span className="serif gold-text" style={{fontSize:"1.1rem",fontWeight:600}}>{it.price}</span>
                    <button className="btn-outline btn-sm" onClick={()=>scrollTo("reservation")}>Add</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section ref={reviewsRef} style={{background:"#0E0B06",padding:"96px 5%"}}>
        <div style={{maxWidth:"1300px",margin:"0 auto"}}>
          <SectionHeader eyebrow="Guest Experiences" title="What Our Guests Say"
            subtitle="The voices of those who have experienced the GRAS difference — real stories, real moments, real magic."/>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(340px,1fr))",gap:"20px"}}>
            {REVIEWS.map((r,i)=>(
              <div key={i} className="review-card">
                <div style={{display:"flex",alignItems:"center",gap:"14px",marginBottom:"18px"}}>
                  <div style={{width:"46px",height:"46px",borderRadius:"50%",background:r.c,border:"1px solid rgba(201,168,76,0.3)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                    <span className="sans" style={{fontSize:"12px",fontWeight:600,color:"#C9A84C"}}>{r.initials}</span>
                  </div>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:"8px"}}>
                      <span className="sans" style={{fontSize:"13px",fontWeight:600,color:"#F5EDD8"}}>{r.name}</span>
                      <span className="sans" style={{fontSize:"8px",letterSpacing:"1.5px",color:"rgba(201,168,76,0.6)",textTransform:"uppercase" as const,background:"rgba(201,168,76,0.08)",padding:"3px 8px",border:"1px solid rgba(201,168,76,0.15)",flexShrink:0}}>Verified</span>
                    </div>
                    <div className="sans" style={{fontSize:"11px",color:"#9A8E7A"}}>{r.role}</div>
                  </div>
                </div>
                <div style={{marginBottom:"14px"}}><Stars n={r.rating}/></div>
                <p className="sans" style={{fontSize:"13px",color:"rgba(245,237,216,0.72)",lineHeight:1.85,marginBottom:"16px",fontStyle:"italic"}}>
                  &ldquo;{r.text}&rdquo;
                </p>
                <div className="sans" style={{fontSize:"10px",color:"#6A5E4A",letterSpacing:"1.5px"}}>{r.date}</div>
              </div>
            ))}
          </div>
          <div style={{textAlign:"center",marginTop:"56px"}}>
            <div style={{display:"inline-flex",flexDirection:"column",alignItems:"center",gap:"8px",background:"rgba(14,11,6,0.7)",border:"1px solid rgba(201,168,76,0.2)",padding:"28px 48px"}}>
              <div className="serif gold-text" style={{fontSize:"3rem",fontWeight:600,lineHeight:1}}>4.4</div>
              <Stars n={4}/>
              <div className="sans" style={{fontSize:"10px",letterSpacing:"3px",color:"#9A8E7A",textTransform:"uppercase" as const}}>Based on 840+ Reviews</div>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section ref={galleryRef} style={{background:"#07070A",padding:"96px 5%"}}>
        <div style={{maxWidth:"1300px",margin:"0 auto"}}>
          <SectionHeader eyebrow="Visual Journey" title="Gallery"
            subtitle="A glimpse into the world of GRAS — where every corner tells a story of beauty, craft, and luxury."/>
          <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gridTemplateRows:"repeat(2,220px)",gap:"10px"}}>
            <div className="gal-item" style={{gridRow:"1/3",gridColumn:"1/2"}} onClick={()=>setLightbox(GALLERY[0])}>
              <img src={GALLERY[0].img} alt={GALLERY[0].alt} loading="lazy"/>
              <div className="gal-overlay"><span className="sans" style={{fontSize:"9px",letterSpacing:"3px",textTransform:"uppercase" as const,color:"#C9A84C",border:"1px solid #C9A84C",padding:"8px 18px"}}>View</span></div>
            </div>
            {GALLERY.slice(1,5).map((g,i)=>(
              <div key={i} className="gal-item" onClick={()=>setLightbox(g)}>
                <img src={g.img} alt={g.alt} loading="lazy"/>
                <div className="gal-overlay"><span className="sans" style={{fontSize:"9px",letterSpacing:"3px",textTransform:"uppercase" as const,color:"#C9A84C",border:"1px solid #C9A84C",padding:"8px 18px"}}>View</span></div>
              </div>
            ))}
            <div className="gal-item" style={{gridRow:"1/3",gridColumn:"4/5"}} onClick={()=>setLightbox(GALLERY[5])}>
              <img src={GALLERY[5].img} alt={GALLERY[5].alt} loading="lazy"/>
              <div className="gal-overlay"><span className="sans" style={{fontSize:"9px",letterSpacing:"3px",textTransform:"uppercase" as const,color:"#C9A84C",border:"1px solid #C9A84C",padding:"8px 18px"}}>View</span></div>
            </div>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"10px",marginTop:"10px"}}>
            {GALLERY.slice(6).map((g,i)=>(
              <div key={i} className="gal-item" style={{height:"200px"}} onClick={()=>setLightbox(g)}>
                <img src={g.img} alt={g.alt} loading="lazy"/>
                <div className="gal-overlay"><span className="sans" style={{fontSize:"9px",letterSpacing:"3px",textTransform:"uppercase" as const,color:"#C9A84C",border:"1px solid #C9A84C",padding:"8px 18px"}}>View</span></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RESERVATION */}
      <section ref={reservationRef} style={{background:"#0E0B06",padding:"96px 5%",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",inset:0,backgroundImage:"url(https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=60)",backgroundSize:"cover",backgroundPosition:"center",filter:"brightness(0.12)"}}/>
        <div style={{position:"relative",zIndex:2,maxWidth:"780px",margin:"0 auto"}}>
          <SectionHeader eyebrow="Book Your Table" title="Reserve Your Experience"
            subtitle="Secure your place at Lagos's most coveted dining table. We look forward to welcoming you."/>
          <div className="glass" style={{padding:"clamp(28px,5vw,52px)"}}>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"16px",marginBottom:"16px"}}>
              {(["name","phone","date","time"] as (keyof FormState)[]).map(key=>(
                <input key={key} className="form-input"
                  type={key==="date"?"date":key==="time"?"time":key==="phone"?"tel":"text"}
                  placeholder={key==="name"?"Full Name *":key==="phone"?"Phone Number *":""}
                  value={form[key]}
                  onChange={(e:React.ChangeEvent<HTMLInputElement>)=>setForm(p=>({...p,[key]:e.target.value}))}/>
              ))}
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"16px",marginBottom:"16px"}}>
              <select className="form-input" value={form.guests} onChange={(e:React.ChangeEvent<HTMLSelectElement>)=>setForm(p=>({...p,guests:e.target.value}))}>
                {["1","2","3","4","5","6","7","8","10","12+"].map(n=><option key={n} value={n}>{n} Guest{n!=="1"?"s":""}</option>)}
              </select>
              <select className="form-input" value={form.seating} onChange={(e:React.ChangeEvent<HTMLSelectElement>)=>setForm(p=>({...p,seating:e.target.value}))}>
                {["Indoor","Outdoor Terrace","Private Booth","Bar Seating"].map(s=><option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <textarea className="form-input" placeholder="Special requests, dietary requirements, occasion details..." rows={4}
              value={form.requests} onChange={(e:React.ChangeEvent<HTMLTextAreaElement>)=>setForm(p=>({...p,requests:e.target.value}))}
              style={{marginBottom:"24px",resize:"vertical"}}/>
            <div style={{textAlign:"center"}}>
              <button className="btn-gold" onClick={handleSubmit} style={{padding:"18px 64px",fontSize:"11px",letterSpacing:"3px"}}>
                Confirm Reservation
              </button>
              <p className="sans" style={{fontSize:"11px",color:"#6A5E4A",marginTop:"16px"}}>
                We will confirm your reservation via WhatsApp within 30 minutes
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section ref={contactRef} style={{background:"#07070A",padding:"96px 5%"}}>
        <div style={{maxWidth:"1200px",margin:"0 auto"}}>
          <SectionHeader eyebrow="Find Us" title="Location & Contact"/>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"60px",alignItems:"start"}}>
            <div>
              {[
                {label:"Address",val:"65 Adeola Odeku Street, Victoria Island, Lagos, Nigeria"},
                {label:"Reservations",val:"+234 (0) 901 234 5678"},
                {label:"Email",val:"reservations@graslagos.com"},
                {label:"Hours",val:"Monday – Sunday: 12:00pm – 11:00pm"},
              ].map((c,i)=>(
                <div key={i} style={{display:"flex",gap:"18px",marginBottom:"32px",paddingBottom:"32px",borderBottom:i<3?"1px solid rgba(201,168,76,0.1)":"none"}}>
                  <div>
                    <div className="sans" style={{fontSize:"9px",letterSpacing:"3px",textTransform:"uppercase" as const,color:"#C9A84C",marginBottom:"6px"}}>{c.label}</div>
                    <div className="sans" style={{fontSize:"14px",color:"#F5EDD8",lineHeight:1.6}}>{c.val}</div>
                  </div>
                </div>
              ))}
              <div style={{display:"flex",gap:"12px",marginTop:"8px"}}>
                {["Instagram","Facebook","Twitter","TikTok"].map(s=>(
                  <div key={s} style={{width:"40px",height:"40px",border:"1px solid rgba(201,168,76,0.25)",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}>
                    <span className="sans" style={{fontSize:"9px",color:"#C9A84C"}}>{s[0]}</span>
                  </div>
                ))}
              </div>
              <button className="btn-gold" onClick={()=>window.open("https://wa.me/2349012345678","_blank")} style={{marginTop:"32px",fontSize:"10px"}}>
                WhatsApp Reservation
              </button>
            </div>
            <div style={{background:"#0E0B06",border:"1px solid rgba(201,168,76,0.15)",overflow:"hidden",height:"480px",position:"relative"}}>
              <iframe title="GRAS Location" width="100%" height="100%"
                src="https://maps.google.com/maps?q=65+Adeola+Odeku+Street+Victoria+Island+Lagos&output=embed"
                style={{border:0,filter:"invert(0.9) hue-rotate(180deg) brightness(0.85)"}} loading="lazy"/>
              <div style={{position:"absolute",top:"16px",left:"16px",background:"rgba(7,7,10,0.92)",border:"1px solid rgba(201,168,76,0.3)",padding:"10px 16px",backdropFilter:"blur(12px)"}}>
                <div className="sans" style={{fontSize:"11px",fontWeight:600,color:"#C9A84C"}}>GRAS Restaurant</div>
                <div className="sans" style={{fontSize:"10px",color:"#9A8E7A"}}>Victoria Island, Lagos</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{background:"#0A0807",borderTop:"1px solid rgba(201,168,76,0.1)",padding:"56px 5% 36px"}}>
        <div style={{maxWidth:"1200px",margin:"0 auto"}}>
          <div style={{display:"grid",gridTemplateColumns:"2fr 1fr 1fr 1fr",gap:"48px",marginBottom:"48px"}}>
            <div>
              <div className="serif gold-text" style={{fontSize:"2.2rem",fontWeight:600,letterSpacing:"4px",marginBottom:"6px"}}>GRAS</div>
              <div className="sans" style={{fontSize:"9px",letterSpacing:"5px",color:"#9A8E7A",marginBottom:"20px",textTransform:"uppercase" as const}}>Restaurant Lagos</div>
              <p className="sans" style={{fontSize:"12px",color:"#6A5E4A",lineHeight:1.9,maxWidth:"280px"}}>
                Lagos&apos;s most distinguished fine-dining destination. Where extraordinary cuisine meets breathtaking ambience.
              </p>
            </div>
            {[
              {title:"Navigate",links:["About Us","Our Menu","Reservations","Gallery","Contact"]},
              {title:"Experience",links:["Private Dining","Wine Cellar","Live Music","Events","Gift Cards"]},
              {title:"Visit Us",links:["65 Adeola Odeku St","Victoria Island, Lagos","+234 901 234 5678","reservations@graslagos.com","Open Daily 12–11pm"]},
            ].map((col,i)=>(
              <div key={i}>
                <div className="sans" style={{fontSize:"9px",letterSpacing:"3.5px",textTransform:"uppercase" as const,color:"#C9A84C",marginBottom:"20px"}}>{col.title}</div>
                {col.links.map((l,j)=>(
                  <div key={j} className="sans" style={{fontSize:"12px",color:"#6A5E4A",marginBottom:"10px"}}>{l}</div>
                ))}
              </div>
            ))}
          </div>
          <div style={{borderTop:"1px solid rgba(201,168,76,0.08)",paddingTop:"28px",display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap" as const,gap:"12px"}}>
            <div className="sans" style={{fontSize:"11px",color:"#4A4038"}}>© 2024 GRAS Restaurant Lagos. All rights reserved.</div>
            <div className="sans" style={{fontSize:"11px",color:"#4A4038"}}>Crafted with excellence · Victoria Island, Lagos</div>
          </div>
        </div>
      </footer>

      {/* FLOATING BUTTON */}
      <div className="float-btn">
        <button className="btn-gold pulse-gold" onClick={()=>scrollTo("reservation")}
          style={{fontSize:"9px",letterSpacing:"2.5px",padding:"14px 24px"}}>
          🍽 Reserve
        </button>
      </div>

      {/* LIGHTBOX */}
      {lightbox && (
        <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.92)",zIndex:500,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",animation:"fadeIn 0.3s ease"}}
          onClick={()=>setLightbox(null)}>
          <div style={{position:"relative",maxWidth:"90vw",maxHeight:"90vh"}} onClick={e=>e.stopPropagation()}>
            <img src={lightbox.img} alt={lightbox.alt} style={{maxWidth:"90vw",maxHeight:"80vh",objectFit:"contain",display:"block"}}/>
            <div style={{textAlign:"center",padding:"16px 0 0"}}>
              <span className="sans" style={{fontSize:"11px",letterSpacing:"3px",color:"#C9A84C",textTransform:"uppercase" as const}}>{lightbox.alt}</span>
            </div>
            <button onClick={()=>setLightbox(null)} style={{position:"absolute",top:"-14px",right:"-14px",background:"rgba(201,168,76,0.9)",border:"none",color:"#07070A",width:"36px",height:"36px",fontSize:"18px",cursor:"pointer",fontWeight:700}}>×</button>
          </div>
        </div>
      )}

      {/* SUCCESS MODAL */}
      {submitted && (
        <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.88)",zIndex:500,display:"flex",alignItems:"center",justifyContent:"center",backdropFilter:"blur(8px)"}}>
          <div className="glass scale-in" style={{padding:"52px 48px",maxWidth:"460px",width:"90%",textAlign:"center"}}>
            <div style={{width:"64px",height:"64px",border:"2px solid #C9A84C",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 24px",fontSize:"28px"}}>✓</div>
            <span className="eyebrow" style={{fontSize:"9px",letterSpacing:"5px"}}>Confirmed</span>
            <h3 className="serif gold-text" style={{fontSize:"2.2rem",fontWeight:300,marginBottom:"16px"}}>Reservation Received</h3>
            <p className="sans" style={{fontSize:"13px",color:"#9A8E7A",lineHeight:1.8,marginBottom:"8px"}}>
              Thank you, <strong style={{color:"#F5EDD8"}}>{form.name}</strong>. Your table for {form.guests} on <strong style={{color:"#F5EDD8"}}>{form.date}</strong> at <strong style={{color:"#F5EDD8"}}>{form.time}</strong> is received.
            </p>
            <p className="sans" style={{fontSize:"12px",color:"#6A5E4A",marginBottom:"32px"}}>
              We will confirm via WhatsApp to {form.phone} within 30 minutes.
            </p>
            <button className="btn-gold" onClick={()=>{setSubmitted(false);setForm({name:"",phone:"",date:"",time:"",guests:"2",seating:"Indoor",requests:""});}}>
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}