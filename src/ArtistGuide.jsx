import React,{useEffect,useRef,useState} from 'react';
import {Search,ArrowLeft,ChevronRight,X} from 'lucide-react';
import {packs,updated,source,coverage,instruments,artistHash} from './artists.mjs';
import {SourceLink} from './PanelGuide.jsx';
import {profiles} from './artist-profiles.mjs';
import './artists.css';

const notes = 'https://www.darkglass.com/en-eu/products/anagram';
function Install(){
  return <details className="install">
    <summary>本机安装与查看方式</summary>
    <p>从 Marketplace 安装艺人预设包。KosmOS 1.20.0 的 Preset Manager 顶栏可切换 User 和 Packs。选择 Packs，已安装的艺人包会与工厂预设区一同显示。</p>
    <p>本页只提供资料。获取条件与安装操作以官方商店为准。</p>
    <SourceLink url={notes}>KosmOS 1.20.0 更新说明</SourceLink>
  </details>
}
export function ArtistDirectory({state,update,items,selected,choose,searchRef}){
  const active=useRef(null);
  useEffect(()=>{active.current?.scrollIntoView({block:'nearest'})},[selected?.id]);
  return <div className="lcd directory-screen">
    <div className="search-box"><Search/><input ref={searchRef} type="search" aria-label="搜索艺人预设" placeholder="艺人、包名或音色" value={state.query} onChange={e=>update({query:e.target.value})}/>
      {state.query && <button aria-label="清空艺人搜索" onClick={()=>{update({query:''}); searchRef.current?.focus();}}><X/></button>}</div>
    <select aria-label="乐器" value={state.instrument||''} onChange={e=>update({instrument:e.target.value})}>
      <option value="">全部乐器</option>{instruments.map(i=><option key={i}>{i}</option>)}
    </select>
    <div className="directory-list" aria-label="艺人预设包">
      {items.map(p=><button key={p.id} ref={selected===p?active:null} className={'dex-row artist-row'+(selected===p?' selected':'')}
        aria-pressed={selected===p} onClick={()=>choose(p.id)}>
        <span className="initials">{p.artist.split(' ').map(w=>w[0]).slice(0,2).join('')}</span>
        <span className="dex-name">{p.artist}<small>{p.title.replace(p.artist+': ','')}</small></span><ChevronRight/>
      </button>)}
      {!items.length && <div className="empty">{packs.length ? <>没有匹配的艺人包<button className="lcd-button" onClick={()=>update({query:'',instrument:''})}>清除筛选</button></>:'艺人预设待核实'}</div>}
    </div>
    <div className="directory-status" aria-live="polite">{items.length} / {packs.length} 包 · {new Set(items.map(p=>p.artist)).size} 位 <SourceLink url={source}>Marketplace</SourceLink></div>
  </div>
}
export function ArtistDetail({pack,onBack,navigate,choose}){
  const [link,setLink]=useState('');
  async function share(){
    const url=location.href.split('#')[0]+artistHash({id:pack.id});
    try { await navigator.clipboard.writeText(url); setLink('已复制'); }
    catch { setLink(url); }
  }
  if(!pack) return <main className="lcd detail-screen empty"><button onClick={onBack}>返回艺人目录</button></main>;
  const others=packs.filter(p=>p.artist===pack.artist && p!==pack);
  return <main className="lcd detail-screen artist-detail">
    <div className="detail-scroll">
      <button className="mobile-back text-button" onClick={onBack}><ArrowLeft/>艺人目录</button>
      <div className="index-line">ARTIST PACK　/　{pack.instrument}<SourceLink url={pack.source}>官方包页</SourceLink></div>
      <h1 className="block-title">{pack.artist}</h1>
      <p className="artist-credit">{profiles.get(pack.artist) || '艺人介绍待核实'}</p>
      <h2>{pack.title.replace(pack.artist+': ','')}</h2>
      <p className="dex-entry">{pack.summary?.trim() || '包级介绍待核实'}</p>
      {others.length>0 && <div className="related-packs">同一艺人的其他包{others.map(p=><button key={p.id} onClick={()=>choose(p.id,true)}>{p.title.replace(pack.artist+': ','')} ↗</button>)}</div>}

      <h2 className="section-tab">预设说明</h2>
      <div className="technical-copy">{pack.totalPresets ? '全包 '+pack.totalPresets+' 个预设 · ' : ''}{coverage(pack)} · 资料核对日期 {updated}</div>
      {!pack.presets.length && <p className="panel-hint">目前只核实到整包资料，单条名称与音色说明待核实。</p>}
      {pack.presets.map((preset,i)=><article key={i} className="artist-note">
        <h3>{preset.name || '名称待核实'}</h3>
        <p>{preset.summary?.trim() || '单条介绍待核实'}</p>
        {preset.source && <SourceLink url={preset.source}>出处</SourceLink>}
      </article>)}
      <Install/>
    </div>
    {link && link!=='已复制' && <input aria-label="复制艺人包链接" readOnly value={link} onFocus={e=>e.target.select()}/>}
    <nav className="detail-actions preset-actions"><button onClick={()=>navigate(-1)}>上一包</button>
      <button onClick={share} aria-live="polite">{link==='已复制'?link:'分享'}</button><button onClick={()=>navigate(1)}>下一包</button></nav>
  </main>
}
