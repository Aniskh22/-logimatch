import { useState } from "react";
const CITIES = ["Paris","Lyon","Marseille","Lille","Bordeaux","Toulouse","Nantes","Strasbourg
const DAYS = ["Lun","Mar","Mer","Jeu","Ven","Sam","Dim"];
const SOURCES = ["Appel direct","Groupe Facebook","Wtransnet","Teleroute","Chronotruck","Link
const GOODS_TYPES = ["Alimentaire sec","Alimentaire frais","Électronique","Textile","Matériau
const SAMPLE_DRIVERS = [
{ id:1, name:"Ahmed Benali", phone:"06 12 34 56 78", company:"Transport Benali", source:"Ap
{ id:2, name:"Jean-Pierre Moreau", phone:"06 98 76 54 32", company:"JPM Logistique", source
{ id:3, name:"Carlos Diaz", phone:"07 11 22 33 44", company:"Diaz Transport", source:"Group
{ id:4, name:"Sophie Laurent", phone:"06 55 44 33 22", company:"Laurent Express", source:"R
];
function Stars({ n, onClick }) {
return <span>{[1,2,3,4,5].map(i => <span key={i} onClick={onClick ? ()=>onClick(i) : undefi
}
function Tag({ label, selected, onClick }) {
return <span onClick={onClick} style={{ cursor:onClick?"pointer":"default", background:sele
}
function Lbl({ children }) {
return <div style={{ fontSize:10, letterSpacing:2, color:"#2a6e4e", textTransform:"uppercas
}
const field = { background:"#0a0f0c", border:"1px solid #141e18", color:"#dde8e2", padding:"9
export default function App() {
const [view, setView] = useState("match");
const [drivers, setDrivers] = useState(SAMPLE_DRIVERS);
const [matches, setMatches] = useState(null);
const [expanded, setExpanded] = useState(null);
const [showModal, setShowModal] = useState(false);
const [editTarget, setEditTarget] = useState(null);
const [search, setSearch] = useState("");
const [offer, setOffer] = useState({ from:"Paris", to:"Lyon", date:"", time:"", goodsType:"
const blank = { name:"", phone:"", company:"", source:"Appel direct", notes:"", routes:[],
const [form, setForm] = useState(blank);
const toggle = (arr, v) => arr.includes(v) ? arr.filter(x=>x!==v) : [...arr, v];
const getDayFromDate = (dateStr) => {
if (!dateStr) return null;
const d = new Date(dateStr);
const idx = d.getDay();
return DAYS[idx === 0 ? 6 : idx - 1];
};
const offerDay = getDayFromDate(offer.date);
function runMatch() {
const w = parseFloat(offer.weight)||0, v = parseFloat(offer.volume)||0;
const results = drivers
.filter(d => d.routes.includes(offer.from) && d.routes.includes(offer.to))
.filter(d => !offerDay || d.availableDays.includes(offerDay))
.filter(d => w===0 || d.maxWeight>=w)
.filter(d => v===0 || d.maxVolume>=v)
.sort((a,b) => b.rating-a.rating || a.pricePerKm-b.pricePerKm);
setMatches(results);
setExpanded(null);
}
function saveDriver() {
if (!form.name.trim() || form.routes.length < 2) return;
if (editTarget) {
setDrivers(drivers.map(d => d.id===editTarget.id ? {...form, id:d.id, addedDate:d.added
} else {
setDrivers([...drivers, {...form, id:Date.now(), addedDate:new Date().toISOString().sli
}
setShowModal(false); setEditTarget(null); setForm(blank);
}
function openEdit(d) { setForm({...d}); setEditTarget(d); setShowModal(true); }
function deleteDriver(id) { if(window.confirm("Supprimer ?")) setDrivers(drivers.filter(d=>
const filtered = drivers.filter(d =>
d.name.toLowerCase().includes(search.toLowerCase()) ||
d.company.toLowerCase().includes(search.toLowerCase()) ||
d.routes.some(r => r.toLowerCase().includes(search.toLowerCase()))
);
return (
<div style={{ minHeight:"100vh", background:"#060908", color:"#dde8e2", fontFamily:"'IBM
<style>{`
@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@300;400;500&
*{box-sizing:border-box;margin:0;padding:0;}
::-webkit-scrollbar{width:3px;}::-webkit-scrollbar-thumb{background:#2a6e4e;}
.f:focus{border-color:#3dff9a !important;}
.btn-g{background:#3dff9a;color:#060908;border:none;cursor:pointer;padding:11px 24px;
.btn-g:hover{background:#6dffc5;transform:translateY(-1px);}
.btn-o{background:none;color:#dde8e2;border:1px solid #1a2820;cursor:pointer;padding:
20px;c
.btn-o:hover{border-color:#3dff9a;color:#3dff9a;}
.card{background:#0a0f0c;border:1px solid #141e18;border-radius:2px;padding:22px;}
.nav-b{cursor:pointer;padding:10px 20px;font-size:11px;letter-spacing:2px;text-transf
.nav-b.on{color:#3dff9a;border-bottom-color:#3dff9a;}
.nav-b:hover:not(.on){color:#dde8e2;}
.mr{background:#0a0f0c;border:1px solid #141e18;border-radius:2px;padding:18px .mr:hover,.mr.op{border-color:#2a6e4e;}
.mr.top{border-left:3px solid #3dff9a;}
.dc{background:#0a0f0c;border:1px solid #141e18;border-radius:2px;padding:18px;transi
.dc:hover{border-color:#1a3a28;}
.ov{position:fixed;inset:0;background:rgba(0,0,0,.9);z-index:100;display:flex;align-i
.mo{background:#0a0f0c;border:1px solid #141e18;border-radius:2px;width:100%;max-widt
.g2{display:grid;grid-template-columns:1fr 1fr;gap:14px;}
@media(max-width:560px){.g2{grid-template-columns:1fr;}}
.sl{animation:sl .25s ease;}
@keyframes sl{from{opacity:0;transform:translateY(8px);}to{opacity:1;transform:transl
.pu{animation:pu 2.5s infinite;}
@keyframes pu{0%,100%{opacity:1;}50%{opacity:.4;}}
.sep{border:none;border-top:1px solid #0e1812;margin:16px 0;}
.ghost{background:none;border:none;color:#2a4a36;cursor:pointer;font-family:inherit;f
.ghost:hover{color:#3dff9a;}
`}</style>
{/* HEADER */}
<div style={{ borderBottom:"1px solid #0e1812", display:"flex", alignItems:"center", ju
<div style={{ display:"flex", alignItems:"center", gap:10 }}>
<div className="pu" style={{ width:7, height:7, borderRadius:"50%", background:"#3d
<span style={{ fontFamily:"'Bebas Neue'", fontSize:22, letterSpacing:3 }}>LOGI<span
</div>
<div style={{ display:"flex" }}>
{[["match"," MATCHER"],["drivers","PORTEFEUILLE"]].map(([k,l]) => (
<button key={k} className={`nav-b ${view===k?"on":""}`} onClick={() => setView(k)
))}
</div>
<div style={{ fontSize:10, color:"#2a6e4e", letterSpacing:2 }}>{drivers.length} TRANS
</div>
<div style={{ maxWidth:860, margin:"0 auto", padding:"30px 24px" }}>
{/* ===== MATCHER ===== */}
{view==="match" && (
<div className="sl">
<div style={{ marginBottom:28 }}>
<div style={{ fontFamily:"'Bebas Neue'", fontSize:48, lineHeight:1, letterSpaci
<div style={{ fontSize:11, color:"#2a6e4e", letterSpacing:3, marginTop:4 </div>
}}>ENT
<div className="card" style={{ marginBottom:20 }}>
{/* Trajet */}
<div style={{ marginBottom:16 }}>
<Lbl>Trajet</Lbl>
<div style={{ display:"flex", alignItems:"center", gap:10 }}>
<select className="f" style={{...field, flex:1}} value={offer.from} onChang
{CITIES.map(c=><option key={c}>{c}</option>)}
</select>
<span style={{ color:"#3dff9a", fontSize:20, flexShrink:0 }}>→</span>
<select className="f" style={{...field, flex:1}} value={offer.to} onChange=
{CITIES.map(c=><option key={c}>{c}</option>)}
</select>
</div>
</div>
<div className="g2" style={{ marginBottom:16 }}>
<div>
<Lbl>Date de livraison</Lbl>
<input className="f" style={field} type="date" value={offer.date} onChange=
{offerDay && <div style={{ fontSize:10, color:"#3dff9a", marginTop:4, lette
</div>
<div>
<Lbl>Heure souhaitée</Lbl>
<input className="f" style={field} type="time" value={offer.time} onChange=
</div>
</div>
<div style={{ marginBottom:16 }}>
<Lbl>Type de marchandise</Lbl>
<select className="f" style={field} value={offer.goodsType} onChange={e=>setO
{GOODS_TYPES.map(g=><option key={g}>{g}</option>)}
</select>
</div>
<div className="g2" style={{ marginBottom:16 }}>
<div>
<Lbl>Poids (kg)</Lbl>
<input className="f" style={field} type="number" placeholder="Ex : 5000" va
</div>
<div>
<Lbl>Volume (m³)</Lbl>
<input className="f" style={field} type="number" placeholder="Ex : 20" valu
</div>
</div>
<div style={{ marginBottom:20 }}>
<Lbl>Contraintes / remarques</Lbl>
<textarea className="f" style={{...field, resize:"vertical", minHeight:70}} p
</div>
<button className="btn-g" onClick={runMatch} style={{ width:"100%", padding:"13
</div>
{/* Résultats */}
{matches !== null && (
<div className="sl">
<div style={{ display:"flex", justifyContent:"space-between", alignItems:"cen
<div style={{ fontFamily:"'Bebas Neue'", fontSize:28, letterSpacing:2 }}>
{matches.length > 0
? <>{matches.length} MATCH{matches.length>1?"S":""} <span style={{ colo
: <span style={{ color:"#c0392b" }}>AUCUN MATCH</span>
}
</div>
<div style={{ fontSize:10, color:"#2a6e4e", letterSpacing:1.5 }}>
{offer.from} → {offer.to}{offer.date && ` · ${offer.date}`}
</div>
</div>
{matches.length === 0 && (
<div className="card" style={{ textAlign:"center", padding:"50px 20px", col
<div style={{ fontSize:40, marginBottom:12, opacity:.3 }}> </div>
<div style={{ fontSize:13, marginBottom:6 }}>Aucun transporteur ne <div style={{ fontSize:11 }}>Modifiez le trajet, la date ou les critères
</div>
corres
)}
<div style={{ display:"flex", flexDirection:"column", gap:10 }}>
{matches.map((m,i) => (
<div key={m.id} className={`mr ${i===0?"top":""} ${expanded===m.id?"op":"
<div style={{ display:"flex", justifyContent:"space-between", alignItem
<div style={{ flex:1 }}>
<div style={{ display:"flex", alignItems:"center", gap:8, marginBot
{i===0 && <span style={{ background:"#0d2a1e", color:"#3dff9a", f
<span style={{ fontFamily:"'Bebas Neue'", fontSize:20, letterSpac
</div>
<div style={{ fontSize:11, color:"#2a6e4e", marginBottom:8 }}>{m.co
<div>{m.routes.map(r=><Tag key={r} label={r} selected={r===offer.fr
</div>
<div style={{ textAlign:"right", marginLeft:16, flexShrink:0 }}>
<div style={{ fontSize:10, color:"#2a6e4e", letterSpacing:2, margin
<div style={{ fontFamily:"'Bebas Neue'", fontSize:30, color:"#3dff9
<div style={{ fontSize:10, color:"#2a6e4e", marginTop:3 }}>{(m.maxW
</div>
</div>
{expanded===m.id && (
<div className="sl" style={{ marginTop:16, borderTop:"1px solid #0e18
<div className="g2" style={{ marginBottom:14 }}>
<div><Lbl>Téléphone</Lbl><div style={{ fontSize:15, color:"#3dff9
<div><Lbl>Jours dispo</Lbl><div style={{ marginTop:2 }}>{m.availa
<div><Lbl>Source</Lbl><div style={{ fontSize:12 }}>{m.source}</di
<div><Lbl>Dans le portefeuille depuis</Lbl><div style={{ fontSize
</div>
{m.notes && <div style={{ marginBottom:14 }}><Lbl>Notes</Lbl><div s
<div style={{ background:"#060908", border:"1px solid #0e1812", bor
<div style={{ color:"#2a6e4e", marginBottom:4, letterSpacing:1.5,
Trajet : {offer.from} → {offer.to}<br/>
{offer.date && <>Date : {offer.date}{offer.time && ` à ${offer.ti
Marchandise : {offer.goodsType}{offer.weight && ` · ${offer.weigh
Transporteur : {m.name} — {m.phone}<br/>
Tarif : {m.pricePerKm} €/km
{offer.notes && <><br/>Remarques : {offer.notes}</>}
</div>
<div style={{ display:"flex", gap:10 }}>
<button className="btn-g" onClick={e=>{e.stopPropagation();window
<button className="btn-o" onClick={e=>{
e.stopPropagation();
const t=`Trajet : ${offer.from} → ${offer.to}\n${offer.date?`Da
navigator.clipboard.writeText(t);
alert(" Résumé copié !");
}}>COPIER</button>
</div>
</div>
)}
</div>
))}
</div>
</div>
)}
</div>
)}
{/* ===== PORTEFEUILLE ===== */}
{view==="drivers" && (
<div className="sl">
<div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-en
<div>
<div style={{ fontFamily:"'Bebas Neue'", fontSize:48, lineHeight:1, letterSpa
<div style={{ fontSize:11, color:"#2a6e4e", letterSpacing:3, marginTop:4 }}>{
</div>
<button className="btn-g" onClick={()=>{setForm(blank);setEditTarget(null);setS
</div>
{/* Stats */}
<div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12, {[
margin
["Transporteurs", drivers.length],
["Villes couvertes", [...new Set(drivers.flatMap(d=>d.routes))].length],
["Note moyenne", (drivers.reduce((a,d)=>a+d.rating,0)/drivers.length).toFixed
].map(([lbl,val])=>(
<div key={lbl} className="card" style={{ textAlign:"center", padding:16 }}>
<div style={{ fontFamily:"'Bebas Neue'", fontSize:30, color:"#3dff9a", line
<div style={{ fontSize:9, color:"#2a6e4e", letterSpacing:2, marginTop:4 }}>
</div>
))}
</div>
<input className="f" style={{...field, marginBottom:18}} placeholder="Rechercher
{filtered.length===0 && (
<div className="card" style={{ textAlign:"center", padding:"50px 20px", color:"
<div style={{ fontSize:40, marginBottom:12, opacity:.3 }}> </div>
<div style={{ fontSize:13 }}>Aucun transporteur trouvé</div>
</div>
)}
<div style={{ display:"flex", flexDirection:"column", gap:10 }}>
{filtered.map(d => (
<div key={d.id} className="dc">
<div style={{ display:"flex", justifyContent:"space-between", alignItems:"f
<div style={{ flex:1 }}>
<div style={{ display:"flex", alignItems:"center", gap:10, marginBottom
<span style={{ fontFamily:"'Bebas Neue'", fontSize:18, letterSpacing:
<span style={{ background:"#0a1a12", color:"#2a6e4e", fontSize:9, let
<Stars n={d.rating} />
</div>
<div style={{ fontSize:11, color:"#2a6e4e", marginBottom:8 }}>{d.compan
<div style={{ marginBottom:6 }}>{d.routes.map(r=><Tag key={r} label={r}
<div>{d.availableDays.map(day=><Tag key={day} label={day} />)}</div>
{d.notes && <div style={{ fontSize:11, color:"#2a5a3a", marginTop:8, fo
</div>
<div style={{ textAlign:"right", marginLeft:16, flexShrink:0 }}>
<div style={{ fontFamily:"'Bebas Neue'", fontSize:24, color:"#3dff9a" }
<div style={{ fontSize:11, color:"#2a6e4e", marginTop:4 }}>{d.phone}</d
<div style={{ marginTop:10, display:"flex", gap:4, justifyContent:"flex
<button className="ghost" onClick={()=>openEdit(d)}> ÉDITER</button
<button className="ghost" style={{ color:"#5a1a1a" }} onClick={()=>de
</div>
</div>
</div>
</div>
))}
</div>
</div>
)}
</div>
{/* ===== MODAL ===== */}
{showModal && (
<div className="ov" onClick={e=>e.target===e.currentTarget&&setShowModal(false)}>
<div className="mo sl">
<div style={{ fontFamily:"'Bebas Neue'", fontSize:26, letterSpacing:2, marginBott
{editTarget?"MODIFIER":"NOUVEAU"} <span style={{ color:"#3dff9a" }}>TRANSPORTEU
</div>
<div style={{ display:"flex", flexDirection:"column", gap:14 }}>
<div className="g2">
<div><Lbl>Nom complet *</Lbl><input className="f" style={field} value={form.n
<div><Lbl>Entreprise</Lbl><input className="f" style={field} value={form.comp
</div>
<div className="g2">
<div><Lbl>Téléphone</Lbl><input className="f" style={field} value={form.phone
<div><Lbl>Comment trouvé</Lbl>
<select className="f" style={field} value={form.source} onChange={e=>setFor
{SOURCES.map(s=><option key={s}>{s}</option>)}
</select>
</div>
</div>
<div className="g2">
<div><Lbl>Type de véhicule</Lbl><input className="f" style={field} value={for
<div><Lbl>Tarif (€/km)</Lbl><input className="f" style={field} type="number"
</div>
<div className="g2">
<div><Lbl>Charge max (kg)</Lbl><input className="f" style={field} type="numbe
<div><Lbl>Volume max (m³)</Lbl><input className="f" style={field} type="numbe
</div>
<div>
<Lbl>Note</Lbl>
<Stars n={form.rating} onClick={n=>setForm({...form,rating:n})} />
</div>
<div>
<Lbl>Villes desservies * (min. 2)</Lbl>
<div style={{ marginTop:4 }}>{CITIES.map(c=><Tag key={c} label={c} selected={
</div>
<div>
<Lbl>Jours disponibles</Lbl>
<div style={{ marginTop:4 }}>{DAYS.map(d=><Tag key={d} label={d} selected={fo
</div>
<div>
<Lbl>Notes personnelles</Lbl>
<textarea className="f" style={{...field, resize:"vertical", minHeight:70}} v
</div>
<div style={{ display:"flex", gap:10, marginTop:4 }}>
<button className="btn-g" onClick={saveDriver} style={{ flex:1 }}>{editTarget
<button className="btn-o" onClick={()=>{setShowModal(false);setEditTarget(nul
</div>
</div>
</div>
</div>
)}
</div>
);
