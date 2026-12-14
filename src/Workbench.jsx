import React, { useEffect, useRef, useState } from "react";
import { ArrowLeftRight, Copy, X, Search, ArrowUpRight } from "lucide-react";
import { byId, compareControls, pairHash, validPair } from "./compare.mjs";
import { dexNumbers } from "./dex.mjs";
import data from "./current-catalog.mjs";
import { filterBlocks } from "./catalog.mjs";
import { SourceLink } from "./PanelGuide.jsx";
import "./workbench.css";

const sides = ["A", "B"];
function Picker({ index, pair, select, cancel }) {
  const [query, setQuery] = useState("");
  const results = filterBlocks(data.blocks, {query});
  return <section className="ab-picker">
    <div className="ab-search"><Search size={18}/>
      <input autoFocus onKeyDown={e=>{
        if(e.nativeEvent.isComposing) return;
        if(e.key==="Enter") e.currentTarget.closest(".ab-picker").querySelector(".ab-results button:enabled")?.click();
        if(e.key==="Escape" && (query || pair[index])) {
          e.preventDefault();
          e.stopPropagation();
          if(query) setQuery(""); else cancel();
        }
      }} type="search" aria-label="搜索候选单块" placeholder={sides[index]+" · 搜名称、用途或旋钮"} value={query} onChange={e=>setQuery(e.target.value)}/>
      {pair[index] && <button onClick={cancel}>取消</button>}
    </div>
    <div className="ab-results" key={query}>
      {results.map(b => {
        const used = pair.indexOf(b.id);
        return <button key={b.id} disabled={used>=0} onClick={()=>select(b.id)}>
          <span>#{dexNumbers.get(b.id)}</span><strong>{b.name}</strong>
          <small>{used>=0 ? "已在 "+sides[used] : b.origin+" · "+(b.subCategory || b.category)}</small>
        </button>;
      })}
      {!results.length && <p>没有找到单块，试试其他关键词。</p>}
    </div>
  </section>;
}

function Control({ c }) {
  return <article>
    <strong>{c.group && c.group+" / "}{c.name}</strong>
    <p>{c.description}</p>
    {c.range && <b>{c.range.minimum} ～ {c.range.maximum} {c.unit} · 默认 {c.range.default} {c.unit}</b>}
    <details><summary>调节与依据</summary>
      {c.adjustment && <p>{c.adjustment}</p>}
      {c.options?.map((o,i)=><div key={i}>{o.label}（{o.value}）</div>)}
      {c.explanationSource ? <SourceLink url={c.explanationSource}>{c.explanationBasis || "功能依据"}</SourceLink> : c.explanationBasis || c.evidence}
    </details>
  </article>;
}

function Comparison({ blocks }) {
  const [tab,setTab] = useState(0);
  const {shared,separate} = compareControls(...blocks.map(b=>b.controls));
  return <>
    <div className="ab-tabs">
      {["用途","不同项","同名项 "+shared.length,"来源"].map((name,i)=>
        <button key={i} aria-pressed={tab===i} onClick={()=>setTab(i)}>{name}</button>)}
    </div>
    {tab===0 && <div className="ab-grid">{blocks.map(b=><section key={b.id}>
      <h3>{b.subCategory || b.category}</h3><p>{b.description}</p>
      {b.setup && <><h3>调节顺序</h3><p>{b.setup}</p></>}
    </section>)}</div>}
    {tab===1 && <>
      <p className="ab-note">未配对的参数按原顺序列出。资料缺失不代表设备没有该功能。</p>
      <div className="ab-grid">{separate.map((list,i)=><section key={i}>
        <h3>{sides[i]} · {list.length} 项</h3>
        {list.map((c,j)=><Control key={j} c={c}/>)}
        {!list.length && (blocks[i].controls.length ? "没有未配对项" : "面板待核实")}
      </section>)}</div>
    </>}
    {tab===2 && <>
      <p className="ab-note">{shared.length ? "仅按完整名称和分组对齐。同名不保证功能或刻度相同。" : "暂无可对齐的同名参数。"}</p>
      {shared.map((row,i)=><div className="ab-grid" key={i}>{row.map((c,j)=><Control c={c} key={j}/>)}</div>)}
    </>}
    {tab===3 && <div className="ab-grid">{blocks.map(b=><section key={b.id}>
      <h3>{b.vendor}</h3><p>{b.evidence} · {b.cost} {b.version}</p>
      {b.sources.map(s=><SourceLink key={s.url} url={s.url}>{s.label}</SourceLink>)}
      <p>{b.note}</p>
    </section>)}</div>}
    <p className="ab-note">说明修订 {data.contentUpdated} · 中文调节建议仅供参考，未核实的范围与默认值留空。</p>
  </>;
}

export function Workbench({pair,setPair,close,inspect,onEditing}) {
  const scroll = useRef(null);
  const [editing,setEditing] = useState(-1);
  const [feedback,setFeedback] = useState("");
  const blocks = pair.map(id=>byId.get(id));
  const full = pair.every(Boolean);
  const picker = editing>=0 ? editing : pair.indexOf("");
  const hash = pairHash(pair);
  useEffect(() => onEditing(picker >= 0), [onEditing, picker]);
  useEffect(()=>{
    setFeedback("");
    setEditing(-1);
    if (!full) return;
    scroll.current.scrollTop=0;
    scroll.current.focus({preventScroll:true});
  },[hash,full]);
  async function share(){
    const url = location.href.split("#")[0]+hash;
    try {
      await navigator.clipboard.writeText(url);
      setFeedback("已复制");
    } catch { setFeedback(url); }
  }
  return <main className="lcd detail-screen ab" aria-label="A/B 单块对比">
    <header>
      <div><h2>A/B 对比</h2><small>KosmOS {data.firmware}</small></div>
      <button onClick={()=>setPair(["",""])} disabled={!pair.some(Boolean)}>清空</button>
      <button className="ab-copy" onClick={share} disabled={!full}><Copy size={15}/>{feedback==="已复制"?feedback:"分享"}</button>
      <button aria-label="关闭对比" onClick={close}><X size={20}/></button>
    </header>
    <div className="detail-scroll" tabIndex={-1} ref={scroll}>
    {feedback && feedback!=="已复制" && <input aria-label="手动复制对比链接" readOnly value={feedback} onFocus={e=>e.target.select()}/>}
    <div className="ab-grid ab-cards">
      {blocks.map((b,i)=><section key={i}>
        <div className="ab-id"><b>{sides[i]}</b>{b && "#"+dexNumbers.get(b.id)}
          {b && <button aria-label={"移除 "+sides[i]} onClick={()=>setPair(pair.map((id,j)=>i===j?"":id))}><X size={16}/></button>}
        </div>
        {b ? <>
          <img src={import.meta.env.BASE_URL+b.images[0].src} alt={b.images[0].caption}/>
          <h3>{b.name}</h3>
          <small>{b.origin} · {b.controls.length ? b.controls.length+" 项参数":"面板待核实"}</small>
          {b.controlsFirmware && <small>参数已更新 · 旧图参考</small>}
          <div className="ab-actions"><button onClick={()=>setEditing(i)}>更换</button>
            <button onClick={()=>inspect(b.id)}>图鉴<ArrowUpRight size={14}/></button></div>
        </> : <button className="ab-empty" onClick={()=>setEditing(i)}>＋ 选择 {sides[i]}</button>}
      </section>)}
      <button className="ab-swap" aria-label="换边" title="换边" disabled={!full} onClick={()=>setPair([...pair].reverse())}><ArrowLeftRight size={19}/></button>
    </div>
    {picker>=0 ? <Picker key={picker} index={picker} pair={pair} cancel={()=>setEditing(-1)}
      select={id=>setPair(validPair(pair.map((v,i)=>i===picker?id:v)))}/> :
      <Comparison key={blocks.map(b=>b.id).sort().join()} blocks={blocks}/>}
  </div></main>;
}
