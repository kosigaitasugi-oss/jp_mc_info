(() => {
  const groups = [
    ["はじめに", [["Minecraft Creator 日本語ガイド","/"],["アドオン開発の流れ","/guides/addon-development-workflow.html"],["開発環境の準備","/guides/getting-started/"],["パックの基本","/guides/packs/"],["manifest.json","/guides/manifest/"]]],
    ["アドオン制作", [["ビヘイビアーパック","/guides/packs/"],["リソースパック","/guides/packs/"],["カスタムエンティティ","/guides/entities/"],["カスタムブロック","/guides/custom-blocks/"],["カスタムアイテム","/guides/custom-items/"],["クラフトレシピ","/guides/recipes/"],["Loot Tables","/guides/loot-tables/"],["NPC・ダイアログ","/guides/npcs/"],["パーティクル","/guides/particles/"],["アニメーション","/guides/animations/"]]],
    ["スクリプト", [["Script API入門","/guides/script-api/"],["イベントとsubscribe","/guides/script-events/"],["World・Player・Entity","/guides/script-objects/"],["フォームUI","/guides/script-ui/"],["GameTest","/guides/gametest/"]]],
    ["リファレンス", [["コマンド","/guides/commands/"],["Molang","/guides/molang/"],["JSON・スキーマ","/guides/json-schemas/"],["バニラコンテンツ一覧","/guides/vanilla-reference/"]]],
    ["ツール・資料", [["Block Wizard","/guides/block-wizard/"],["Entity Wizard","/guides/entity-wizard/"],["Bedrock Editor","/guides/bedrock-editor/"],["公式ドキュメント","https://learn.microsoft.com/en-us/minecraft/creator/?view=minecraft-bedrock-stable"]]]
  ];
  const base = new URL(document.currentScript.src).pathname.replace(/\/assets\/nav\.js$/, "");
  const path = location.pathname.replace(base, "").replace(/index\.html$/, "") || "/";
  const aside=document.createElement("aside"); aside.className="docs-sidebar"; aside.id="docs-sidebar";
  aside.innerHTML='<div class="sidebar-head"><a href="#">Minecraft Creator <small>日本語ガイド</small></a><button class="sidebar-close" aria-label="メニューを閉じる">×</button></div><div class="sidebar-search"><input type="search" placeholder="メニューを検索…" aria-label="メニューを検索"></div><nav aria-label="ドキュメント">';
  for(const [group,items] of groups){const section=document.createElement("section");section.className="sidebar-group";const h=document.createElement("h2");h.textContent=group;section.append(h);const ul=document.createElement("ul");for(const [label,url] of items){const li=document.createElement("li");const a=document.createElement("a");a.textContent=label;a.href=url.startsWith("/") ? base+url : url;if(url.startsWith("/") && (path===url || (url!=="/" && path.startsWith(url))))a.classList.add("active");li.append(a);ul.append(li)}section.append(ul);aside.querySelector("nav").append(section)}
  document.body.prepend(aside);
  aside.querySelector(".sidebar-head a").href = base + "/";
  const toggle=document.createElement("button");toggle.className="sidebar-toggle";toggle.textContent="☰ メニュー";toggle.setAttribute("aria-expanded","false");toggle.setAttribute("aria-controls","docs-sidebar");document.body.append(toggle);
  const close=()=>{aside.classList.remove("open");toggle.setAttribute("aria-expanded","false")};
  toggle.addEventListener("click",()=>{const open=aside.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open))});
  aside.querySelector(".sidebar-close").addEventListener("click",close);
  aside.querySelector(".sidebar-search input").addEventListener("input",e=>{const q=e.target.value.toLocaleLowerCase("ja");aside.querySelectorAll(".sidebar-group").forEach(g=>{let n=0;g.querySelectorAll("li").forEach(li=>{const show=li.textContent.toLocaleLowerCase("ja").includes(q);li.hidden=!show;if(show)n++});g.hidden=n===0})});
  document.addEventListener("keydown",e=>{if(e.key==="Escape")close()});
})();