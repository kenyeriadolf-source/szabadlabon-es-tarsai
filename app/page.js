
"use client";
import { useEffect, useState } from "react";
const STATUSES = ["Beérkezett","Folyamatban","Lezárva","Elutasítva"];
const LAWYER_PASSWORD = "tavolalanera9936";
const colors = { "Beérkezett":"#f59e0b", "Folyamatban":"#38bdf8", "Lezárva":"#22c55e", "Elutasítva":"#ef4444" };
export default function Home(){
  const [view,setView]=useState("home");
  const [pw,setPw]=useState(""); const [pwError,setPwError]=useState("");
  const [list,setList]=useState([]); const [loading,setLoading]=useState(false);
  const [form,setForm]=useState({name:"",phone:"",desc:"",evidence:""});
  const [sent,setSent]=useState(false); const [error,setError]=useState("");
  const [filter,setFilter]=useState("Összes");
  const [deleteId,setDeleteId]=useState(null);
  const [deleteCode,setDeleteCode]=useState("");
  const [deleteError,setDeleteError]=useState("");
  const [deleting,setDeleting]=useState(false);
  const load=async()=>{ setLoading(true); try{ const r=await fetch("/api/complaints",{cache:"no-store"}); const d=await r.json(); setList(d.complaints||[]); }catch{ setError("Nem sikerült betölteni az ügyeket. Ellenőrizd, hogy az Upstash Redis be van-e kötve (lásd README)."); } setLoading(false); };
  useEffect(()=>{ load(); },[]);
  const login=()=>{ if(pw===LAWYER_PASSWORD){ setView("lawyer"); setPwError(""); load(); } else setPwError("Hibás jelszó!"); };
  const submit=async(e)=>{ e.preventDefault(); setError(""); if(!form.name||!form.phone||!form.desc) return;
    const r=await fetch("/api/complaints",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(form)});
    if(!r.ok){ setError("Hiba a beküldésnél. Ellenőrizd az Upstash Redis beállítást (lásd README)."); return; }
    setForm({name:"",phone:"",desc:"",evidence:""}); setSent(true); load(); };
  const setStatus=async(id,status)=>{ await fetch("/api/complaints",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({id,status})}); load(); };
  const confirmDelete=async()=>{
    if(deleteCode!=="Csoni123smurf"){ setDeleteError("Hibás törlési kód!"); return; }
    setDeleting(true); setDeleteError("");
    const r=await fetch("/api/complaints",{method:"DELETE",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:deleteId,code:deleteCode})});
    setDeleting(false);
    if(!r.ok){ setDeleteError("Hiba a törlésnél. Próbáld újra."); return; }
    setDeleteId(null); setDeleteCode(""); setDeleteError(""); load();
  };
  const filtered = filter==="Összes"? list : list.filter(x=>x.status===filter);
  const card={maxWidth:980,margin:"0 auto",padding:24};
  const btn=(bg="#eab308")=>({background:bg,color:"#111827",border:0,padding:"14px 20px",borderRadius:12,fontWeight:700,cursor:"pointer",fontSize:16});
  const input={width:"100%",padding:12,borderRadius:10,border:"1px solid #d1d5db",background:"#ffffff",color:"#111827",boxSizing:"border-box",marginTop:6};
  if(view==="home") return <div style={card}>
    <div style={{textAlign:"center",padding:"60px 0 20px"}}><div style={{fontSize:52}}>⚖️</div><h1 style={{fontSize:42,margin:"10px 0",color:"#ffffff"}}>Szabadlábon és Társai</h1></div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
      <div style={{background:"#ffffff",color:"#111827",borderRadius:16,textAlign:"center",overflow:"hidden",boxShadow:"0 4px 14px rgba(0,0,0,0.25)"}}><div style={{background:"#7f1d1d",color:"#ffffff",padding:"16px 20px"}}><h2 style={{margin:0}}>🔒 Ügyvédi részleg</h2></div><div style={{padding:28}}><p style={{color:"#4b5563"}}>Beérkező kérelmek, státuszolás</p><button style={btn()} onClick={()=>setView("login")}>Belépés az ügyvédi részlegbe</button></div></div>
      <div style={{background:"#ffffff",color:"#111827",borderRadius:16,textAlign:"center",overflow:"hidden",boxShadow:"0 4px 14px rgba(0,0,0,0.25)"}}><div style={{background:"#7f1d1d",color:"#ffffff",padding:"16px 20px"}}><h2 style={{margin:0}}>👤 Ügyfél részleg</h2></div><div style={{padding:28}}><p style={{color:"#4b5563"}}>Panasz / kérelem rögzítése</p><button style={btn("#38bdf8")} onClick={()=>setView("client")}>Belépés az ügyfél részlegbe</button></div></div>
    </div>
    <footer style={{textAlign:"center",marginTop:48,paddingTop:24,borderTop:"1px solid rgba(255,255,255,0.35)"}}><p style={{color:"#ffffff",fontSize:16,fontWeight:600}}>SeeRPG Roleplay Szerveren működő fiktív ügyvédi iroda ((IC felhasználásra))</p><p style={{color:"#fecaca",fontSize:13,lineHeight:"1.6",maxWidth:720,margin:"12px auto 0"}}>Ez a weboldal kizárólag fiktív, szerepjátékos célra készült a SeeRPG játék keretein belül. A weboldal nem a SeeRPG által van fenntartva, nem kötődik a SeeRPG üzemeltetőjéhez.</p></footer>
  </div>;
  if(view==="login") return <div style={card}><div style={{background:"#ffffff",color:"#111827",borderRadius:16,overflow:"hidden"}}><div style={{background:"#7f1d1d",color:"#ffffff",padding:"16px 20px",display:"flex",alignItems:"center",gap:12}}><button onClick={()=>setView("home")} style={{background:"rgba(255,255,255,0.2)",border:0,color:"#fff",cursor:"pointer",fontWeight:700,padding:"6px 10px",borderRadius:8}}>← Vissza</button><h1 style={{margin:0,fontSize:24}}>Ügyvédi belépés</h1></div><div style={{padding:28}}><input style={input} type="password" placeholder="Jelszó" value={pw} onChange={e=>setPw(e.target.value)} onKeyDown={e=>e.key==="Enter"&&login()}/>{pwError&&<p style={{color:"#ef4444"}}>{pwError}</p>}<br/><br/><button style={btn()} onClick={login}>Belépés</button></div></div></div>;
  if(view==="client") return <div style={card}><div style={{background:"#ffffff",color:"#111827",borderRadius:16,overflow:"hidden"}}><div style={{background:"#7f1d1d",color:"#ffffff",padding:"16px 20px",display:"flex",alignItems:"center",gap:12}}><button onClick={()=>setView("home")} style={{background:"rgba(255,255,255,0.2)",border:0,color:"#fff",cursor:"pointer",fontWeight:700,padding:"6px 10px",borderRadius:8}}>← Vissza</button><h1 style={{margin:0,fontSize:24}}>Adatfelvétel</h1></div><div style={{padding:28}}>{sent&&<div style={{background:"#14532d",padding:14,borderRadius:10}}>✅ Panaszod beérkezett! Az ügyvédek hamarosan feldolgozzák.</div>}{error&&<div style={{background:"#7f1d1d",padding:14,borderRadius:10}}>{error}</div>}<form onSubmit={submit}><label>Név *<input style={input} value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required/></label><br/><br/><label>Telefonszám *<input style={input} value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} required/></label><br/><br/><label>Ügy leírása *<textarea style={{...input,minHeight:120}} value={form.desc} onChange={e=>setForm({...form,desc:e.target.value})} required/></label><br/><br/><label>Bizonyíték (opcionális)<textarea style={{...input,minHeight:80}} placeholder="Link, leírás, stb." value={form.evidence} onChange={e=>setForm({...form,evidence:e.target.value})}/></label><br/><br/><button style={btn("#38bdf8")} type="submit">Panasz beküldése</button></form></div></div></div>;
  return <div style={card}><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12}}><h1>Ügyvédi részleg — Beérkezett kérelmek</h1><div style={{display:"flex",gap:8}}><button onClick={load} style={btn("#991b1b")}>↻ Frissítés</button><button onClick={()=>setView("home")} style={btn("#991b1b")}>Kilépés</button></div></div><p>Összesen: {list.length} kérelem {loading&&"— betöltés..."}</p>{error&&<div style={{background:"#7f1d1d",padding:14,borderRadius:10}}>{error}</div>}<div style={{display:"flex",gap:8,flexWrap:"wrap"}}>{["Összes",...STATUSES].map(s=><button key={s} onClick={()=>setFilter(s)} style={{...btn(filter===s?"#eab308":"#991b1b"),color:filter===s?"#111":"#fff",padding:"8px 14px"}}>{s}</button>)}</div><br/>{filtered.length===0?<p style={{color:"#fecaca"}}>Még nincs beérkezett kérelem.</p>:filtered.map(c=><div key={c.id} style={{background:"#ffffff",color:"#111827",borderRadius:14,marginBottom:12,overflow:"hidden",boxShadow:"0 4px 14px rgba(0,0,0,0.25)"}}><div style={{background:"#7f1d1d",color:"#ffffff",padding:"14px 18px",display:"flex",justifyContent:"space-between",gap:12,flexWrap:"wrap",alignItems:"center"}}><b>{c.name} — {c.phone}</b><span style={{background:colors[c.status],color:"#111",padding:"4px 10px",borderRadius:20,fontSize:13,fontWeight:700}}>{c.status}</span></div><div style={{padding:18}}><p style={{color:"#6b7280",fontSize:13,marginTop:0}}>{c.createdAt}</p><p><b>Ügy:</b> {c.desc}</p>{c.evidence&&<p><b>Bizonyíték:</b> {c.evidence}</p>}<div style={{display:"flex",gap:10,alignItems:"center",flexWrap:"wrap",marginTop:12}}><label>Státusz módosítása: <select value={c.status} onChange={e=>setStatus(c.id,e.target.value)} style={{...input,width:"auto",display:"inline-block"}}>{STATUSES.map(s=><option key={s}>{s}</option>)}</select></label><button onClick={()=>{setDeleteId(c.id);setDeleteCode("");setDeleteError("");}} style={{background:"#7f1d1d",color:"#fff",border:0,padding:"10px 14px",borderRadius:10,fontWeight:700,cursor:"pointer"}}>🗑️ Végleges törlés</button></div>
      {deleteId===c.id&&<div style={{background:"#450a0a",border:"1px solid #ef4444",padding:14,borderRadius:10,marginTop:12}}><b style={{color:"#fca5a5"}}>⚠️ Végleges törlés — ez nem visszavonható!</b><p style={{color:"#fecaca",fontSize:14,margin:"8px 0"}}>A kérelem végleges törléséhez írd be a törlési kódot:</p><input type="password" placeholder="Törlési kód" value={deleteCode} onChange={e=>setDeleteCode(e.target.value)} style={input}/>{deleteError&&<p style={{color:"#fca5a5"}}>{deleteError}</p>}<div style={{display:"flex",gap:8,marginTop:10}}><button onClick={confirmDelete} disabled={deleting} style={{background:"#ef4444",color:"#fff",border:0,padding:"10px 16px",borderRadius:10,fontWeight:700,cursor:"pointer"}}>{deleting?"Törlés...":"Véglegesen törlöm"}</button><button onClick={()=>{setDeleteId(null);setDeleteCode("");setDeleteError("");}} style={{background:"#991b1b",color:"#fff",border:0,padding:"10px 16px",borderRadius:10,cursor:"pointer"}}>Mégse</button></div></div>}
      </div></div>)}</div>;
}
