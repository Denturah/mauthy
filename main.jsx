import { useState, useEffect } from "react";

// ── PERSISTENT STATE HOOK ─────────────────────────────────────────────────────
function usePersisted(key, defaultValue) {
  const [state, setState] = useState(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : defaultValue;
    } catch { return defaultValue; }
  });
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(state)); }
    catch {}
  }, [key, state]);
  return [state, setState];
}

// ── SESSION BLOCKS ────────────────────────────────────────────────────────────
const INITIAL_GROUPS = [
  { id:1, name:"Block 1", dates:"26/03 · 02/04 · 09/04 · 16/04/2026", color:"#22d3ee", bg:"rgba(34,211,238,0.12)", facilitators:["ADMLS Ukaobasi Alex","MLS Maryam Bukhari","MLS D. A. Albert","MLS Sakina Haliru A."], interns:["MLS Aisha Jamilu A.","MLS Joseph Blessing","MLS Joshua Jibril","MLS Ibrahim Harisu","MLS Dansabo N. A.","MLS John Godman A.","MLS Yakubu Surajo","MLS Manger M. K.","MLS Gihya Yibe","MLS Benjamin V. O.","MLS Onu Ogoma R.","MLS Ahmed Musa","MLS Hamidu Alex M.","MLS Miracle I.","MLS Lamiri Ayuba Y.","MLS Maigari J."] },
  { id:2, name:"Block 2", dates:"23/04 · 30/04 · 07/05 · 14/05/2026", color:"#a78bfa", bg:"rgba(167,139,250,0.12)", facilitators:["Dr. Isa'ac F. M.","MLS Seleem Badmus","MLS Umar Bello","MLS Hauwa Malabu"], interns:["MLS Solomon M.","MLS Ishaku Tilson","MLS Umaru D. F.","MLS Nurudeen S.","MLS Anyebe S. I.","MLS Babale Mercy","MLS Ishaku M. Y.","MLS Mustapha H. M.","MLS Elisha Akila","MLS Japhet Cynthia","MLS Muhammad A. U.","MLS Umeifedi O. G.","MLS Moses B. Z.","MLS Musa E.","MLS Grace I.","MLS Gabriel S. C."] },
  { id:3, name:"Block 3", dates:"21/05 · 04/06 · 11/06 · 18/06/2026", color:"#34d399", bg:"rgba(52,211,153,0.12)", facilitators:["MLS James Jantiku","MLS Omonefe Shitu","MLS Ezekiel D. G.","MLS Assumpta I. N."], interns:["MLS Omahi N. A.","MLS Ijabani B. G.","MLS Adams G. H.","MLS Mapida M. W.","MLS Akilu M. M.","MLS Nweke Ruth C.","MLS Muhammad S. B.","MLS Mamman B.","MLS Paul Emmanuel","MLS Ukaobasi S. E.","MLS Nafisat Yakubu","MLS Tasha E. U.","MLS Aisha Jamilu A.","MLS Joseph Blessing","MLS Joshua Jibril","MLS Ibrahim Harisu"] },
  { id:4, name:"Block 4", dates:"25/06 · 02/07 · 09/07 · 16/07/2026", color:"#fb923c", bg:"rgba(251,146,60,0.12)", facilitators:["MLS Sa'adatu Tukur","MLS Nathan Da'ayah","MLS Nwafor C.","MLS Barakat M."], interns:["MLS Dansabo N. A.","MLS John Godman A.","MLS Yakubu Surajo","MLS Manger M. K.","MLS Gihya Yibe","MLS Benjamin V. O.","MLS Onu Ogoma R.","MLS Ahmed Musa","MLS Hamidu Alex M.","MLS Miracle I.","MLS Lamiri Ayuba Y.","MLS Maigari J.","MLS Solomon M.","MLS Ishaku Tilson","MLS Umaru D. F.","MLS Nurudeen S."] },
  { id:5, name:"Block 5", dates:"23/07 · 30/07 · 06/08 · 13/08/2026", color:"#f472b6", bg:"rgba(244,114,182,0.12)", facilitators:["MLS Blessing Vasira","MLS Abdulkareem S.","MLS Daniel Kunkur","MLS Jennifer M."], interns:["MLS Anyebe S. I.","MLS Babale Mercy","MLS Ishaku M. Y.","MLS Mustapha H. M.","MLS Elisha Akila","MLS Japhet Cynthia","MLS Muhammad A. U.","MLS Umeifedi O. G.","MLS Moses B. Z.","MLS Musa E.","MLS Grace I.","MLS Gabriel S. C.","MLS Omahi N. A.","MLS Ijabani B. G.","MLS Adams G. H.","MLS Mapida M. W."] },
  { id:6, name:"Block 6", dates:"20/08 · 27/08 · 03/09 · 10/09/2026", color:"#facc15", bg:"rgba(250,204,21,0.1)", facilitators:["MLS James Jantiku","MLS Omonefe Shitu","MLS Ezekiel D. G.","MLS Hafsat A."], interns:["MLS Akilu M. M.","MLS Nweke Ruth C.","MLS Muhammad S. B.","MLS Mamman B.","MLS Paul Emmanuel","MLS Ukaobasi S. E.","MLS Nafisat Yakubu","MLS Tasha E. U.","MLS Aisha Jamilu A.","MLS Joseph Blessing","MLS Joshua Jibril","MLS Ibrahim Harisu","MLS Dansabo N. A.","MLS John Godman A.","MLS Yakubu Surajo","MLS Manger M. K."] },
  { id:7, name:"Block 7", dates:"17/09 · 24/09 · 08/10 · 15/10/2026", color:"#38bdf8", bg:"rgba(56,189,248,0.1)", facilitators:["MLS Sa'adatu Tukur","MLS Nathan Da'ayah","MLS Nwafor C.","MLS Barakat M."], interns:["MLS Gihya Yibe","MLS Benjamin V. O.","MLS Onu Ogoma R.","MLS Ahmed Musa","MLS Hamidu Alex M.","MLS Miracle I.","MLS Lamiri Ayuba Y.","MLS Maigari J.","MLS Solomon M.","MLS Ishaku Tilson","MLS Umaru D. F.","MLS Nurudeen S.","MLS Anyebe S. I.","MLS Babale Mercy","MLS Ishaku M. Y.","MLS Mustapha H. M."] },
  { id:8, name:"Block 8", dates:"22/10 · 29/10 · 05/11 · 12/11/2026", color:"#4ade80", bg:"rgba(74,222,128,0.1)", facilitators:["MLS Blessing Vasira","MLS Sahabo Ameer","MLS Daniel Kunkur","MLS Franka Festus"], interns:["MLS Elisha Akila","MLS Japhet Cynthia","MLS Muhammad A. U.","MLS Umeifedi O. G.","MLS Moses B. Z.","MLS Musa E.","MLS Grace I.","MLS Gabriel S. C.","MLS Omahi N. A.","MLS Ijabani B. G.","MLS Adams G. H.","MLS Mapida M. W.","MLS Akilu M. M.","MLS Nweke Ruth C.","MLS Muhammad S. B.","MLS Mamman B."] },
  { id:9, name:"Block 9", dates:"19/11 · 26/11 · 03/12 · 10/12/2026", color:"#c084fc", bg:"rgba(192,132,252,0.1)", facilitators:["ADMLS Ukaobasi Alex","MLS Maryam Bukhari","MLS D. A. Albert","MLS Sakina Haliru A."], interns:["MLS Paul Emmanuel","MLS Ukaobasi S. E.","MLS Nafisat Yakubu","MLS Tasha E. U."] },
];

const CRITERIA = [
  "Communication Skill","Mastery of Subject","Power Point Arrangement",
  "Adherence To Guidelines","Personal Comportment","Contribution To Knowledge",
  "Time Management","Citations & References","Ability To Answer Questions",
];

const ADMIN_CREDS = { email:"admin@mauth.org", password:"admin1234" };

// ── HELPERS ───────────────────────────────────────────────────────────────────
const avg = (arr) => arr.length ? (arr.reduce((a,b)=>a+b,0)/arr.length).toFixed(1) : null;
const fmtDate = (iso) => new Date(iso).toLocaleString("en-GB",{day:"2-digit",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"});
const genCode = () => Math.floor(100000+Math.random()*900000).toString();
const cleanName = (n) => n.replace(/^(ADMLS|MLS|DR\.?)\s+/i,"").trim();
const gradeInfo = (s) => {
  if (!s && s!==0) return { label:"—", color:"#64748b", bg:"rgba(100,116,139,0.1)" };
  const n = parseFloat(s);
  if (n>=9) return { label:"Excellent", color:"#34d399", bg:"rgba(52,211,153,0.12)" };
  if (n>=7) return { label:"Good",      color:"#22d3ee", bg:"rgba(34,211,238,0.12)" };
  if (n>=5) return { label:"Fair",      color:"#fbbf24", bg:"rgba(251,191,36,0.12)"  };
  return           { label:"Poor",      color:"#f87171", bg:"rgba(248,113,113,0.12)" };
};
const groupOf = (groups,gid) => groups.find(g=>g.id===gid);

// ── CSS ───────────────────────────────────────────────────────────────────────
const css = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@600;700;900&family=Manrope:wght@300;400;500;600;700&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
:root{--bg:#060b16;--s1:rgba(255,255,255,0.04);--bd:rgba(255,255,255,0.09);--ac:#22d3ee;--ac2:#a78bfa;--tx:#eef2f8;--mu:#556070;--ff:'Fraunces',serif;--fb:'Manrope',sans-serif;}
body{font-family:var(--fb);background:var(--bg);color:var(--tx);min-height:100vh;}
.app{min-height:100vh;background:radial-gradient(ellipse 70% 50% at 0% 10%,#0b1f3a,transparent),radial-gradient(ellipse 60% 40% at 100% 90%,#120a2e,transparent),var(--bg);}
.hdr{padding:1rem 2.5rem;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--bd);position:sticky;top:0;z-index:200;background:rgba(6,11,22,0.92);backdrop-filter:blur(18px);}
.hdr-brand{display:flex;align-items:center;gap:.8rem;}
.hdr-icon{width:38px;height:38px;border-radius:10px;background:linear-gradient(135deg,var(--ac),var(--ac2));display:flex;align-items:center;justify-content:center;font-size:1rem;box-shadow:0 0 16px rgba(34,211,238,.3);}
.hdr-title{font-family:var(--ff);font-size:1.2rem;color:var(--tx);}
.hdr-sub{font-size:.67rem;color:var(--mu);text-transform:uppercase;letter-spacing:.12em;}
.chip{display:flex;align-items:center;gap:.5rem;padding:.4rem .9rem;background:var(--s1);border:1px solid var(--bd);border-radius:40px;font-size:.8rem;cursor:pointer;transition:all .2s;}
.chip:hover{border-color:rgba(248,113,113,.4);}
.chip-red{color:#f87171;}
.auth-wrap{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:2rem;}
.auth-card{width:100%;max-width:430px;background:rgba(255,255,255,.035);border:1px solid var(--bd);border-radius:26px;padding:2.6rem 2.4rem;backdrop-filter:blur(20px);box-shadow:0 50px 100px rgba(0,0,0,.5);animation:rise .5s cubic-bezier(.16,1,.3,1);}
@keyframes rise{from{opacity:0;transform:translateY(22px);}to{opacity:1;transform:translateY(0);}}
.auth-badge{width:56px;height:56px;border-radius:16px;margin-bottom:1.4rem;background:linear-gradient(135deg,var(--ac),var(--ac2));display:flex;align-items:center;justify-content:center;font-size:1.6rem;}
.auth-h{font-family:var(--ff);font-size:2rem;color:var(--tx);margin-bottom:.3rem;line-height:1.1;}
.auth-p{color:var(--mu);font-size:.86rem;margin-bottom:1.8rem;}
.steps{display:flex;align-items:center;gap:.5rem;margin-bottom:1.8rem;}
.step{display:flex;align-items:center;gap:.4rem;font-size:.78rem;}
.step-dot{width:24px;height:24px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:.7rem;font-weight:700;border:1.5px solid var(--bd);color:var(--mu);}
.step.active .step-dot{background:var(--ac);border-color:var(--ac);color:#000;}
.step.done .step-dot{background:rgba(52,211,153,.2);border-color:#34d399;color:#34d399;}
.step-label{color:var(--mu);}.step.active .step-label,.step.done .step-label{color:var(--tx);}
.step-line{flex:1;height:1px;background:var(--bd);}
.field{margin-bottom:1rem;}
.field label{display:block;font-size:.72rem;color:var(--mu);margin-bottom:.4rem;text-transform:uppercase;letter-spacing:.09em;}
.field input,.field select{width:100%;padding:.72rem .95rem;background:rgba(255,255,255,.06);border:1px solid var(--bd);border-radius:10px;color:var(--tx);font-family:var(--fb);font-size:.9rem;outline:none;transition:border-color .2s;}
.field input:focus,.field select:focus{border-color:var(--ac);}
.field select option{background:#1e293b;}
.btn-main{width:100%;padding:.82rem;border:none;border-radius:10px;background:linear-gradient(135deg,#06b6d4,#8b5cf6);color:white;font-family:var(--fb);font-size:.92rem;font-weight:600;cursor:pointer;transition:all .2s;box-shadow:0 4px 18px rgba(34,211,238,.22);margin-top:.3rem;}
.btn-main:hover{transform:translateY(-1px);}
.err{color:#f87171;font-size:.82rem;margin-top:.6rem;text-align:center;}
.hint{color:var(--mu);font-size:.74rem;margin-top:.5rem;text-align:center;}
.link-btn{background:none;border:none;color:var(--ac);font-family:var(--fb);font-size:.83rem;cursor:pointer;text-decoration:underline;margin-top:.8rem;display:block;text-align:center;}
.verify-notice{background:rgba(34,211,238,.07);border:1px solid rgba(34,211,238,.2);border-radius:10px;padding:.9rem 1rem;font-size:.82rem;color:var(--ac);margin:.8rem 0;line-height:1.5;}
.demo-code{background:rgba(251,191,36,.1);border:1px solid rgba(251,191,36,.25);border-radius:9px;padding:.7rem 1rem;font-size:.85rem;color:#fbbf24;margin-bottom:.8rem;text-align:center;letter-spacing:.15em;font-weight:700;}
.grade-legend{display:flex;gap:.5rem;flex-wrap:wrap;margin-bottom:1.4rem;}
.gl-chip{display:flex;align-items:center;gap:.4rem;padding:.32rem .75rem;border-radius:8px;font-size:.77rem;font-weight:500;border:1px solid var(--bd);background:var(--s1);}
.gl-dot{width:7px;height:7px;border-radius:50%;}
.main{padding:2rem 2.5rem;max-width:1400px;margin:0 auto;}
.pg-h{font-family:var(--ff);font-size:1.8rem;color:var(--tx);margin-bottom:.3rem;}
.pg-s{color:var(--mu);font-size:.85rem;margin-bottom:1.8rem;}
.gfilter{display:flex;gap:.5rem;flex-wrap:wrap;margin-bottom:1.5rem;}
.gftab{padding:.42rem .9rem;border-radius:8px;border:1px solid var(--bd);background:transparent;color:var(--mu);font-family:var(--fb);font-size:.78rem;cursor:pointer;transition:all .2s;}
.gftab:hover{color:var(--tx);}
.block-section{margin-bottom:2.2rem;}
.block-hdr{display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:.9rem;flex-wrap:wrap;gap:.5rem;}
.block-left{display:flex;gap:.7rem;}
.block-dot{width:10px;height:10px;border-radius:50%;flex-shrink:0;margin-top:5px;}
.block-name{font-family:var(--ff);font-size:1.1rem;color:var(--tx);}
.block-dates{font-size:.73rem;color:var(--mu);margin-top:.15rem;}
.block-fac{font-size:.71rem;color:var(--mu);font-style:italic;max-width:340px;text-align:right;}
.block-count{font-size:.71rem;color:var(--mu);background:var(--s1);border:1px solid var(--bd);border-radius:20px;padding:.18rem .55rem;display:inline-block;margin-top:.3rem;}
.igrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(195px,1fr));gap:.75rem;}
.icard{background:var(--s1);border:1px solid var(--bd);border-radius:14px;padding:1.05rem;cursor:pointer;transition:all .22s;position:relative;overflow:hidden;}
.icard:hover:not(.assessed){transform:translateY(-3px);box-shadow:0 14px 36px rgba(0,0,0,.3);}
.icard.assessed{opacity:.55;cursor:default;}
.iav{width:36px;height:36px;border-radius:9px;margin-bottom:.7rem;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:.85rem;color:white;}
.iname{font-weight:600;font-size:.81rem;color:var(--tx);margin-bottom:.28rem;line-height:1.3;}
.ibadge{font-size:.68rem;padding:.18rem .48rem;border-radius:20px;display:inline-flex;align-items:center;gap:.25rem;}
.ibadge.done{background:rgba(52,211,153,.12);color:#34d399;}
.ibadge.pend{background:rgba(34,211,238,.1);color:var(--ac);}
.fcard{background:var(--s1);border:1px solid var(--bd);border-radius:20px;padding:2rem;max-width:680px;animation:rise .3s ease;}
.fhead{display:flex;align-items:center;gap:.9rem;margin-bottom:.4rem;}
.fav{width:46px;height:46px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:1.1rem;font-weight:700;color:white;}
.fname{font-family:var(--ff);font-size:1.2rem;color:var(--tx);}
.fgrp{font-size:.71rem;padding:.18rem .52rem;border-radius:20px;display:inline-block;margin-top:.22rem;}
.fdates{font-size:.7rem;color:var(--mu);margin-top:.12rem;}
.fmeta{font-size:.73rem;color:var(--mu);margin-bottom:1rem;margin-top:.35rem;}
.grade-scale{display:flex;gap:.5rem;flex-wrap:wrap;margin-bottom:1.2rem;padding:.75rem;background:rgba(255,255,255,.03);border:1px solid var(--bd);border-radius:10px;}
.gs-item{font-size:.74rem;color:var(--mu);display:flex;align-items:center;gap:.3rem;}
.crow{display:flex;align-items:center;padding:.78rem 0;border-bottom:1px solid rgba(255,255,255,.05);gap:.6rem;flex-wrap:wrap;}
.crow:last-of-type{border-bottom:none;}
.clbl{font-size:.84rem;color:#cbd5e1;flex:1;min-width:130px;}
.sbtns{display:flex;gap:.18rem;flex-wrap:wrap;justify-content:flex-end;}
.sbtn{width:28px;height:28px;border-radius:6px;border:1px solid var(--bd);background:rgba(255,255,255,.04);color:var(--mu);font-size:.73rem;font-weight:600;cursor:pointer;transition:all .13s;display:flex;align-items:center;justify-content:center;}
.sbtn:hover{border-color:var(--ac);color:var(--ac);}
.sbtn.on{border-color:transparent;color:white;}
.crow-grade{font-size:.71rem;font-weight:600;min-width:58px;text-align:right;}
.ffoot{display:flex;gap:.7rem;margin-top:1.4rem;}
.btn-ghost{padding:.68rem 1.2rem;border-radius:9px;border:1px solid var(--bd);background:transparent;color:var(--mu);font-family:var(--fb);font-size:.84rem;cursor:pointer;transition:all .2s;}
.btn-ghost:hover{color:var(--tx);}
.btn-sub{flex:1;padding:.74rem;border-radius:9px;border:none;background:linear-gradient(135deg,#06b6d4,#8b5cf6);color:white;font-family:var(--fb);font-size:.88rem;font-weight:600;cursor:pointer;transition:all .2s;}
.btn-sub:hover:not(:disabled){transform:translateY(-1px);}
.btn-sub:disabled{opacity:.35;cursor:not-allowed;}
.sgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:.75rem;margin-bottom:1.8rem;}
.sbox{background:var(--s1);border:1px solid var(--bd);border-radius:13px;padding:1rem;}
.slbl{font-size:.68rem;color:var(--mu);text-transform:uppercase;letter-spacing:.09em;margin-bottom:.3rem;}
.sval{font-family:var(--ff);font-size:1.85rem;color:var(--tx);line-height:1;}
.snote{font-size:.7rem;color:var(--ac2);margin-top:.2rem;}
.atabs{display:flex;gap:.5rem;margin-bottom:1.5rem;flex-wrap:wrap;}
.atab{padding:.48rem 1rem;border-radius:8px;border:1px solid var(--bd);background:transparent;color:var(--mu);font-family:var(--fb);font-size:.8rem;cursor:pointer;transition:all .2s;}
.atab.on{background:rgba(34,211,238,.14);border-color:var(--ac);color:var(--ac);font-weight:600;}
.bscgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:.9rem;margin-bottom:2rem;}
.bsc{background:var(--s1);border:1px solid var(--bd);border-radius:15px;padding:1.2rem;position:relative;}
.bsc-top{display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:.5rem;}
.bsc-name{font-family:var(--ff);font-size:1rem;color:var(--tx);}
.bsc-dates{font-size:.7rem;color:var(--mu);margin-top:.12rem;}
.bsc-count{font-size:.7rem;color:var(--mu);margin-top:.1rem;}
.bsc-right{text-align:right;}
.bsc-avg{font-family:var(--ff);font-size:1.5rem;}
.bsc-grade{font-size:.72rem;font-weight:600;}
.bsc-bar{height:3px;background:rgba(255,255,255,.07);border-radius:4px;margin:.65rem 0;overflow:hidden;}
.bsc-fill{height:100%;border-radius:4px;transition:width .5s ease;}
.bsc-fac{font-size:.7rem;color:var(--mu);}
.bsc-fac span{color:#94a3b8;}
.tbar{display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;flex-wrap:wrap;gap:.7rem;}
.srch{padding:.52rem .9rem;background:var(--s1);border:1px solid var(--bd);border-radius:9px;color:var(--tx);font-family:var(--fb);font-size:.84rem;outline:none;width:195px;transition:border-color .2s;}
.srch:focus{border-color:var(--ac);}
.ebtns{display:flex;gap:.5rem;}
.ebtn{padding:.5rem .9rem;border-radius:9px;border:1px solid var(--bd);background:var(--s1);color:var(--tx);font-family:var(--fb);font-size:.78rem;cursor:pointer;transition:all .2s;display:flex;align-items:center;gap:.4rem;}
.ebtn:hover{border-color:var(--ac);color:var(--ac);}
.twrap{background:var(--s1);border:1px solid var(--bd);border-radius:16px;overflow-x:auto;}
table{width:100%;border-collapse:collapse;min-width:580px;}
th{text-align:left;padding:.78rem 1rem;font-size:.68rem;color:var(--mu);text-transform:uppercase;letter-spacing:.09em;border-bottom:1px solid var(--bd);white-space:nowrap;}
td{padding:.8rem 1rem;border-bottom:1px solid rgba(255,255,255,.04);font-size:.82rem;color:#cbd5e1;}
tr:last-child td{border-bottom:none;}
tr:hover td{background:rgba(255,255,255,.02);}
.schip{display:inline-block;padding:.22rem .58rem;border-radius:20px;font-size:.77rem;font-weight:600;}
.xbtn{background:transparent;border:1px solid var(--bd);color:var(--mu);border-radius:7px;padding:.22rem .58rem;font-size:.71rem;cursor:pointer;transition:all .15s;margin-right:.3rem;}
.xbtn:hover{border-color:var(--ac);color:var(--ac);}
.xbtn.del:hover{border-color:#f87171;color:#f87171;}
.drow td{background:rgba(34,211,238,.03)!important;}
.cwrap{display:flex;flex-wrap:wrap;gap:.38rem;padding:.42rem 0 .3rem;}
.cchip{background:rgba(255,255,255,.05);border:1px solid var(--bd);border-radius:7px;padding:.26rem .58rem;font-size:.72rem;color:var(--mu);}
.cchip b{margin-left:.22rem;font-weight:600;}
.alog{margin-top:.5rem;}
.arow{display:flex;align-items:center;gap:.6rem;padding:.35rem 0;font-size:.76rem;border-bottom:1px solid rgba(255,255,255,.04);flex-wrap:wrap;}
.arow:last-child{border-bottom:none;}
.aname{flex:1;color:#94a3b8;min-width:120px;}
.adate{font-size:.69rem;color:#475569;}
.nodata{text-align:center;padding:2.5rem;color:var(--mu);}
.gbadge{font-size:.69rem;padding:.17rem .48rem;border-radius:20px;font-weight:600;white-space:nowrap;}
.confirm-box{background:rgba(248,113,113,.07);border:1px solid rgba(248,113,113,.25);border-radius:12px;padding:1rem;margin-top:.8rem;}
.confirm-box p{font-size:.83rem;color:#fca5a5;margin-bottom:.8rem;line-height:1.5;}
.confirm-btns{display:flex;gap:.6rem;}
.btn-confirm-del{flex:1;padding:.6rem;border-radius:8px;border:none;background:#ef4444;color:white;font-family:var(--fb);font-size:.82rem;font-weight:600;cursor:pointer;}
.btn-confirm-cancel{flex:1;padding:.6rem;border-radius:8px;border:1px solid var(--bd);background:transparent;color:var(--mu);font-family:var(--fb);font-size:.82rem;cursor:pointer;}
.iprofile-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:1rem;}
.iprofile{background:var(--s1);border:1px solid var(--bd);border-radius:16px;padding:1.3rem;position:relative;overflow:hidden;}
.iprofile-top{display:flex;align-items:center;gap:.9rem;margin-bottom:1rem;}
.iprofile-av{width:44px;height:44px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:1rem;color:white;flex-shrink:0;}
.iprofile-name{font-weight:600;font-size:.88rem;color:var(--tx);line-height:1.3;}
.iprofile-block{font-size:.7rem;margin-top:.2rem;}
.iprofile-score{display:flex;align-items:center;justify-content:space-between;margin-bottom:.7rem;}
.iprofile-avg{font-family:var(--ff);font-size:1.8rem;}
.iprofile-grade{font-size:.78rem;font-weight:600;padding:.25rem .6rem;border-radius:8px;}
.iprofile-bar{height:4px;background:rgba(255,255,255,.07);border-radius:4px;margin-bottom:.7rem;overflow:hidden;}
.iprofile-fill{height:100%;border-radius:4px;}
.iprofile-criteria{display:flex;flex-wrap:wrap;gap:.35rem;}
.ipc{font-size:.7rem;padding:.2rem .5rem;border-radius:6px;background:rgba(255,255,255,.05);border:1px solid var(--bd);color:var(--mu);}
.ipc b{margin-left:.2rem;}
.iprofile-none{font-size:.78rem;color:var(--mu);font-style:italic;}
.mgmt-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;flex-wrap:wrap;gap:.7rem;}
.btn-add{padding:.55rem 1rem;border-radius:9px;border:1px solid rgba(34,211,238,.3);background:rgba(34,211,238,.08);color:var(--ac);font-family:var(--fb);font-size:.82rem;cursor:pointer;transition:all .2s;display:flex;align-items:center;gap:.4rem;}
.btn-add:hover{background:rgba(34,211,238,.15);}
.modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,.75);z-index:500;display:flex;align-items:center;justify-content:center;padding:1rem;}
.modal{background:#0f1829;border:1px solid var(--bd);border-radius:20px;padding:2rem;width:100%;max-width:420px;animation:rise .3s ease;}
.modal-h{font-family:var(--ff);font-size:1.3rem;color:var(--tx);margin-bottom:1.2rem;}
.modal-footer{display:flex;gap:.7rem;margin-top:1.2rem;}
.btn-cancel{flex:1;padding:.72rem;border-radius:9px;border:1px solid var(--bd);background:transparent;color:var(--mu);font-family:var(--fb);font-size:.88rem;cursor:pointer;}
.btn-save{flex:1;padding:.72rem;border-radius:9px;border:none;background:linear-gradient(135deg,#06b6d4,#8b5cf6);color:white;font-family:var(--fb);font-size:.88rem;font-weight:600;cursor:pointer;}
.alist{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:.8rem;}
.acard{background:var(--s1);border:1px solid var(--bd);border-radius:13px;padding:1rem;display:flex;align-items:center;gap:.8rem;}
.aav2{width:38px;height:38px;border-radius:10px;background:linear-gradient(135deg,#06b6d4,#8b5cf6);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:.88rem;color:white;flex-shrink:0;}
.ainfo{flex:1;min-width:0;}
.ainfo-name{font-weight:600;font-size:.84rem;color:var(--tx);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.ainfo-email{font-size:.72rem;color:var(--mu);}
.astatus{font-size:.67rem;padding:.17rem .46rem;border-radius:20px;white-space:nowrap;}
.astatus.v{background:rgba(52,211,153,.12);color:#34d399;}
.astatus.p{background:rgba(251,191,36,.1);color:#fbbf24;}
.toast{position:fixed;bottom:1.6rem;right:1.6rem;z-index:9999;background:rgba(52,211,153,.12);border:1px solid rgba(52,211,153,.28);color:#34d399;padding:.85rem 1.3rem;border-radius:11px;backdrop-filter:blur(12px);font-size:.85rem;font-weight:500;animation:rise .3s ease;}
.toast.err{background:rgba(248,113,113,.12);border-color:rgba(248,113,113,.28);color:#f87171;}
@media print{.hdr,.tbar,.xbtn,.chip,.atabs,.gfilter,.btn-add,.mgmt-header{display:none!important;}.app{background:white!important;}.main{padding:.8rem!important;}.twrap{border:1px solid #ddd!important;}table{font-size:10px!important;}th,td{color:#333!important;border-color:#eee!important;}.pg-h{color:#111!important;}.print-hdr{display:block!important;}}
.print-hdr{display:none;font-family:var(--ff);font-size:1.2rem;color:#111;margin-bottom:.8rem;}
`;

const GRADE_SCALE = [
  {r:"1–4", l:"Poor",      c:"#f87171"},
  {r:"5–6", l:"Fair",      c:"#fbbf24"},
  {r:"7–8", l:"Good",      c:"#22d3ee"},
  {r:"9–10",l:"Excellent", c:"#34d399"},
];

export default function App() {
  const [groups, setGroups] = usePersisted("mauth_groups", INITIAL_GROUPS);
  const [assessors, setAssessors] = usePersisted("mauth_assessors", [
    {id:1,name:"ADMLS Ukaobasi Alex",email:"ukaobasi@mauth.org",phone:"08011111111",verified:true,registeredAt:new Date(Date.now()-86400000*3).toISOString()},
    {id:2,name:"DDMLS John Bwala",   email:"bwala@mauth.org",   phone:"08022222222",verified:true,registeredAt:new Date(Date.now()-86400000*2).toISOString()},
    {id:3,name:"Dr. Isa'ac F. M.",   email:"isaac@mauth.org",   phone:"08033333333",verified:true,registeredAt:new Date(Date.now()-86400000).toISOString()},
  ]);
  const [scores, setScores] = usePersisted("mauth_scores", {});
  const [session, setSession] = usePersisted("mauth_session", null);
  const [toast, setToast] = useState({msg:"",type:"ok"});

  const [authMode, setAuthMode] = useState("login");
  const [regStep, setRegStep] = useState(1);
  const [regData, setRegData] = useState({name:"",email:"",phone:""});
  const [otpSent, setOtpSent] = useState("");
  const [otpEntered, setOtpEntered] = useState("");
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPhone, setLoginPhone] = useState("");
  const [loginErr, setLoginErr] = useState("");
  const [regErr, setRegErr] = useState("");

  const [selIntern, setSelIntern] = useState(null);
  const [draft, setDraft] = useState({});
  const [blockFilter, setBlockFilter] = useState(0);

  const [adminTab, setAdminTab] = useState("blocks");
  const [adminBlockFilter, setAdminBlockFilter] = useState(0);
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState(null);
  const [confirmDel, setConfirmDel] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editIntern, setEditIntern] = useState(null);
  const [internForm, setInternForm] = useState({name:"",groupId:""});

  const showToast = (msg,type="ok") => { setToast({msg,type}); setTimeout(()=>setToast({msg:"",type:"ok"}),3500); };

  // ── AUTH ──
  const handleRegister = () => {
    setRegErr("");
    if (!regData.name.trim()) { setRegErr("Please enter your full name."); return; }
    if (!regData.email.includes("@")) { setRegErr("Please enter a valid email."); return; }
    if (regData.phone.length<7) { setRegErr("Please enter a valid phone number."); return; }
    if (assessors.find(a=>a.email.toLowerCase()===regData.email.toLowerCase())) { setRegErr("Email already registered."); return; }
    setOtpSent(genCode()); setRegStep(2);
  };
  const handleVerify = () => {
    setRegErr("");
    if (otpEntered!==otpSent) { setRegErr("Incorrect code. Try again."); return; }
    setAssessors(prev=>[...prev,{id:Date.now(),name:regData.name.trim(),email:regData.email.trim(),phone:regData.phone.trim(),verified:true,registeredAt:new Date().toISOString()}]);
    setRegStep(3);
  };
  const handleLogin = () => {
    setLoginErr("");
    if (loginEmail===ADMIN_CREDS.email&&loginPhone===ADMIN_CREDS.password) { setSession({type:"admin"}); return; }
    const a=assessors.find(x=>x.email.toLowerCase()===loginEmail.toLowerCase());
    if (!a) { setLoginErr("Email not found. Please register first."); return; }
    if (!a.verified) { setLoginErr("Account not yet verified."); return; }
    if (a.phone!==loginPhone) { setLoginErr("Incorrect phone number."); return; }
    setSession({type:"assessor",id:a.id,name:a.name});
    setLoginEmail(""); setLoginPhone("");
  };
  const logout = () => { setSession(null);setSelIntern(null);setDraft({});setLoginEmail("");setLoginPhone("");setLoginErr("");setAuthMode("login");setRegStep(1);setRegData({name:"",email:"",phone:""});setOtpSent("");setOtpEntered("");setRegErr(""); };

  // ── INTERNS ──
  const allInterns = groups.flatMap(g=>g.interns.map((name,i)=>({id:`${g.id}-${i}`,name,groupId:g.id,groupName:g.name,groupDates:g.dates})));
  const hasAssessed=(iid,aid)=>!!scores[iid]?.[aid];
  const cumulativeAvg=(iid)=>{const all=scores[iid];if(!all)return null;return avg(Object.values(all).flatMap(e=>e.scores));};
  const criteriaAvgs=(iid)=>{const all=scores[iid];if(!all)return{};return Object.fromEntries(CRITERIA.map((c,i)=>{const vals=Object.values(all).map(e=>e.scores[i]).filter(v=>v!==undefined);return[c,vals.length?avg(vals):null];}));};
  const blockAvg=(gid)=>{const bi=allInterns.filter(i=>i.groupId===gid);const vals=bi.flatMap(i=>scores[i.id]?Object.values(scores[i.id]).flatMap(e=>e.scores):[]);return vals.length?avg(vals):null;};

  const submitAssessment=()=>{
    if(Object.keys(draft).length<CRITERIA.length)return;
    setScores(prev=>({...prev,[selIntern.id]:{...(prev[selIntern.id]||{}),[session.id]:{scores:CRITERIA.map((_,i)=>draft[i]),timestamp:new Date().toISOString(),assessorName:session.name}}}));
    showToast(`✓ Assessment submitted for ${selIntern.name}`);
    setSelIntern(null);setDraft({});
  };

  // ── DELETE ──
  const deleteResponse=(internId,assessorId)=>{
    setScores(prev=>{
      const u={...prev};
      if(assessorId){const s={...u[internId]};delete s[assessorId];if(Object.keys(s).length===0)delete u[internId];else u[internId]=s;}
      else{delete u[internId];}
      return u;
    });
    setConfirmDel(null);
    showToast("🗑 Deleted successfully");
  };

  // ── INTERN MGMT ──
  const openAdd=()=>{setEditIntern(null);setInternForm({name:"",groupId:String(groups[0].id)});setShowModal(true);};
  const openEdit=(intern)=>{setEditIntern(intern);setInternForm({name:intern.name,groupId:String(intern.groupId)});setShowModal(true);};
  const saveIntern=()=>{
    if(!internForm.name.trim())return;
    const gid=parseInt(internForm.groupId);
    if(editIntern){
      const oldGid=editIntern.groupId;
      const oldIdx=parseInt(editIntern.id.split("-")[1]);
      setGroups(prev=>prev.map(g=>{
        if(g.id===oldGid&&g.id===gid){const ni=[...g.interns];ni[oldIdx]=internForm.name.trim();return{...g,interns:ni};}
        if(g.id===oldGid&&g.id!==gid){return{...g,interns:g.interns.filter((_,i)=>i!==oldIdx)};}
        if(g.id!==oldGid&&g.id===gid){return{...g,interns:[...g.interns,internForm.name.trim()]};}
        return g;
      }));
      showToast("✓ Intern updated");
    } else {
      setGroups(prev=>prev.map(g=>g.id===gid?{...g,interns:[...g.interns,internForm.name.trim()]}:g));
      showToast("✓ Intern added");
    }
    setShowModal(false);
  };
  const removeIntern=(intern)=>{
    const idx=parseInt(intern.id.split("-")[1]);
    setGroups(prev=>prev.map(g=>g.id!==intern.groupId?g:{...g,interns:g.interns.filter((_,i)=>i!==idx)}));
    setScores(prev=>{const u={...prev};delete u[intern.id];return u;});
    showToast("🗑 Intern removed");
  };

  const exportCSV=()=>{
    const rows=[["Block","Dates","Intern","Assessments","Cumulative Avg","Grade",...CRITERIA]];
    groups.forEach(g=>{allInterns.filter(i=>i.groupId===g.id).forEach(intern=>{
      const ca=cumulativeAvg(intern.id);const gi=gradeInfo(ca);const cAvgs=criteriaAvgs(intern.id);
      const cnt=scores[intern.id]?Object.keys(scores[intern.id]).length:0;
      rows.push([g.name,g.dates,intern.name,cnt,ca??'—',gi.label,...CRITERIA.map(c=>cAvgs[c]??'—')]);
    });});
    const csv=rows.map(r=>r.map(v=>`"${v}"`).join(",")).join("\n");
    const blob=new Blob([csv],{type:"text/csv"});const url=URL.createObjectURL(blob);
    const a=document.createElement("a");a.href=url;a.download=`mauth-assessment-${new Date().toISOString().slice(0,10)}.csv`;a.click();
    URL.revokeObjectURL(url);showToast("✓ CSV exported");
  };

  const totalDone=Object.values(scores).reduce((s,v)=>s+Object.keys(v).length,0);
  const verifiedAssessors=assessors.filter(a=>a.verified);
  const filteredInterns=allInterns.filter(i=>i.name.toLowerCase().includes(search.toLowerCase())&&(adminBlockFilter===0||i.groupId===adminBlockFilter));

  // ── LOGIN ──
  if(!session) return (
    <>
      <style>{css}</style>
      <div className="app">
        <div className="auth-wrap">
          <div className="auth-card">
            <div className="auth-badge">🏥</div>
            {authMode==="login"&&(
              <>
                <div className="auth-h">MAUTH Portal</div>
                <div className="auth-p">MLS Intern Assessment · Medical Laboratory Services</div>
                <div className="field"><label>Email Address</label><input type="email" placeholder="your@email.com" value={loginEmail} onChange={e=>setLoginEmail(e.target.value)} onKeyDown={e=>e.key==="Enter"&&handleLogin()}/></div>
                <div className="field"><label>Phone Number (Password)</label><input type="password" placeholder="Your registered phone number" value={loginPhone} onChange={e=>setLoginPhone(e.target.value)} onKeyDown={e=>e.key==="Enter"&&handleLogin()}/></div>
                {loginErr&&<div className="err">{loginErr}</div>}
                <button className="btn-main" onClick={handleLogin}>Sign In →</button>
                <div className="hint">Admin: admin@mauth.org / admin1234</div>
                <button className="link-btn" onClick={()=>{setAuthMode("register");setRegStep(1);setRegErr("");}}>Don't have an account? Register here</button>
              </>
            )}
            {authMode==="register"&&regStep===1&&(
              <>
                <div className="auth-h">Register</div>
                <div className="auth-p">Create your assessor account</div>
                <div className="steps"><div className="step active"><div className="step-dot">1</div><div className="step-label">Details</div></div><div className="step-line"/><div className="step"><div className="step-dot">2</div><div className="step-label">Verify</div></div><div className="step-line"/><div className="step"><div className="step-dot">3</div><div className="step-label">Done</div></div></div>
                <div className="field"><label>Full Name / Title</label><input placeholder="e.g. MLS John Doe" value={regData.name} onChange={e=>setRegData(p=>({...p,name:e.target.value}))}/></div>
                <div className="field"><label>Email Address</label><input type="email" placeholder="your@email.com" value={regData.email} onChange={e=>setRegData(p=>({...p,email:e.target.value}))}/></div>
                <div className="field"><label>Phone Number <span style={{color:"#fb923c",fontSize:".7rem"}}>(becomes your password)</span></label><input type="tel" placeholder="e.g. 08012345678" value={regData.phone} onChange={e=>setRegData(p=>({...p,phone:e.target.value}))}/></div>
                {regErr&&<div className="err">{regErr}</div>}
                <button className="btn-main" onClick={handleRegister}>Send Verification Code →</button>
                <button className="link-btn" onClick={()=>setAuthMode("login")}>Already registered? Sign in</button>
              </>
            )}
            {authMode==="register"&&regStep===2&&(
              <>
                <div className="auth-h">Verify Email</div>
                <div className="auth-p">Enter the 6-digit code sent to your email</div>
                <div className="steps"><div className="step done"><div className="step-dot">✓</div><div className="step-label">Details</div></div><div className="step-line"/><div className="step active"><div className="step-dot">2</div><div className="step-label">Verify</div></div><div className="step-line"/><div className="step"><div className="step-dot">3</div><div className="step-label">Done</div></div></div>
                <div className="verify-notice">📧 Code sent to <strong>{regData.email}</strong><br/><span style={{fontSize:".75rem",opacity:.7}}>Demo mode — code shown below</span></div>
                <div className="demo-code">Demo Code: {otpSent}</div>
                <div className="field"><label>Verification Code</label><input placeholder="6-digit code" value={otpEntered} onChange={e=>setOtpEntered(e.target.value)} maxLength={6} style={{letterSpacing:".2em",fontSize:"1.1rem",textAlign:"center"}}/></div>
                {regErr&&<div className="err">{regErr}</div>}
                <button className="btn-main" onClick={handleVerify}>Verify & Complete →</button>
                <button className="link-btn" onClick={()=>{setRegStep(1);setOtpEntered("");setRegErr("");}}>← Back</button>
              </>
            )}
            {authMode==="register"&&regStep===3&&(
              <div style={{textAlign:"center",padding:"1rem 0 1.5rem"}}>
                <div style={{fontSize:"3rem",marginBottom:"1rem"}}>🎉</div>
                <div className="auth-h" style={{fontSize:"1.6rem"}}>You're registered!</div>
                <div style={{color:"var(--mu)",fontSize:".86rem",marginTop:".5rem",lineHeight:1.6}}>Welcome, <strong style={{color:"var(--tx)"}}>{regData.name}</strong>.<br/>Sign in with your email and phone number.</div>
                <button className="btn-main" style={{marginTop:"1.5rem"}} onClick={()=>{setAuthMode("login");setRegStep(1);setRegData({name:"",email:"",phone:""});setOtpSent("");setOtpEntered("");}}>Go to Sign In →</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );

  // ── ASSESSOR ──
  if(session.type==="assessor"){
    const allScored=Object.keys(draft).length===CRITERIA.length;
    const now=new Date().toLocaleString("en-GB",{weekday:"long",day:"2-digit",month:"long",year:"numeric"});
    const visibleBlocks=blockFilter===0?groups:groups.filter(g=>g.id===blockFilter);
    return(
      <>
        <style>{css}</style>
        <div className="app">
          <div className="hdr">
            <div className="hdr-brand"><div className="hdr-icon">🏥</div><div><div className="hdr-title">MAUTH Assessment Portal</div><div className="hdr-sub">MLS Intern Evaluation · Yola</div></div></div>
            <div className="chip" onClick={logout}>👤 {session.name} &nbsp;·&nbsp; <span className="chip-red">Sign Out</span></div>
          </div>
          <div className="main">
            {!selIntern?(
              <>
                <div className="pg-h">Select Intern to Assess</div>
                <div className="pg-s">Interns grouped by session block. Tap any card to begin scoring.</div>
                <div className="grade-legend">
                  {GRADE_SCALE.map(g=><div key={g.l} className="gl-chip"><div className="gl-dot" style={{background:g.c}}/><span style={{color:g.c,fontWeight:600}}>{g.r}</span><span style={{color:"var(--mu)"}}> = {g.l}</span></div>)}
                </div>
                <div className="gfilter">
                  <button className={`gftab ${blockFilter===0?"on":""}`} style={blockFilter===0?{background:"rgba(255,255,255,.08)",color:"var(--tx)",borderColor:"rgba(255,255,255,.2)"}:{}} onClick={()=>setBlockFilter(0)}>All Blocks</button>
                  {groups.map(g=><button key={g.id} className={`gftab ${blockFilter===g.id?"on":""}`} style={blockFilter===g.id?{background:g.bg,borderColor:g.color,color:g.color}:{}} onClick={()=>setBlockFilter(g.id)}>{g.name}</button>)}
                </div>
                {visibleBlocks.map(g=>(
                  <div key={g.id} className="block-section">
                    <div className="block-hdr">
                      <div className="block-left"><div className="block-dot" style={{background:g.color}}/><div><div className="block-name">{g.name} <span className="block-count">{g.interns.length} interns</span></div><div className="block-dates">📅 {g.dates}</div></div></div>
                      <div className="block-fac">Facilitators: {g.facilitators.join(" · ")}</div>
                    </div>
                    <div className="igrid">
                      {allInterns.filter(i=>i.groupId===g.id).map(intern=>{
                        const done=hasAssessed(intern.id,session.id);
                        return(
                          <div key={intern.id} className={`icard ${done?"assessed":""}`} onClick={()=>!done&&setSelIntern(intern)}>
                            <div style={{position:"absolute",top:0,left:0,right:0,height:"3px",background:g.color,borderRadius:"14px 14px 0 0"}}/>
                            <div className="iav" style={{background:`linear-gradient(135deg,${g.color}99,${g.color}44)`}}>{cleanName(intern.name).charAt(0)}</div>
                            <div className="iname">{intern.name}</div>
                            <div className={`ibadge ${done?"done":"pend"}`}>{done?"✓ Assessed":"⊕ Pending"}</div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </>
            ):(
              <>
                <div className="pg-h" style={{marginBottom:"1.2rem"}}>Score Intern</div>
                <div className="fcard">
                  <div className="fhead">
                    <div className="fav" style={{background:`linear-gradient(135deg,${groupOf(groups,selIntern.groupId)?.color||"#22d3ee"},${groupOf(groups,selIntern.groupId)?.color||"#22d3ee"}77)`}}>{cleanName(selIntern.name).charAt(0)}</div>
                    <div><div className="fname">{selIntern.name}</div><div className="fgrp" style={{background:groupOf(groups,selIntern.groupId)?.bg,color:groupOf(groups,selIntern.groupId)?.color}}>{selIntern.groupName}</div><div className="fdates">📅 {selIntern.groupDates}</div></div>
                  </div>
                  <div className="fmeta">Assessor: {session.name} · {now}</div>
                  <div className="grade-scale">
                    {GRADE_SCALE.map(g=><div key={g.l} className="gs-item"><div style={{width:"7px",height:"7px",borderRadius:"50%",background:g.c,display:"inline-block",marginRight:"4px"}}/><b style={{color:g.c}}>{g.r}</b> = {g.l}</div>)}
                  </div>
                  {CRITERIA.map((c,i)=>{
                    const sel=draft[i];
                    const gi=sel?gradeInfo(sel):{label:"—",color:"var(--mu)"};
                    return(
                      <div key={i} className="crow">
                        <div className="clbl">{c}</div>
                        <div className="sbtns">
                          {[1,2,3,4,5,6,7,8,9,10].map(n=>{
                            const ng=gradeInfo(n);
                            return <button key={n} className={`sbtn ${sel===n?"on":""}`} style={sel===n?{background:`linear-gradient(135deg,${ng.color},${ng.color}88)`}:{}} onClick={()=>setDraft(p=>({...p,[i]:n}))}>{n}</button>;
                          })}
                        </div>
                        <div className="crow-grade" style={{color:gi.color}}>{gi.label}</div>
                      </div>
                    );
                  })}
                  <div className="ffoot">
                    <button className="btn-ghost" onClick={()=>{setSelIntern(null);setDraft({});}}>← Back</button>
                    <button className="btn-sub" disabled={!allScored} onClick={submitAssessment}>{allScored?"Submit Assessment ✓":`${CRITERIA.length-Object.keys(draft).length} remaining`}</button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
        {toast.msg&&<div className={`toast ${toast.type==="err"?"err":""}`}>{toast.msg}</div>}
      </>
    );
  }

  // ── ADMIN ──
  return(
    <>
      <style>{css}</style>
      <div className="app">
        <div className="hdr">
          <div className="hdr-brand"><div className="hdr-icon">🏥</div><div><div className="hdr-title">Admin — MAUTH Portal</div><div className="hdr-sub">Assessment Management · Yola</div></div></div>
          <div className="chip" onClick={logout}>🔐 Admin &nbsp;·&nbsp; <span className="chip-red">Sign Out</span></div>
        </div>
        <div className="main">
          <div className="print-hdr">MAUTH MLS Intern Assessment Report — {new Date().toLocaleDateString("en-GB",{day:"2-digit",month:"long",year:"numeric"})}</div>
          <div className="pg-h">Admin Dashboard</div>
          <div className="pg-s">Medical Laboratory Services · Modibbo Adama University Teaching Hospital, Yola · 26 Mar – 10 Dec 2026</div>

          <div className="grade-legend">
            {GRADE_SCALE.map(g=><div key={g.l} className="gl-chip"><div className="gl-dot" style={{background:g.c}}/><span style={{color:g.c,fontWeight:600}}>{g.r}</span><span style={{color:"var(--mu)"}}> = {g.l}</span></div>)}
          </div>

          <div className="sgrid">
            <div className="sbox"><div className="slbl">Total Interns</div><div className="sval">{allInterns.length}</div><div className="snote">across 9 blocks</div></div>
            <div className="sbox"><div className="slbl">Blocks</div><div className="sval">9</div><div className="snote">Mar – Dec 2026</div></div>
            <div className="sbox"><div className="slbl">Assessors</div><div className="sval">{verifiedAssessors.length}</div><div className="snote">{assessors.filter(a=>!a.verified).length} pending</div></div>
            <div className="sbox"><div className="slbl">Assessments</div><div className="sval">{totalDone}</div><div className="snote">submitted</div></div>
            <div className="sbox"><div className="slbl">Completion</div><div className="sval">{allInterns.length*verifiedAssessors.length>0?Math.round((totalDone/(allInterns.length*verifiedAssessors.length))*100):0}%</div><div className="snote">overall</div></div>
          </div>

          <div className="atabs">
            <button className={`atab ${adminTab==="blocks"?"on":""}`} onClick={()=>setAdminTab("blocks")}>📅 Block Overview</button>
            <button className={`atab ${adminTab==="scores"?"on":""}`} onClick={()=>setAdminTab("scores")}>📊 Individual Scores</button>
            <button className={`atab ${adminTab==="profiles"?"on":""}`} onClick={()=>setAdminTab("profiles")}>🪪 Intern Profiles</button>
            <button className={`atab ${adminTab==="interns"?"on":""}`} onClick={()=>setAdminTab("interns")}>✏️ Manage Interns</button>
            <button className={`atab ${adminTab==="assessors"?"on":""}`} onClick={()=>setAdminTab("assessors")}>👥 Assessors ({assessors.length})</button>
          </div>

          {/* BLOCK OVERVIEW */}
          {adminTab==="blocks"&&(
            <div className="bscgrid">
              {groups.map(g=>{
                const ba=blockAvg(g.id);const gi=gradeInfo(ba);
                const cnt=allInterns.filter(i=>i.groupId===g.id&&scores[i.id]).length;
                const pct=ba?Math.round((parseFloat(ba)/10)*100):0;
                return(
                  <div key={g.id} className="bsc" style={{borderTop:`3px solid ${g.color}`}}>
                    <div className="bsc-top">
                      <div><div className="bsc-name">{g.name}</div><div className="bsc-dates">📅 {g.dates}</div><div className="bsc-count">{g.interns.length} interns · {cnt} assessed</div></div>
                      <div className="bsc-right"><div className="bsc-avg" style={{color:ba?gi.color:"var(--mu)"}}>{ba??'—'}</div>{ba&&<div className="bsc-grade" style={{color:gi.color}}>{gi.label}</div>}</div>
                    </div>
                    <div className="bsc-bar"><div className="bsc-fill" style={{width:`${pct}%`,background:g.color}}/></div>
                    <div className="bsc-fac">Facilitators: <span>{g.facilitators.join(" · ")}</span></div>
                  </div>
                );
              })}
            </div>
          )}

          {/* INDIVIDUAL SCORES */}
          {adminTab==="scores"&&(
            <>
              <div className="tbar">
                <div style={{display:"flex",gap:".5rem",flexWrap:"wrap",alignItems:"center"}}>
                  <input className="srch" placeholder="🔍 Search intern…" value={search} onChange={e=>setSearch(e.target.value)}/>
                  <select className="srch" style={{width:"auto"}} value={adminBlockFilter} onChange={e=>setAdminBlockFilter(parseInt(e.target.value))}>
                    <option value={0}>All Blocks</option>
                    {groups.map(g=><option key={g.id} value={g.id}>{g.name} — {g.dates}</option>)}
                  </select>
                </div>
                <div className="ebtns"><button className="ebtn" onClick={()=>window.print()}>🖨 Print</button><button className="ebtn" onClick={exportCSV}>⬇ Export CSV</button></div>
              </div>
              <div className="twrap">
                <table>
                  <thead><tr><th>Block</th><th>Intern Name</th><th>Assessments</th><th>Avg</th><th>Grade</th><th>Last Assessed</th><th>Actions</th></tr></thead>
                  <tbody>
                    {filteredInterns.length===0&&<tr><td colSpan={7} className="nodata">No interns found.</td></tr>}
                    {filteredInterns.map(intern=>{
                      const ca=cumulativeAvg(intern.id);const gi=gradeInfo(ca);
                      const entries=scores[intern.id]?Object.values(scores[intern.id]):[];
                      const last=entries.length?[...entries].sort((a,b)=>new Date(b.timestamp)-new Date(a.timestamp))[0].timestamp:null;
                      const isExp=expanded===intern.id;
                      const cAvgs=criteriaAvgs(intern.id);
                      const g=groupOf(groups,intern.groupId);
                      return(
                        <>
                          <tr key={intern.id}>
                            <td><span className="gbadge" style={{background:g?.bg,color:g?.color}}>{g?.name}</span></td>
                            <td style={{fontWeight:600,color:"var(--tx)"}}>{intern.name}</td>
                            <td>{entries.length>0?`${entries.length} assessor${entries.length>1?"s":""}`:(<span style={{color:"var(--mu)"}}>None yet</span>)}</td>
                            <td>{ca?<span className="schip" style={{color:gi.color,background:gi.bg}}>{ca}</span>:<span style={{color:"var(--mu)"}}>—</span>}</td>
                            <td><span style={{color:gi.color,fontWeight:600,fontSize:".78rem"}}>{ca?gi.label:"—"}</span></td>
                            <td style={{fontSize:".76rem",color:"var(--mu)"}}>{last?fmtDate(last):"—"}</td>
                            <td style={{display:"flex",gap:".3rem",flexWrap:"wrap"}}>
                              {entries.length>0&&<button className="xbtn" onClick={()=>setExpanded(isExp?null:intern.id)}>{isExp?"▲ Hide":"▼ Detail"}</button>}
                              {entries.length>0&&<button className="xbtn del" onClick={()=>{setExpanded(intern.id);setConfirmDel({internId:intern.id});}}>🗑 All</button>}
                            </td>
                          </tr>
                          {isExp&&(
                            <tr className="drow" key={`${intern.id}-d`}>
                              <td colSpan={7}>
                                <div style={{padding:".38rem 0 .58rem"}}>
                                  <div style={{fontSize:".67rem",color:"var(--mu)",textTransform:"uppercase",letterSpacing:".09em",marginBottom:".38rem"}}>Criteria Averages</div>
                                  <div className="cwrap">{CRITERIA.map(c=>{const cv=cAvgs[c];const cgi=gradeInfo(cv);return<div key={c} className="cchip">{c}<b style={{color:cgi.color}}> {cv??'—'}{cv?` (${cgi.label})`:""}</b></div>;})}</div>
                                  <div style={{fontSize:".67rem",color:"var(--mu)",textTransform:"uppercase",letterSpacing:".09em",margin:".65rem 0 .3rem"}}>Assessor Log</div>
                                  <div className="alog">
                                    {Object.entries(scores[intern.id]||{}).sort((a,b)=>new Date(b[1].timestamp)-new Date(a[1].timestamp)).map(([aid,e])=>{
                                      const ag=gradeInfo(avg(e.scores));
                                      return(
                                        <div key={aid} className="arow">
                                          <span className="aname">👤 {e.assessorName}</span>
                                          <span className="adate">📅 {fmtDate(e.timestamp)}</span>
                                          <span style={{fontWeight:600,color:ag.color}}>{avg(e.scores)} ({ag.label})</span>
                                          <button className="xbtn del" style={{fontSize:".68rem",padding:".15rem .45rem"}} onClick={()=>setConfirmDel({internId:intern.id,assessorId:aid})}>🗑</button>
                                        </div>
                                      );
                                    })}
                                  </div>
                                  {confirmDel?.internId===intern.id&&(
                                    <div className="confirm-box">
                                      <p>{confirmDel.assessorId?"Delete this assessor's response for this intern? This cannot be undone.":"Delete ALL responses for this intern? This cannot be undone."}</p>
                                      <div className="confirm-btns">
                                        <button className="btn-confirm-del" onClick={()=>deleteResponse(confirmDel.internId,confirmDel.assessorId)}>Yes, Delete</button>
                                        <button className="btn-confirm-cancel" onClick={()=>setConfirmDel(null)}>Cancel</button>
                                      </div>
                                    </div>
                                  )}
                                </div>
                              </td>
                            </tr>
                          )}
                        </>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {/* INTERN PROFILES */}
          {adminTab==="profiles"&&(
            <>
              <div className="tbar">
                <input className="srch" placeholder="🔍 Search intern…" value={search} onChange={e=>setSearch(e.target.value)}/>
                <select className="srch" style={{width:"auto"}} value={adminBlockFilter} onChange={e=>setAdminBlockFilter(parseInt(e.target.value))}>
                  <option value={0}>All Blocks</option>
                  {groups.map(g=><option key={g.id} value={g.id}>{g.name}</option>)}
                </select>
              </div>
              <div className="iprofile-grid">
                {filteredInterns.map(intern=>{
                  const ca=cumulativeAvg(intern.id);const gi=gradeInfo(ca);
                  const cAvgs=criteriaAvgs(intern.id);
                  const g=groupOf(groups,intern.groupId);
                  const pct=ca?Math.round((parseFloat(ca)/10)*100):0;
                  const cnt=scores[intern.id]?Object.keys(scores[intern.id]).length:0;
                  return(
                    <div key={intern.id} className="iprofile" style={{borderTop:`3px solid ${g?.color||"#22d3ee"}`}}>
                      <div className="iprofile-top">
                        <div className="iprofile-av" style={{background:`linear-gradient(135deg,${g?.color||"#22d3ee"}99,${g?.color||"#22d3ee"}44)`}}>{cleanName(intern.name).charAt(0)}</div>
                        <div><div className="iprofile-name">{intern.name}</div><div className="iprofile-block" style={{color:g?.color}}>{g?.name} · {g?.dates}</div></div>
                      </div>
                      {ca?(
                        <>
                          <div className="iprofile-score">
                            <div><div className="iprofile-avg" style={{color:gi.color}}>{ca}</div><div style={{fontSize:".72rem",color:"var(--mu)"}}>{cnt} assessor{cnt!==1?"s":""}</div></div>
                            <div className="iprofile-grade" style={{background:gi.bg,color:gi.color}}>{gi.label}</div>
                          </div>
                          <div className="iprofile-bar"><div className="iprofile-fill" style={{width:`${pct}%`,background:g?.color||"#22d3ee"}}/></div>
                          <div className="iprofile-criteria">
                            {CRITERIA.map(c=>{const cv=cAvgs[c];const cgi=gradeInfo(cv);return<div key={c} className="ipc">{c}<b style={{color:cgi.color}}> {cv??'—'}</b></div>;})}
                          </div>
                        </>
                      ):(<div className="iprofile-none">No assessments yet</div>)}
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {/* MANAGE INTERNS */}
          {adminTab==="interns"&&(
            <>
              <div className="mgmt-header">
                <div style={{color:"var(--mu)",fontSize:".83rem"}}>Add, edit, move or remove interns from any block.</div>
                <button className="btn-add" onClick={openAdd}>＋ Add New Intern</button>
              </div>
              <div className="gfilter" style={{marginBottom:"1rem"}}>
                <button className={`gftab ${adminBlockFilter===0?"on":""}`} style={adminBlockFilter===0?{background:"rgba(255,255,255,.08)",color:"var(--tx)",borderColor:"rgba(255,255,255,.2)"}:{}} onClick={()=>setAdminBlockFilter(0)}>All</button>
                {groups.map(g=><button key={g.id} className={`gftab ${adminBlockFilter===g.id?"on":""}`} style={adminBlockFilter===g.id?{background:g.bg,borderColor:g.color,color:g.color}:{}} onClick={()=>setAdminBlockFilter(g.id)}>{g.name}</button>)}
              </div>
              <div className="twrap">
                <table>
                  <thead><tr><th>Block</th><th>Intern Name</th><th>Assessments</th><th>Avg / Grade</th><th>Actions</th></tr></thead>
                  <tbody>
                    {filteredInterns.length===0&&<tr><td colSpan={5} className="nodata">No interns found.</td></tr>}
                    {filteredInterns.map(intern=>{
                      const ca=cumulativeAvg(intern.id);const gi=gradeInfo(ca);
                      const cnt=scores[intern.id]?Object.keys(scores[intern.id]).length:0;
                      const g=groupOf(groups,intern.groupId);
                      return(
                        <tr key={intern.id}>
                          <td><span className="gbadge" style={{background:g?.bg,color:g?.color}}>{g?.name}</span></td>
                          <td style={{fontWeight:600,color:"var(--tx)"}}>{intern.name}</td>
                          <td>{cnt>0?`${cnt} assessor${cnt>1?"s":""}`:(<span style={{color:"var(--mu)"}}>None</span>)}</td>
                          <td>{ca?<span style={{color:gi.color,fontWeight:600}}>{ca} ({gi.label})</span>:<span style={{color:"var(--mu)"}}>—</span>}</td>
                          <td style={{display:"flex",gap:".3rem"}}>
                            <button className="xbtn" onClick={()=>openEdit(intern)}>✏️ Edit</button>
                            <button className="xbtn del" onClick={()=>{if(window.confirm(`Remove ${intern.name} from the platform?`))removeIntern(intern);}}>🗑 Remove</button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {/* ASSESSORS */}
          {adminTab==="assessors"&&(
            <>
              <div style={{fontSize:".82rem",color:"var(--mu)",marginBottom:"1rem"}}>All registered assessors. Verified assessors can log in and submit assessments.</div>
              <div className="alist">
                {assessors.map(a=>(
                  <div key={a.id} className="acard">
                    <div className="aav2">{a.name.charAt(0)}</div>
                    <div className="ainfo"><div className="ainfo-name">{a.name}</div><div className="ainfo-email">{a.email}</div><div style={{fontSize:".69rem",color:"var(--mu)",marginTop:".22rem"}}>Joined {fmtDate(a.registeredAt)}</div></div>
                    <div className={`astatus ${a.verified?"v":"p"}`}>{a.verified?"✓ Verified":"⏳ Pending"}</div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* ADD/EDIT INTERN MODAL */}
      {showModal&&(
        <div className="modal-overlay" onClick={e=>{if(e.target.className==="modal-overlay")setShowModal(false);}}>
          <div className="modal">
            <div className="modal-h">{editIntern?"Edit Intern":"Add New Intern"}</div>
            <div className="field"><label>Full Name</label><input placeholder="e.g. MLS Jane Doe" value={internForm.name} onChange={e=>setInternForm(p=>({...p,name:e.target.value}))}/></div>
            <div className="field"><label>Assign to Block</label>
              <select value={internForm.groupId} onChange={e=>setInternForm(p=>({...p,groupId:e.target.value}))}>
                {groups.map(g=><option key={g.id} value={g.id}>{g.name} — {g.dates}</option>)}
              </select>
            </div>
            <div className="modal-footer">
              <button className="btn-cancel" onClick={()=>setShowModal(false)}>Cancel</button>
              <button className="btn-save" onClick={saveIntern}>{editIntern?"Save Changes":"Add Intern"}</button>
            </div>
          </div>
        </div>
      )}

      {toast.msg&&<div className={`toast ${toast.type==="err"?"err":""}`}>{toast.msg}</div>}
    </>
  );
}
