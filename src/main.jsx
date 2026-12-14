import React, { useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Search,
  X,
  ChevronRight,
  ChevronLeft,
  Heart,
  Share2,
  Check,
  SlidersHorizontal,
  ArrowLeft,
} from "lucide-react";
import data from "./current-catalog.mjs";
import originalPixels from "./data/pixel-manifest.json";
import newPixels from "./data/pixel-nov2026.json";
const pixels = { ...originalPixels, ...newPixels };
import {
  categories,
  origins,
  costs,
  filterBlocks,
} from "./catalog.mjs";
import {
  dexNumbers,
  dexDescription,
  adjacentBlock,
  readFavorites,
  storeFavorites,
} from "./dex.mjs";
import { PanelGuide, Modal, SourceLink } from "./PanelGuide.jsx";
import { DexCover } from "./DexCover.jsx";
import { SectionTabs, PresetDirectory, PresetDetail } from "./PresetGuide.jsx";
import { presets, presetIds, filterPresets } from "./presets.mjs";
import { COVER_DURATION, initialCoverPhase, nextCoverPhase } from "./cover.mjs";
import { ArtistDirectory, ArtistDetail } from "./ArtistGuide.jsx";
import { filterPacks, packs } from "./artists.mjs";
import { Workbench } from "./Workbench.jsx";
import { readScreen, screenHash } from "./guide-route.mjs";
import "./styles.css";
import { DeviceKeys } from "./Keys.jsx";
import { stepBank, mapKey } from "./hardware.mjs";
import "./instrument.css";
import "./materials.css";

const assetUrl = (path) => import.meta.env.BASE_URL + path;
const {state: initial, pair: initialPair} = readScreen(location.hash);
const knownEntryIds = new Set([...dexNumbers.keys(), ...presetIds]);
const resetFilters = {
  query: "",
  instrument: "",
  category: "全部单块",
  origin: "全部来源",
  cost: "全部",
  coverage: "全部资料",
};
const REPO = "https://github.com/MoZhang1/anagram-block-guide";
const countByOrigin = (origin) => data.blocks.filter((block) => block.origin === origin).length;

function Directory({
  state,
  update,
  blocks,
  selected,
  choose,
  searchRef,
  favorites,
  onlyFavorites,
  setOnlyFavorites,
}) {
  const [advanced, setAdvanced] = useState(false);
  const listRef = useRef(null);
  useEffect(() => {
    listRef.current
      ?.querySelector('[aria-pressed="true"]')
      ?.scrollIntoView({ block: "nearest" });
  }, [selected?.id]);
  const clear = () => {
    update(resetFilters);
    setOnlyFavorites(false);
  };
  return (
    <div className="lcd directory-screen">
      <div className="search-box">
        <Search size={30} strokeWidth={3} aria-hidden="true" />
        <input
          ref={searchRef}
          type="search"
          value={state.query}
          onChange={(e) => update({ query: e.target.value })}
          placeholder="名称、旋钮或音色"
          aria-label="搜索单块名称、旋钮或音色"
        />
        {state.query && (
          <button onClick={() => { update({ query: "" }); searchRef.current?.focus(); }} aria-label="清空搜索">
            <X size={24} />
          </button>
        )}
      </div>
      <div className="primary-filters">
        <select
          aria-label="属性筛选"
          value={state.category}
          onChange={(e) => update({ category: e.target.value })}
        >
          {categories.map((x) => (
            <option key={x} value={x}>
              {x === "全部单块" ? "全部属性" : x}
            </option>
          ))}
        </select>
        <select
          aria-label="来源筛选"
          value={state.origin}
          onChange={(e) => update({ origin: e.target.value })}
        >
          {origins.map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </div>
      <div className="directory-list" ref={listRef} aria-label="单块列表">
        {blocks.length ? (
          blocks.map((b) => (
            <button
              key={b.id}
              onClick={() => choose(b.id)}
              className={"dex-row" + (b.id === selected?.id ? " selected" : "")}
              aria-pressed={b.id === selected?.id}
            >
              <img
                className="pixel-sprite"
                src={assetUrl(pixels[b.id].src)}
                width="56"
                height="56"
                alt=""
                loading="lazy"
              />
              <span className="dex-number">{dexNumbers.get(b.id)}</span>
              <span className="dex-name">{b.name}</span>
              {favorites.includes(b.id) ? (
                <Heart size={17} fill="currentColor" aria-label="已收藏" />
              ) : (
                <ChevronRight className="row-arrow" size={23} strokeWidth={3} />
              )}
            </button>
          ))
        ) : (
          <div className="empty">
            <Search size={36} />
            <h2>没有找到单块</h2>
            <p>试试其他名称，或清除筛选。</p>
            <button className="lcd-button" onClick={clear}>
              清除筛选
            </button>
          </div>
        )}
      </div>
      <div className="directory-status">
        <span aria-live="polite">
          {blocks.length === data.blocks.length ? "收录" : "找到"}{" "}
          {blocks.length} 个条目
        </span>
        <button
          className={advanced ? "active" : ""}
          onClick={() => setAdvanced(!advanced)}
          aria-expanded={advanced}
          aria-label="更多筛选"
          title="更多筛选"
        >
          <SlidersHorizontal size={22} />
        </button>
      </div>
      {advanced && (
        <div className="advanced-filters">
          <label>
            获取方式
            <select
              value={state.cost}
              onChange={(e) => update({ cost: e.target.value })}
            >
              {costs.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
          <label>
            资料完整度
            <select
              value={state.coverage}
              onChange={(e) => update({ coverage: e.target.value })}
            >
              {["全部资料", "有面板说明", "可图文定位", "面板待核实"].map(
                (x) => (
                  <option key={x}>{x}</option>
                ),
              )}
            </select>
          </label>
          <label className="check-field">
            <input
              type="checkbox"
              checked={onlyFavorites}
              onChange={(e) => setOnlyFavorites(e.target.checked)}
            />
            只看收藏（{favorites.length}）
          </label>
          <button className="text-button" onClick={clear}>
            清除筛选
          </button>
        </div>
      )}
    </div>
  );
}

function Detail({
  compare,
  block,
  onBack,
  fromPreset,
  navigate,
  favorite,
  toggleFavorite,
  storageNote,
}) {
  const [copied, setCopied] = useState(false);
  const [fallback, setFallback] = useState("");
  const copyTimer = useRef(null);
  useEffect(() => () => clearTimeout(copyTimer.current), []);
  async function share() {
    const url =
      location.href.split("#")[0] + "#block=" + encodeURIComponent(block.id);
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 2200);
    } catch {
      setFallback(url);
    }
  }
  if (!block)
    return (
      <main className="lcd detail-screen empty">
        <Search size={40} />
        <h1>暂无匹配条目</h1>
        <p>修改左侧筛选后再试试。</p>
        <button className="lcd-button mobile-back" onClick={onBack}>
          返回列表
        </button>
      </main>
    );
  return (
    <main className="lcd detail-screen" id="detail">
      <div className="detail-scroll">
        <button className="mobile-back text-button" onClick={onBack}>
          <ArrowLeft size={18} />
          {fromPreset ? "返回预设" : "返回列表"}
        </button>
        <div className="index-line">
          <span>No.{dexNumbers.get(block.id)}</span>
          <button className="compare-key" onClick={compare}>A/B 对比</button>
          <span className="signal" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </div>
        <h1 className="block-title">{block.name}</h1>
        <div className="type-labels">
          <span>{block.subCategory || block.category}</span>
          <span>
            {block.origin === "Marketplace"
              ? "扩展"
              : block.origin === "Guitar Essentials"
                ? "特别版"
                : block.origin}
          </span>
        </div>
        {block.controlsFirmware && <p className="firmware-note">KosmOS {block.controlsFirmware} 旋钮已补充 · 面板图为旧版参考</p>}
        {block.introducedFirmware && <p className="firmware-note">KosmOS {block.introducedFirmware} 新增</p>}
        <div className="dex-entry">{dexDescription(block)}</div>
        <PanelGuide block={block} pixel={pixels[block.id].src} />
        {block.id === "factory-tone-3000" && (
          <a className="capture-guide-link" href={import.meta.env.BASE_URL + "capture/"}>
            NAM 采集教程：从 Create Capture 到 A/B 对比 <span aria-hidden="true">↗</span>
          </a>
        )}
        <details className="provenance">
          <summary>资料与版本</summary>
          <div className="technical-copy">
            <p>
              {block.vendor} · {block.cost}
              {block.price ? ` · ${block.price}（采集时标价）` : ""}
            </p>
            {block.aliases.length > 0 && (
              <p>别名：{block.aliases.join("、")}</p>
            )}
            <p>{block.description}</p>
            {block.setup && (
              <p>
                <strong>调节顺序：</strong>
                {block.setup}
              </p>
            )}
            <p>{block.note}</p>
            <div className="source-links">
              {block.sources.map((s) => (
                <SourceLink key={s.url} url={s.url}>
                  {s.label}
                </SourceLink>
              ))}
            </div>
            <p>
              清单 {data.updated} · 说明修订{" "}
              {data.contentUpdated || data.updated} ·{" "}
              {block.version
                ? `插件 ${block.version}`
                : `KosmOS ${data.firmware}`}
            </p>
            <p>
              像素图由参考图缩色生成，仅作列表辨识；右侧使用参考图。图片与品牌归各权利人所有。
            </p>
          </div>
        </details>
      </div>
      {fallback && (
        <label className="copy-fallback">
          复制单块链接
          <input readOnly value={fallback} onFocus={(e) => e.target.select()} />
        </label>
      )}
      {storageNote && (
        <p className="storage-note" role="status">
          {storageNote}
        </p>
      )}
      <nav className="detail-actions" aria-label="图鉴操作">
        <button onClick={() => navigate(-1)}>上一单块</button>
        <button onClick={toggleFavorite} aria-pressed={favorite}>
          <Heart size={21} fill={favorite ? "currentColor" : "none"} />
          {favorite ? "已收藏" : "收藏"}
        </button>
        <button onClick={share}>
          {copied ? <Check size={21} /> : <Share2 size={21} />}
          <span aria-live="polite">{copied ? "已复制" : "分享"}</span>
        </button>
        <button onClick={() => navigate(1)}>下一单块</button>
      </nav>
    </main>
  );
}

function About({ close }) {
  return (
    <Modal label="收录说明" close={close}>
      <div className="about-copy technical-copy">
        <h2>收录说明</h2>
        <p>
          截至 {data.updated}，共 {countByOrigin("原厂")} 个原厂条目、{countByOrigin("Marketplace")} 个 Marketplace 扩展与 {countByOrigin("Guitar Essentials")} 个
          Guitar Essentials 特别版参考条目。不同箱体／艺术家 IR
          分别计数；条目数不等于独立算法数，也不代表全部已解锁。新增参数已核到 KosmOS {data.firmware}，原清单与外观图仍沿用 Suite {data.suite} 及官方商店资料。
        </p>
        <p>
          中文介绍与调节建议是辅助参考，不是厂商认证译本或实机试听结论。资料、范围及版本差异在各单块的“资料与版本”中保留；未核实的参数不猜测。
        </p>
        <p>
          面板热点只标注已有完整英文标签匹配的控件。像素缩略图是参考图的低色数版本，右侧显示清晰参考图；外观图不代表完整参数页。
        </p>
        <p>预设分区另收录 Darkglass Suite 6.11.0 随包的 36 条贝斯工厂预设，展示基础链路、旁通状态与参数。它不是当前设备读取结果，也不含 Guitar Essentials、社区预设和场景绑定。用途与调节建议属于编辑分析；歌曲或乐手出处未确认时明确标注。</p>
        <p>
          艺人预设按官方包页区分逐项说明、部分或分组说明和仅包级介绍。A/B 对比只展示资料。
          收藏只保存于当前浏览器。网站不控制设备，不收集设备数据，不分发付费插件。红色图鉴界面为致敬设计，与
          Darkglass、宝可梦及相关权利人无官方关联。
        </p>
        <p>
          界面字体使用 OFL 授权的 Fusion
          Pixel。图片、品牌与原始面板属于各自权利人。
        </p>
        <SourceLink url={REPO}>GitHub／提交纠错</SourceLink>
      </div>
    </Modal>
  );
}

function App() {
  const [phase, setPhase] = useState(() =>
    initialPair || initial.view !== 'blocks' ? 'open' : initialCoverPhase(initial, knownEntryIds),
  );
  const phaseRef = useRef(phase);
  const transitionTimer = useRef(null);
  const coverButtonRef = useRef(null);
  const closeButtonRef = useRef(null);
  const focusAfterTransition = useRef(false);
  const [state, setState] = useState({
    ...initial,
    id: initial.id || (initial.view === 'presets' ? presets[0].id : initial.view === 'artists' ? packs[0]?.id : data.blocks[0].id),
  });
  const [pair, setPair] = useState(initialPair);
  const [mobileDetail, setMobileDetail] = useState(!!initial.id || !!initialPair);
  const [returnPreset, setReturnPreset] = useState(null);
  const [favorites, setFavorites] = useState(() => {
    try {
      return readFavorites(localStorage);
    } catch {
      return [];
    }
  });
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [about, setAbout] = useState(false);
  const [storageNote, setStorageNote] = useState("");
  const searchRef = useRef(null);
  const bankMemory = useRef(new Map());
  const [activeKey, setActiveKey] = useState(null);
  const keyTimer = useRef();
  const [editingPair, setEditingPair] = useState(false);
  const ready = !!pair?.every(Boolean) && !editingPair;
  useEffect(() => () => clearTimeout(keyTimer.current), []);
  useEffect(() => { if (!pair) setEditingPair(false); }, [pair]);
  function changeCover(action) {
    const next = nextCoverPhase(
      phaseRef.current,
      action,
      matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
    if (next === phaseRef.current) return;
    focusAfterTransition.current = true;
    phaseRef.current = next;
    setPhase(next);
    setAbout(false);
    if (action === "close")
      history.replaceState(null, "", location.pathname + location.search);
    window.scrollTo({ top: 0, behavior: "instant" });
    clearTimeout(transitionTimer.current);
    if (next === "opening" || next === "closing") {
      transitionTimer.current = setTimeout(() => {
        const finished = nextCoverPhase(phaseRef.current, "finish");
        phaseRef.current = finished;
        setPhase(finished);
      }, COVER_DURATION);
    }
  }
  useEffect(() => () => clearTimeout(transitionTimer.current), []);
  useEffect(() => {
    if (phase !== "open" && phase !== "closed") return;
    if (focusAfterTransition.current) {
      const origin = phase === 'closed' ? coverButtonRef.current :
        document.querySelector('.ab input[type=search], .ab .detail-scroll, .pokedex:not(.show-detail) .dex-row.selected, .show-detail .block-title');
      if (origin?.matches('.block-title')) origin.tabIndex = -1;
      (origin || closeButtonRef.current)?.focus({preventScroll:true});
      focusAfterTransition.current = false;
    }
  }, [phase]);
  const isPresets = state.view === 'presets';
  const isArtist = state.view === 'artists';
  const blocks = useMemo(
    () =>
      state.view !== "blocks" ? [] : filterBlocks(data.blocks, state).filter(
        (b) => !onlyFavorites || favorites.includes(b.id),
      ),
    [state, favorites, onlyFavorites],
  );
  const filteredPresets = useMemo(() => isPresets ? filterPresets(state) : [], [state]);
  const filteredPacks = useMemo(() => isArtist ? filterPacks(state) : [], [state]);
  const entries = isArtist ? filteredPacks : isPresets ? filteredPresets : blocks;
  const selected = entries.find((b) => b.id === state.id) || entries[0];
  const update = (patch) => {
    setPair(null);
    setReturnPreset(null);
    if (!patch.id) setMobileDetail(false);
    setState((s) => ({ ...s, ...patch }));
  };
  function focusDetail() {
    requestAnimationFrame(() => {
      const target = document.querySelector('.right-shell .block-title');
      if (target) {
        target.tabIndex = -1;
        target.focus({ preventScroll: true });
      }
    });
  }
  function closeCompare() {
    setPair(null);
    requestAnimationFrame(() => document.querySelector('.compare-key')?.focus({preventScroll:true}));
  }
  const changeSection = (view) => {
    if (view === state.view) {
      setPair(null);
      setMobileDetail(false);
      return;
    }
    bankMemory.current.set(state.view, { state: {...state, id:selected?.id || state.id}, onlyFavorites });
    const last = bankMemory.current.get(view);
    update(last?.state || { ...resetFilters, view, id: view === 'presets' ? presets[0].id : view === 'artists' ? packs[0]?.id : data.blocks[0].id, presetCategory: '全部用途', topology: '全部链路' });
    setOnlyFavorites(last?.onlyFavorites || false);
    setMobileDetail(false);
  };
  const openBlock = (id) => {
    update({ ...resetFilters, view: 'blocks', id });
    if (isPresets) setReturnPreset({...state, id:selected.id});
    focusDetail();
    setOnlyFavorites(false);
    setMobileDetail(true);
  };
  const choose = (id, related = false) => {
    if (related) update({ query: "", instrument: "" });
    focusDetail();
    update({ id });
    setMobileDetail(true);
  };
  const navigate = (direction) => {
    const b = adjacentBlock(entries, selected?.id, direction);
    if (b) {
      const inDetail = document.activeElement?.closest('.right-shell');
      update({ id: b.id });
      if (inDetail) focusDetail();
    }
  };
  const back = () => {
    if (pair) return closeCompare();
    if (returnPreset) {
      setState(returnPreset);
      setReturnPreset(null);
      focusDetail();
      return;
    }
    if (mobileDetail) document.querySelector('.right-shell .detail-scroll')?.scrollTo({top:0, behavior:'instant'});
    if (!mobileDetail && (state.query || onlyFavorites)) {
      update({ query: "" });
      setOnlyFavorites(false);
    }
    setMobileDetail(false);
    requestAnimationFrame(() => {
      const row = document.querySelector('.directory-list [aria-pressed="true"]');
      (row || searchRef.current)?.focus({preventScroll:true});
      row?.scrollIntoView({block:"nearest"});
    });
  };
  useEffect(() => {
    if (mobileDetail && matchMedia("(max-width: 760px)").matches)
      window.scrollTo({ top: 0, behavior: "instant" });
  }, [mobileDetail, selected?.id, pair]);
  function toggleFavorite() {
    if (!selected) return;
    const next = favorites.includes(selected.id)
      ? favorites.filter((id) => id !== selected.id)
      : [...favorites, selected.id];
    setFavorites(next);
    let saved = false;
    try {
      saved = storeFavorites(localStorage, next);
    } catch {
      /* Browser may deny storage access. */
    }
    setStorageNote(saved ? "" : "浏览器未允许保存，收藏仅在本次页面有效。");
  }
  useEffect(() => {
    if (phase !== "open") return;
    history.replaceState(
      null,
      "",
      screenHash({ ...state, id: selected?.id || "" }, pair),
    );
  }, [state, selected?.id, phase, pair]);
  useEffect(() => {
    document.title =
      phase === "open" && selected
        ? pair ? "A/B 对比 · Anagram" : isArtist ? selected.title + " · Anagram 艺人预设" : selected.name + (isPresets ? " · Anagram 预设效果链" : " · Anagram 单块图鉴")
        : "Anagram 单块图鉴";
  }, [selected, phase, isPresets, isArtist, pair]);
  useEffect(() => {
    const route = () => {
      const {state:next, pair:nextPair} = readScreen(location.hash);
      setPair(nextPair);
      setReturnPreset(null);
      setState(next);
      setOnlyFavorites(false);
      setMobileDetail(!!next.id || !!nextPair);
      clearTimeout(transitionTimer.current);
      const nextPhase = nextPair || next.view !== 'blocks' ? 'open' : initialCoverPhase(next, knownEntryIds);
      phaseRef.current = nextPhase;
      setPhase(nextPhase);
    };
    addEventListener("hashchange", route);
    return () => removeEventListener("hashchange", route);
  }, []);
  function press(id) {
    if (phase !== 'open') return;
    clearTimeout(keyTimer.current);
    setActiveKey(id);
    keyTimer.current = setTimeout(() => setActiveKey(null), 155);
    const dir = ['up','left'].includes(id) ? -1 : 1;
    if (id === 'b') return back();
    if (pair) {
      const screen = document.querySelector('.ab');
      if (id === 'a') {
        screen.querySelector(ready ? '.ab-swap' : '.ab-results button:enabled')?.click();
      } else if (id === 'up' || id === 'down') {
        const scroll = screen.querySelector('.detail-scroll');
        scroll.scrollBy({top:dir * scroll.clientHeight * .6, behavior:
          matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
      } else {
        const tabs = [...screen.querySelectorAll('.ab-tabs button')];
        if (!tabs.length) return;
        const current = tabs.findIndex(tab => tab.getAttribute('aria-pressed') === 'true');
        tabs[(current + dir + tabs.length) % tabs.length].click();
        screen.querySelector('.detail-scroll').scrollTop = 0;
      }
      return;
    }
    if (id === 'a') {
      if (selected) choose(selected.id);
      else searchRef.current?.focus();
    } else if (id === 'left' || id === 'right') {
      changeSection(stepBank(state.view, dir));
    } else navigate(dir);
  }
  useEffect(() => {
    const key = (e) => {
      if (phase !== 'open' || e.isComposing || e.defaultPrevented ||
          document.querySelector('[role="dialog"]')) return;
      const search = searchRef.current;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPair(null);
        setMobileDetail(false);
        requestAnimationFrame(() => { search?.focus(); search?.select(); });
        return;
      }
      if (e.metaKey || e.altKey || e.ctrlKey) return;
      const target = e.target instanceof Element ? e.target : document.body;
      const action = mapKey(e.key, {
        search: target === search, comparison: !!pair,
        typing: !!target.closest('input,select,textarea,[contenteditable]'),
        native: !!target.closest('button,summary,a') && !target.closest('.dex-row'),
      });
      if (!action) return;
      e.preventDefault();
      if (e.repeat && !['up','down'].includes(action)) return;
      if (e.key === 'Escape' && target === search && state.query) return update({query:''});
      const inList = target.closest('.dex-row');
      press(action);
      if (inList && (action === 'up' || action === 'down')) requestAnimationFrame(() =>
        document.querySelector('.dex-row.selected')?.focus({preventScroll:true}));
    };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  });
  return (
    <div
      className="dex-experience"
      data-phase={phase}
      data-bank={state.view}
      data-focus={pair ? 'compare' : mobileDetail ? 'detail' : 'list'}
      data-key={activeKey}
      style={{ "--cover-time": `${COVER_DURATION}ms` }}
    >
      <div
        className={"pokedex" + (mobileDetail ? " show-detail" : "")}
        inert={phase !== "open" ? true : undefined}
        aria-hidden={phase !== "open" ? true : undefined}
      >
        <button
          className="dex-close"
          ref={closeButtonRef}
          onClick={() => changeCover("close")}
        >
          <ChevronLeft size={16} />
          合上图鉴
        </button>
        <section className="shell left-shell" aria-label="图鉴目录">
          <header className="device-header">
            <div className="sensor" aria-hidden="true">
              <i />
            </div>
            <div className="indicator-lights" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
            <div className="header-seam" aria-hidden="true" />
            <a
              className="brand"
              href="#"
              onClick={(e) => {
                e.preventDefault();
                update({ ...resetFilters, view: 'blocks', id: data.blocks[0].id });
                setOnlyFavorites(false);
                setMobileDetail(false);
              }}
            >
              <strong>ANAGRAM</strong> 单块图鉴
            </a>
          </header>
          <SectionTabs view={state.view} change={changeSection} />
          <div className="legends">
            <span>{pair ? '↑ ↓ 滚动　← → 对比页' : '↑ ↓ 选条目　← → 切分区'}</span>
            <a className="capture-guide-link" href={import.meta.env.BASE_URL + "capture/"}>NAM 采集教程 ↗</a>
          </div>
          {isArtist ? <ArtistDirectory state={state} update={update} items={filteredPacks} selected={selected} choose={choose} searchRef={searchRef} /> : isPresets ? <PresetDirectory state={state} update={update} items={filteredPresets} selected={selected} choose={choose} searchRef={searchRef} /> : <Directory
            state={state}
            update={update}
            blocks={blocks}
            selected={selected}
            choose={choose}
            searchRef={searchRef}
            favorites={favorites}
            onlyFavorites={onlyFavorites}
            setOnlyFavorites={setOnlyFavorites}
          />}
          <DeviceKeys press={press} active={activeKey} comparison={!!pair}
            ready={ready} canConfirm={!!pair || !!selected} />
          <button
            className="case-screw"
            aria-label="收录说明"
            title="收录说明"
            onClick={() => setAbout(true)}
          >
            +
          </button>
        </section>
        <div className="hinge" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </div>
        <section className="shell right-shell" aria-label={pair ? '单块对比' : isArtist ? '艺人预设详情' : isPresets ? '预设详情' : '单块详情'}>
          <div className="case-legend" role="status">
            <i/>{pair ? "A/B 对比" : mobileDetail ? "已确认" : "同步预览"}
            <span>{pair ? 'COMPARE' : isArtist ? 'ARTIST PACK' : isPresets ? 'SIGNAL CHAIN' : 'EFFECT BLOCK'}</span>
          </div>
          {pair ? <Workbench onEditing={setEditingPair} pair={pair} setPair={setPair} close={closeCompare} inspect={openBlock} /> :
          isArtist ? <ArtistDetail key={selected?.id} pack={selected} onBack={back} navigate={navigate} choose={choose} /> :
          isPresets ? <PresetDetail key={selected?.id || 'empty-preset'} preset={selected} onBack={back} navigate={navigate} openBlock={openBlock} /> : <Detail
            key={selected?.id || "empty"}
            fromPreset={!!returnPreset}
            compare={() => { setPair([selected.id, ""]); setMobileDetail(true); }}
            block={selected}
            onBack={back}
            navigate={navigate}
            favorite={favorites.includes(selected?.id)}
            toggleFavorite={toggleFavorite}
            storageNote={storageNote}
          />}
          <footer className="case-footer">
            <span className="footer-vents" aria-hidden="true" />
            <button onClick={() => setAbout(true)}>
              非官方中文图鉴 · 参数以原始资料为准
            </button>
            <span className="footer-vents" aria-hidden="true" />
          </footer>
        </section>
        {about && <About close={() => setAbout(false)} />}
      </div>
      <DexCover
        phase={phase}
        open={() => changeCover("open")}
        buttonRef={coverButtonRef}
        count={data.blocks.length} presetCount={presets.length} packCount={packs.length}
      />
    </div>
  );
}
createRoot(document.getElementById("root")).render(<App />);
