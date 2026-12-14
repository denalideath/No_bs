"use client";

import { useLayoutEffect, useRef } from "react";
import { preload } from "react-dom";
import Link from "next/link";
import { CalendarDays, Inbox, Landmark, ListChecks } from "lucide-react";
import { LogoMark } from "@/components/logo";
import { ctas } from "@/content/site";

const W = 1440;
const H = 1036;
const STORY = 2600;
const SPLIT = 0.74;
/** The load-in timeline is skipped: the hero renders finished, and only scrolling animates it. */
const LOADED = 9;

const CSS = `
.hx-fit{
  position:absolute;top:50%;left:50%;z-index:2;width:1440px;height:1036px;
  transform:translate(-50%,-50%) scale(.68);transform-origin:center center;
  font-family:var(--font-body),Figtree,system-ui,sans-serif;
  color:#141414;letter-spacing:-.01em;-webkit-font-smoothing:antialiased;
}
.hx-serif{font-family:var(--font-newsreader),Georgia,serif;font-weight:500;letter-spacing:-.045em}
.hx-mono{font-family:var(--font-mono-face),ui-monospace,monospace;letter-spacing:.04em}
.hx-hero{
  position:absolute;left:0;top:0;width:1440px;height:1000px;overflow:visible;
  background:transparent;z-index:2;
}
.hx-scene{position:absolute;inset:0;transform-origin:50% 100%}
.hx-atmosphere{
  position:absolute;inset:0;z-index:0;pointer-events:none;
  background:#c5dcea url('/hero/sky.jpg') center bottom / cover no-repeat;
}
.hx-dusk{
  position:absolute;inset:0;z-index:1;pointer-events:none;opacity:0;
  background:
    radial-gradient(90% 55% at 50% 108%,rgba(226,160,96,.7),transparent 70%),
    linear-gradient(180deg,#2e2b38 0%,#554b5c 36%,#9c7a70 70%,#d6a26c 100%);
}
.is-narrow .hx-dusk{display:none}
.hx-pic::after{
  content:"";position:absolute;inset:0;z-index:1;pointer-events:none;mix-blend-mode:multiply;
  background:linear-gradient(180deg,rgba(46,43,56,.55),rgba(156,122,112,.4) 60%,rgba(214,162,108,.45));
  opacity:calc(var(--dusk,0) * .85);
}
.hx-board{
  position:absolute;left:344px;top:628px;width:720px;height:400px;border-radius:28px;z-index:2;
  background:rgba(244,245,245,.97);
  box-shadow:0 24px 50px -28px rgba(30,50,70,.4);
}
.hx-who{position:absolute;left:22px;top:20px;height:42px;display:flex;align-items:center;gap:10px;padding:0 14px 0 6px;background:#fff;border-radius:21px}
.hx-who b{display:block;font-size:13px;font-weight:600;letter-spacing:-.02em;line-height:1.15}
.hx-who small{display:block;font-size:11px;color:#8d8d8d;line-height:1.15}
.hx-kicker{position:absolute;right:24px;top:32px;font-size:11px;color:#9a9a9a;text-transform:uppercase}
.hx-metrics{position:absolute;left:22px;top:78px;display:flex;gap:10px}
.hx-metric{width:150px;height:96px;background:#fff;border-radius:14px;padding:12px 14px}
.hx-metric span{display:block;font-size:12px;color:#a3a3a3}
.hx-metric strong{display:block;margin-top:6px;font-size:32px;line-height:1;letter-spacing:-.04em;font-weight:500}
.hx-metric small{display:block;margin-top:4px;font-size:11px;color:#8a8a8a}
.hx-m1 strong{color:#3d6b12}
.hx-m2 strong{color:#141414}
.hx-m3 strong{color:#9b4a4a}
.hx-day{
  position:absolute;left:492px;top:78px;width:206px;height:96px;background:#fff;border-radius:14px;
  display:flex;flex-direction:column;justify-content:center;gap:6px;padding:0 14px;
}
.hx-day div{display:flex;justify-content:space-between;gap:8px;font-size:11px;color:#8a8a8a}
.hx-day b{font-weight:600;color:#1a1a1a;font-size:12px}
.hx-note{
  position:absolute;left:22px;right:22px;top:248px;background:#fff;border-radius:14px;padding:14px 16px;
}
.hx-note p{font-size:14px;line-height:1.35;color:#3a3a3a}
.hx-note p + p{max-height:0;overflow:hidden;margin-top:0;opacity:0}
.hx-note .who{font-size:12px;color:#8a8a8a;margin-bottom:4px}
.hx-cur{position:absolute;left:0;top:0;z-index:4;pointer-events:none;opacity:0}
.hx-cur svg{width:18px;height:18px;display:block;filter:drop-shadow(0 1px 1px rgba(0,0,0,.18))}
.hx-cur span{
  position:absolute;left:14px;top:14px;height:20px;padding:0 8px;border-radius:6px;
  background:#1e1e1e;color:#fff;font-size:11px;font-weight:500;display:flex;align-items:center;white-space:nowrap;
}
.hx-badge{
  position:absolute;left:0;right:0;margin:0 auto;top:148px;width:max-content;height:32px;padding:0 12px 0 6px;
  display:flex;align-items:center;gap:8px;background:#fff;border-radius:7px;z-index:4;
  font-size:12px;color:#1a1a1a;
}
.hx-h1{
  position:absolute;left:60px;right:60px;top:206px;text-align:center;z-index:4;
  font-size:78px;line-height:82px;color:#111;
}
.hx-h1 span,.hx-h2 span{display:block}
.hx-h1 .em,.hx-h2 .em{font-style:italic;font-weight:450}
.hx-cta{
  position:absolute;left:0;right:0;top:492px;z-index:4;display:flex;flex-direction:column;align-items:center;gap:14px;
}
.hx-btn{
  height:56px;padding:0 26px;border-radius:10px;background:#1e1e1e;color:#fff;
  display:inline-flex;align-items:center;font-size:15px;text-decoration:none;
}
.hx-btn:hover{background:#000}
.hx-quiet{font-size:14px;color:#1c1c1c;text-decoration:underline;text-underline-offset:3px}
.hx-quiet:hover{color:#000}
.hx-hint{
  position:absolute;left:0;right:0;margin:0 auto;top:948px;width:22px;height:34px;
  border:2px solid rgba(255,255,255,.92);border-radius:12px;z-index:5;opacity:0;
}
.hx-hint i{
  position:absolute;left:50%;top:7px;width:3px;height:7px;margin-left:-1.5px;border-radius:2px;background:#fff;
  animation:hx-wheel 1.6s cubic-bezier(.5,0,.3,1) infinite;
}
@keyframes hx-wheel{0%{transform:translateY(0);opacity:0}25%{opacity:1}70%{transform:translateY(9px);opacity:0}100%{opacity:0}}
.hx-h2{
  position:absolute;left:48px;right:48px;top:124px;text-align:center;z-index:4;opacity:0;
  font-size:52px;line-height:56px;color:#121212;
}
.hx-panel{
  position:absolute;left:16px;top:415px;width:697px;height:601px;border-radius:34px;
  background:#fafafa;z-index:1;opacity:0;
}
.hx-tabs{
  position:absolute;left:0;right:0;top:0;height:96px;display:flex;gap:4px;
  padding:0 18px;border-bottom:1.5px solid #ececec;
}
.hx-tab{
  position:relative;flex:1;text-align:left;padding:30px 10px 0;background:none;border:0;cursor:pointer;
  text-decoration:none;color:inherit;font:inherit;
}
.hx-tab b{display:block;font-size:13px;font-weight:550;color:#1a1a1a}
.hx-tab small{display:block;margin-top:6px;font-size:11px;color:#8d8d8d;font-weight:400}
.hx-tab.is-off b{color:#9c9c9c}
.hx-bar{position:absolute;left:10px;right:10px;bottom:-1.5px;height:1.5px;overflow:hidden}
.hx-bar i{position:absolute;inset:0 auto 0 0;width:0;background:#627e4a}
.hx-copy{position:absolute;left:36px;right:40px;top:250px}
.hx-copy h3{font-size:56px;line-height:.96;color:#111}
.hx-copy p{margin-top:22px;max-width:480px;font-size:16px;line-height:1.4;color:#3c3c3c}
.hx-copy a{
  display:inline-flex;align-items:center;margin-top:28px;height:54px;padding:0 24px;border-radius:10px;
  background:#1e1e1e;color:#fff;text-decoration:none;font-size:15px;
}
.hx-copy a:hover{background:#000}
.hx-pic{
  position:absolute;left:727px;top:415px;width:697px;height:601px;border-radius:38px;overflow:hidden;
  z-index:1;opacity:0;background:#8eafc4;
}
.hx-land{
  position:absolute;inset:0;transform-origin:50% 100%;
  background:#b8d4e2 url('/hero/rock.jpg') center 45% / cover no-repeat;
}
.hx-glass{
  position:absolute;left:128px;top:78px;width:440px;border-radius:22px;z-index:2;
  background:rgba(247,248,248,.88);backdrop-filter:blur(16px);
  box-shadow:0 24px 50px -28px rgba(30,50,70,.35);padding:18px 18px 16px;
}
.hx-person{display:flex;align-items:center;gap:10px}
.hx-person i{
  width:36px;height:36px;border-radius:50%;background:#1e1e1e;color:#fff;
  display:grid;place-items:center;font-size:14px;font-style:normal;font-weight:500;
}
.hx-person b{display:block;font-size:14px;font-weight:600}
.hx-person small{display:block;font-size:12px;color:#8d8d8d}
.hx-gmsg{margin-top:14px;font-size:15px;line-height:1.4;color:#242424}
.hx-glook{
  margin-top:12px;display:inline-flex;align-items:center;gap:6px;height:26px;padding:0 10px;
  border-radius:13px;background:#f7faf4;color:#627e4a;font-size:12px;
  box-shadow:0 0 0 1px #e6eedf;
}
.hx-spin{
  width:10px;height:10px;border-radius:50%;border:1.5px solid #d5e0c8;border-top-color:#627e4a;
  animation:hx-spin .8s linear infinite;
}
@keyframes hx-spin{to{transform:rotate(360deg)}}
.hx-gfound{margin-top:12px;background:#fff;border-radius:12px;padding:12px 12px 10px}
.hx-gfound p{font-size:13px;line-height:1.4;color:#3a3a3a}
.hx-gfound p + p{max-height:0;overflow:hidden;margin-top:0;opacity:0}
.hx-tools{
  position:absolute;left:78px;top:108px;width:540px;z-index:2;
  display:grid;grid-template-columns:1fr 1fr;gap:10px;
}
.hx-tool{
  height:78px;border-radius:12px;background:rgba(255,255,255,.94);
  display:flex;align-items:center;gap:12px;padding:0 14px;
  box-shadow:0 1px 2px rgba(30,50,80,.06);opacity:0;
}
.hx-tool svg{width:22px;height:22px;color:#2d5fbe}
.hx-tool b{display:block;font-size:15px;font-weight:550;letter-spacing:-.02em}
.hx-tool small{display:block;margin-top:2px;font-size:12px;color:#9a9a9a}
.hx-wire{
  position:absolute;left:348px;top:286px;width:1px;height:36px;z-index:2;transform-origin:50% 0;opacity:0;
  background:linear-gradient(#c9d6ef,#d7e3c4);
}
.hx-tested{
  position:absolute;left:174px;top:322px;width:348px;height:52px;border-radius:12px;z-index:2;opacity:0;
  background:#fff;display:flex;align-items:center;justify-content:center;
  font-size:14px;letter-spacing:-.02em;
  box-shadow:0 10px 30px -18px rgba(30,50,70,.4);
}
.hx-btn:focus-visible,.hx-quiet:focus-visible,.hx-tab:focus-visible,.hx-copy a:focus-visible{
  outline:2px solid #1e1e1e;outline-offset:3px;
}
.is-narrow .hx-stage{position:relative !important;top:auto !important;height:auto !important;overflow:visible !important}
.is-narrow .hx-fit{position:relative !important;left:0 !important;top:0 !important;width:100% !important;height:auto !important;transform:none !important}
.is-narrow .hx-hero{
  position:relative;left:0;top:0;width:100%;height:auto !important;min-height:0;overflow:visible;
}
.is-narrow .hx-atmosphere{position:absolute;left:0;right:0;top:0;height:100vh}
.is-narrow .hx-scene{position:relative;inset:auto;display:flex;flex-direction:column;height:auto;transform:none !important}
.is-narrow .hx-h1{font-size:42px;line-height:46px;top:72px;left:18px;right:18px}
.is-narrow .hx-badge{top:28px}
.is-narrow .hx-cta{top:240px;padding:0 18px}
.is-narrow .hx-btn{height:48px;width:100%;max-width:320px;justify-content:center;font-size:15px}
.is-narrow .hx-board{
  position:relative;left:14px;top:auto;width:calc(100% - 28px);height:auto;margin:360px 0 0;z-index:4;
  display:flex;flex-direction:column;gap:10px;padding:16px 14px 18px;transform:none !important;
}
.is-narrow .hx-who,.is-narrow .hx-metrics,.is-narrow .hx-day,.is-narrow .hx-note{position:relative;left:auto;right:auto;top:auto;width:auto}
.is-narrow .hx-kicker{top:22px;right:16px}
.is-narrow .hx-metrics{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px}
.is-narrow .hx-metric{width:auto;height:auto;padding:10px 8px}
.is-narrow .hx-metric strong{font-size:24px}
.is-narrow .hx-day{height:auto;padding:10px 12px}
.is-narrow .hx-note p,.is-narrow .hx-gfound p{max-height:none !important;opacity:1 !important;margin-top:8px}
.is-narrow .hx-h2,.is-narrow .hx-hint,.is-narrow .hx-cur{display:none}
.is-narrow .hx-panel,.is-narrow .hx-pic{
  position:relative;left:12px;top:auto;width:calc(100% - 24px);height:auto;margin:14px 0 0;
  opacity:1 !important;filter:none !important;
}
.is-narrow .hx-tabs{position:relative;height:auto;display:grid;grid-template-columns:1fr 1fr;padding:6px 8px 0}
.is-narrow .hx-tab{padding:16px 8px 12px}
.is-narrow .hx-copy{position:relative;left:auto;right:auto;top:auto;width:auto;margin:6px 20px 22px;opacity:1 !important;transform:none !important;filter:none !important}
.is-narrow .hx-copy h3{font-size:36px}
.is-narrow .hx-pic{padding:8px 0 150px}
.is-narrow .hx-glass,.is-narrow .hx-tools,.is-narrow .hx-tested{
  position:relative;left:16px;top:auto;width:calc(100% - 32px);margin:14px 0 0;
  opacity:1 !important;transform:none !important;filter:none !important;
}
.is-narrow .hx-tool{opacity:1 !important;transform:none !important;filter:none !important}
.is-narrow .hx-wire{display:none}
@media (prefers-reduced-motion: reduce){
  .hx-hint i,.hx-spin{animation:none}
}
`;

const TOOLS = [
  { title: "Email", body: "The inbox you use", icon: Inbox },
  { title: "Calendar", body: "Jobs on the day", icon: CalendarDays },
  { title: "Accounting", body: "Invoices that match", icon: Landmark },
  { title: "Lead forms", body: "New work, already in", icon: ListChecks },
];

function clamp(x: number) {
  return x < 0 ? 0 : x > 1 ? 1 : x;
}

function seg(t: number, a: number, b: number) {
  return clamp((t - a) / (b - a));
}

function out(x: number) {
  return 1 - (1 - x) ** 3;
}

function inout(x: number) {
  return x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2;
}

export function HomeHero() {
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const fitRef = useRef<HTMLDivElement>(null);
  preload("/hero/sky.jpg", { as: "image", fetchPriority: "high" });

  useLayoutEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    const fit = fitRef.current;
    if (!root || !stage || !fit) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const q = <T extends HTMLElement>(sel: string) => fit.querySelector(sel) as T;
    const hero = q<HTMLElement>("#hx-hero");
    const scene = q<HTMLElement>("#hx-scene");
    const board = q<HTMLElement>("#hx-board");
    const badge = q<HTMLElement>("#hx-badge");
    const h1 = q<HTMLElement>("#hx-h1");
    const lines = [...h1.querySelectorAll("span")] as HTMLElement[];
    const cta = q<HTMLElement>("#hx-cta");
    const hint = q<HTMLElement>("#hx-hint");
    const h2 = q<HTMLElement>("#hx-h2");
    const h2s = [...h2.querySelectorAll("span")] as HTMLElement[];
    const notes = [...q<HTMLElement>("#hx-note").querySelectorAll(".hx-more")] as HTMLElement[];
    const cursor = q<HTMLElement>("#hx-cur");
    const panel = q<HTMLElement>("#hx-panel");
    const tab0 = q<HTMLButtonElement>("#hx-tab0");
    const tab1 = q<HTMLButtonElement>("#hx-tab1");
    const bar0 = q<HTMLElement>("#hx-bar0");
    const bar1 = q<HTMLElement>("#hx-bar1");
    const copyA = q<HTMLElement>("#hx-copy-a");
    const copyB = q<HTMLElement>("#hx-copy-b");
    const pic = q<HTMLElement>("#hx-pic");
    const land = q<HTMLElement>("#hx-land");
    const glass = q<HTMLElement>("#hx-glass");
    const gmsg = q<HTMLElement>("#hx-gmsg");
    const glook = q<HTMLElement>("#hx-glook");
    const gfound = q<HTMLElement>("#hx-gfound");
    const found = [...gfound.querySelectorAll(".hx-more")] as HTMLElement[];
    const tools = [...fit.querySelectorAll(".hx-tool")] as HTMLElement[];
    const wire = q<HTMLElement>("#hx-wire");
    const tested = q<HTMLElement>("#hx-tested");
    const exit = stage.querySelector("#hx-exit") as HTMLElement;
    const dusk = stage.querySelector("#hx-dusk") as HTMLElement;

    const blur = (el: HTMLElement, k: number, amt = 14, dy = 0, fade = 1) => {
      el.style.opacity = (k * fade).toFixed(3);
      el.style.filter = reduce ? "none" : `blur(${((1 - k) * amt).toFixed(2)}px)`;
      el.style.transform = `translateY(${((1 - k) * 10 + dy).toFixed(2)}px)`;
    };

    const reveal = (el: HTMLElement, k: number) => {
      el.style.opacity = k.toFixed(3);
      el.style.maxHeight = `${(k * 44).toFixed(1)}px`;
      el.style.marginTop = `${(k * 8).toFixed(1)}px`;
      el.style.filter = reduce ? "none" : `blur(${((1 - k) * 4).toFixed(2)}px)`;
    };

    let travel = 1;
    const narrow = () => stage.clientWidth < 760;

    const show = (el: HTMLElement) => {
      el.style.opacity = "1";
      el.style.filter = "none";
      el.style.transform = "none";
      el.style.maxHeight = "none";
    };

    const settle = () => {
      root.classList.add("is-narrow");
      root.style.height = "auto";
      hero.style.height = "auto";
      show(badge);
      lines.forEach(show);
      show(cta);
      cta.style.pointerEvents = "auto";
      show(board);
      notes.forEach(show);
      show(panel);
      show(pic);
      panel.style.pointerEvents = "auto";
      pic.style.pointerEvents = "auto";
      show(copyA);
      show(copyB);
      show(glass);
      show(gmsg);
      show(glook);
      show(gfound);
      found.forEach(show);
      tools.forEach(show);
      show(tested);
      cursor.style.opacity = "0";
      hint.style.opacity = "0";
    };

    const layout = () => {
      if (narrow()) {
        settle();
        return;
      }
      root.classList.remove("is-narrow");
      const w = stage.clientWidth;
      const h = stage.clientHeight;
      const z = Math.min(w / W, h / H) || 1;
      fit.style.transformOrigin = "0 0";
      fit.style.left = `${(w - W * z) / 2}px`;
      fit.style.top = `${(h - H * z) / 2}px`;
      fit.style.transform = `scale(${z})`;
      travel = Math.max(1, Math.round(STORY * z));
      root.style.height = `${h + travel}px`;
    };

    const read = () => {
      const passed = stage.getBoundingClientRect().top - root.getBoundingClientRect().top;
      return clamp(passed / travel);
    };

    const render = (t: number, s: number) => {
      const grow = out(seg(t, 0.1, 0.9));
      const collapse = inout(seg(s, 0.2, 0.32));
      hero.style.height = `${Math.max(0, 1000 * grow - 636 * collapse).toFixed(1)}px`;

      const lift = -120 * inout(seg(s, 0, 0.12));
      const fade = 1 - inout(seg(s, 0.015, 0.1));
      blur(badge, out(seg(t, 0.95, 1.3)), 14, lift * 1.15, fade);
      blur(lines[0], out(seg(t, 1.1, 1.65)), 14, lift, fade);
      blur(lines[1], out(seg(t, 1.32, 1.87)), 14, lift * 0.92, fade);
      blur(lines[2], out(seg(t, 1.55, 2.1)), 14, lift * 0.84, fade);
      blur(cta, out(seg(t, 1.85, 2.25)), 12, lift * 0.7, fade);
      cta.style.pointerEvents = Number(cta.style.opacity) > 0.45 ? "auto" : "none";

      const rise = out(seg(t, 1.3, 2.05));
      const climb = inout(seg(s, 0.02, 0.14));
      const sink = inout(seg(s, 0.17, 0.25));
      board.style.transform = `translateY(${(170 * (1 - rise) - 270 * climb + 360 * sink).toFixed(1)}px) scale(${(1 + climb * 0.035).toFixed(4)})`;
      board.style.opacity = (rise * (1 - seg(s, 0.2, 0.26))).toFixed(3);
      scene.style.transform = `scale(${(1 + 0.04 * climb * (1 - collapse)).toFixed(4)})`;
      reveal(notes[0], out(seg(s, 0.06, 0.1)));
      reveal(notes[1], out(seg(s, 0.1, 0.14)));

      const ck = inout(seg(s, 0.05, 0.16));
      cursor.style.opacity = (out(seg(s, 0.04, 0.07)) * (1 - seg(s, 0.17, 0.21))).toFixed(3);
      cursor.style.transform = `translate(${(560 - 70 * ck).toFixed(1)}px, ${(40 + 210 * ck).toFixed(1)}px)`;

      hint.style.opacity = (seg(t, 2.15, 2.55) * (1 - seg(s, 0, 0.02))).toFixed(3);

      h2.style.opacity = s > 0.27 ? "1" : "0";
      blur(h2s[0], out(seg(s, 0.28, 0.34)));
      blur(h2s[1], out(seg(s, 0.31, 0.37)));

      const shown = out(seg(s, 0.32, 0.4));
      pic.style.opacity = shown.toFixed(3);
      pic.style.filter = reduce ? "none" : `blur(${((1 - shown) * 10).toFixed(2)}px)`;
      panel.style.opacity = out(seg(s, 0.34, 0.42)).toFixed(3);
      const live = shown > 0.55;
      panel.style.pointerEvents = live ? "auto" : "none";
      pic.style.pointerEvents = live ? "auto" : "none";

      const sw = inout(seg(s, SPLIT - 0.04, SPLIT + 0.04));
      const ak = out(seg(s, 0.38, 0.45));
      copyA.style.opacity = (ak * (1 - sw)).toFixed(3);
      copyA.style.transform = `translateY(${((1 - ak) * 12 - sw * 16).toFixed(1)}px)`;
      copyA.style.filter = reduce ? "none" : `blur(${((1 - ak) * 6 + sw * 8).toFixed(2)}px)`;
      copyB.style.opacity = sw.toFixed(3);
      copyB.style.transform = `translateY(${((1 - sw) * 16).toFixed(1)}px)`;
      copyB.style.filter = reduce ? "none" : `blur(${((1 - sw) * 8).toFixed(2)}px)`;
      tab0.classList.toggle("is-off", sw > 0.5);
      tab1.classList.toggle("is-off", sw <= 0.5);
      bar0.style.width = `${(seg(s, 0.4, SPLIT) * 100).toFixed(2)}%`;
      bar1.style.width = `${(seg(s, SPLIT, 1) * 100).toFixed(2)}%`;

      const gk = out(seg(s, 0.4, 0.48));
      glass.style.opacity = (gk * (1 - sw)).toFixed(3);
      glass.style.transform = `translateY(${((1 - gk) * 16).toFixed(1)}px) scale(${(0.97 + gk * 0.03 - sw * 0.03).toFixed(4)})`;
      glass.style.filter = reduce ? "none" : `blur(${((1 - gk) * 8 + sw * 8).toFixed(2)}px)`;
      blur(gmsg, out(seg(s, 0.45, 0.5)), 6, 0);
      blur(glook, out(seg(s, 0.5, 0.54)), 6, 0);
      const fk = out(seg(s, 0.54, 0.58));
      gfound.style.opacity = fk.toFixed(3);
      gfound.style.transform = `translateY(${((1 - fk) * 8).toFixed(1)}px)`;
      reveal(found[0], out(seg(s, 0.59, 0.64)));
      reveal(found[1], out(seg(s, 0.64, 0.69)));

      tools.forEach((el, i) => {
        const k = out(seg(s, SPLIT + 0.02 + i * 0.028, SPLIT + 0.1 + i * 0.028));
        el.style.opacity = k.toFixed(3);
        el.style.transform = `translateY(${((1 - k) * 14).toFixed(1)}px) scale(${(0.96 + k * 0.04).toFixed(4)})`;
        el.style.filter = reduce ? "none" : `blur(${((1 - k) * 6).toFixed(2)}px)`;
      });
      const wk = out(seg(s, 0.9, 0.95));
      wire.style.opacity = wk.toFixed(3);
      wire.style.transform = `scaleY(${wk.toFixed(3)})`;
      const mk = out(seg(s, 0.93, 0.99));
      tested.style.opacity = mk.toFixed(3);
      tested.style.transform = `translateY(${((1 - mk) * 10).toFixed(1)}px)`;
      tested.style.filter = reduce ? "none" : `blur(${((1 - mk) * 6).toFixed(2)}px)`;
      land.style.transform = `scale(${(1 + 0.035 * seg(s, 0.4, 1)).toFixed(4)})`;
      const dk = inout(seg(s, 0.62, 0.97));
      dusk.style.opacity = dk.toFixed(3);
      stage.style.setProperty("--dusk", dk.toFixed(3));
      h2.style.color = `color-mix(in srgb, #e1e0cc ${(dk * 100).toFixed(1)}%, #121212)`;
      exit.style.opacity = seg(s, 0.94, 1).toFixed(3);
    };

    let raf = 0;
    let target = 0;
    let current = 0;
    const tick = () => {
      if (narrow()) {
        settle();
        raf = 0;
        return;
      }
      const t = LOADED;
      target = read();
      current += (target - current) * (reduce ? 1 : 0.12);
      if (Math.abs(target - current) < 0.0004) current = target;
      render(t, reduce ? target : current);
      const moving = !reduce && current !== target;
      raf = moving ? requestAnimationFrame(tick) : 0;
    };

    const wake = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const ro = new ResizeObserver(() => {
      layout();
      if (!narrow()) wake();
    });
    ro.observe(stage);
    layout();
    if (!narrow()) {
      current = target = read();
      render(LOADED, current);
    }

    const go = (s: number) => {
      if (narrow()) return;
      const passed = stage.getBoundingClientRect().top - root.getBoundingClientRect().top;
      window.scrollTo({ top: window.scrollY + s * travel - passed, behavior: reduce ? "auto" : "smooth" });
    };

    const on0 = () => go(0.56);
    const on1 = () => go(0.97);
    tab0.addEventListener("click", on0);
    tab1.addEventListener("click", on1);
    window.addEventListener("scroll", wake, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("scroll", wake);
      tab0.removeEventListener("click", on0);
      tab1.removeEventListener("click", on1);
    };
  }, []);

  return (
    <section ref={rootRef} className="relative bg-dusk-top" aria-label="Introduction">
      <style>{CSS}</style>
        <div ref={stageRef} className="hx-stage sticky top-16 z-10 h-[calc(100dvh-4rem)] overflow-hidden bg-[#d7e8f2]">
        <div className="hx-atmosphere" aria-hidden />
        <div className="hx-dusk" id="hx-dusk" aria-hidden />
        <div ref={fitRef} className="hx-fit">
          <section className="hx-hero" id="hx-hero">
            <div className="hx-scene" id="hx-scene">
              <div className="hx-board" id="hx-board" aria-hidden>
                <div className="hx-who">
                  <LogoMark className="size-7" />
                  <div>
                    <b>Today</b>
                    <small>6 jobs on the board</small>
                  </div>
                </div>
                <div className="hx-kicker hx-mono">Sample</div>
                <div className="hx-metrics">
                  <div className="hx-metric hx-m1">
                    <span>To call</span>
                    <strong>3</strong>
                    <small>new leads</small>
                  </div>
                  <div className="hx-metric hx-m2">
                    <span>To chase</span>
                    <strong>5</strong>
                    <small>open quotes</small>
                  </div>
                  <div className="hx-metric hx-m3">
                    <span>On site</span>
                    <strong>2</strong>
                    <small>crews out</small>
                  </div>
                </div>
                <div className="hx-day">
                  <div>
                    <b>Marcus Lee</b>
                    <span>9:10</span>
                  </div>
                  <div>
                    <b>Oak St</b>
                    <span>10:30</span>
                  </div>
                  <div>
                    <b>Invoice 1842</b>
                    <span>Ready</span>
                  </div>
                </div>
                <div className="hx-note" id="hx-note">
                  <p className="who">Jordan, your launch lead</p>
                  <p className="hx-more">Day 3 of 7. Your stages are in, in your words.</p>
                  <p className="hx-more">Thursday we train the team on your real jobs.</p>
                </div>
                <div className="hx-cur" id="hx-cur">
                  <svg viewBox="0 0 16 16" aria-hidden>
                    <path
                      d="M2 1.5l11.5 6.2-5.2 1.3-2.4 4.9z"
                      fill="#1e1e1e"
                      stroke="#fff"
                      strokeWidth="1.2"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>Jordan</span>
                </div>
              </div>
            </div>

            <div className="hx-badge" id="hx-badge">
              <LogoMark className="size-5" />
              <span>Live in about seven days</span>
            </div>
            <h1 className="hx-h1 hx-serif" id="hx-h1">
              <span>Your business.</span>
              <span className="em">Your way.</span>
              <span>Your software.</span>
            </h1>
            <div className="hx-cta" id="hx-cta">
              <Link href={ctas.primary.href} className="hx-btn" data-track="home-hero:primary">
                {ctas.primary.label}
              </Link>
              <Link href={ctas.secondary.href} className="hx-quiet" data-track="home-hero:secondary">
                {ctas.secondary.label}
              </Link>
            </div>
            <div className="hx-hint" id="hx-hint" aria-hidden>
              <i />
            </div>
            <h2 className="hx-h2 hx-serif" id="hx-h2">
              <span>Set up with you.</span>
              <span className="em">Live in about a week.</span>
            </h2>
          </section>

          <section className="hx-panel" id="hx-panel">
            <div className="hx-tabs">
              <button type="button" className="hx-tab" id="hx-tab0">
                <b>The first week</b>
                <small>Discovery to launch</small>
                <span className="hx-bar">
                  <i id="hx-bar0" />
                </span>
              </button>
              <button type="button" className="hx-tab is-off" id="hx-tab1">
                <b>Your tools</b>
                <small>Email, calendar, accounting</small>
                <span className="hx-bar">
                  <i id="hx-bar1" />
                </span>
              </button>
              <Link href="/features" className="hx-tab is-off">
                <b>On site</b>
                <small>What the crew sees</small>
                <span className="hx-bar" />
              </Link>
              <Link href="/how-it-works" className="hx-tab is-off">
                <b>After go-live</b>
                <small>A named person</small>
                <span className="hx-bar" />
              </Link>
            </div>
            <div className="hx-copy" id="hx-copy-a">
              <h3 className="hx-serif">The first week</h3>
              <p>
                About four hours of your time. We learn how you book jobs, move your customers, and train the team on
                your own work.
              </p>
              <Link href={ctas.secondary.href} data-track="home-hero:week">
                {ctas.secondary.label}
              </Link>
            </div>
            <div className="hx-copy" id="hx-copy-b">
              <h3 className="hx-serif">Your tools</h3>
              <p>
                Email, calendar, accounting and the lead forms you already use. We connect them and test each one
                before you go live.
              </p>
              <Link href="/integrations" data-track="home-hero:tools">
                See integrations
              </Link>
            </div>
          </section>

          <section className="hx-pic" id="hx-pic" aria-hidden>
            <div className="hx-land" id="hx-land" />
            <div className="hx-glass" id="hx-glass">
              <div className="hx-person">
                <i>J</i>
                <div>
                  <b>Jordan</b>
                  <small>Your launch lead · day 3 of 7</small>
                </div>
              </div>
              <p className="hx-gmsg" id="hx-gmsg">
                Your job stages are in. Thursday we train the team on your real jobs.
              </p>
              <div className="hx-glook" id="hx-glook">
                <i className="hx-spin" />
                Checking a sample of your customers
              </div>
              <div className="hx-gfound" id="hx-gfound">
                <p>Ready for you to look over.</p>
                <p className="hx-more">Duplicates pulled out. Names and numbers tidied.</p>
                <p className="hx-more">Nothing goes live until you say the sample looks right.</p>
              </div>
            </div>
            <div className="hx-tools" id="hx-tools">
              {TOOLS.map((tool) => (
                <div className="hx-tool" key={tool.title}>
                  <tool.icon strokeWidth={1.75} />
                  <div>
                    <b>{tool.title}</b>
                    <small>{tool.body}</small>
                  </div>
                </div>
              ))}
            </div>
            <div className="hx-wire" id="hx-wire" />
            <div className="hx-tested" id="hx-tested">
              Tested before you go live
            </div>
          </section>
        </div>
        <div
          id="hx-exit"
          aria-hidden
          className="pointer-events-none absolute inset-0 z-30 bg-dusk-top"
          style={{ opacity: 0 }}
        />
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -bottom-px z-20 h-48 bg-gradient-to-b from-transparent to-dusk-top"
      />
    </section>
  );
}
