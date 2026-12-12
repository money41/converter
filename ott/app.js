const $ = (s) => document.querySelector(s);
let items = [];
let saved = new Set(JSON.parse(localStorage.getItem("moviepick-saved") || "[]"));
let watched = new Set(JSON.parse(localStorage.getItem("moviepick-watched") || "[]"));

const safe = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const searchUrl = (base, q) => base + encodeURIComponent(q || "");
const linkMap = {
  imdb: q => searchUrl("https://www.imdb.com/find/?q=", q),
  rt: q => searchUrl("https://www.rottentomatoes.com/search?search=", q),
  letterboxd: q => searchUrl("https://letterboxd.com/search/", q)
};
function persist() {
  localStorage.setItem("moviepick-saved", JSON.stringify([...saved]));
  localStorage.setItem("moviepick-watched", JSON.stringify([...watched]));
  $("#saved-count").textContent = saved.size;
  renderSaved();
}
function genres() {
  const all = [...new Set(items.flatMap(x => x.genres || []))].sort();
  $("#genre-filter").innerHTML = '<option value="">모든 장르</option>' + all.map(g => `<option>${safe(g)}</option>`).join("");
}
function card(item) {
  const isSaved = saved.has(item.id);
  return `<article class="movie-card" data-open="${safe(item.id)}">
    <div class="movie-top"><span class="type-pill">${safe(item.type)}</span>
      <button class="save-btn ${isSaved ? "saved" : ""}" data-save="${safe(item.id)}" aria-label="관심 작품 저장">${isSaved ? "♥" : "♡"}</button></div>
    <h3>${safe(item.title)}</h3><div class="movie-meta">${safe(item.year)} · ${safe(item.genres.join(" · "))} · ${safe(item.runtime)}</div>
    <p class="movie-desc">${safe(item.synopsis)}</p>
    <div class="tags">${(item.tags || []).slice(0,2).map(t=>`<span class="tag">${safe(t)}</span>`).join("")}</div>
    <div class="card-foot"><span>${watched.has(item.id) ? "시청 완료" : "상세 정보 보기"}</span><span>자세히 보기 ↗</span></div>
  </article>`;
}
function renderFeatured() {
  const picks = items.filter(x => (x.featured || []).includes("오늘의 추천")).slice(0,3);
  $("#featured").innerHTML = picks.map(x => `<article class="feature-card" data-open="${safe(x.id)}">
    <div><span class="feature-tag">${safe((x.featured || ["추천"])[0])}</span><h3>${safe(x.title)}</h3><p>${safe(x.reason)}</p></div>
    <div class="feature-bottom"><span>${safe(x.type)} · ${safe(x.year)}</span><span>작품 보기 ↗</span></div>
  </article>`).join("");
}
function filtered() {
  const q = $("#search").value.trim().toLowerCase();
  const type = $("#type-filter").value, genre = $("#genre-filter").value;
  let out = items.filter(x => {
    const hay = [x.title,x.originalTitle,x.synopsis,x.reason,...x.genres,...x.tags].join(" ").toLowerCase();
    return (!q || hay.includes(q)) && (!type || x.type === type) && (!genre || x.genres.includes(genre));
  });
  const sort = $("#sort-filter").value;
  if (sort === "newest") out.sort((a,b)=>b.year-a.year);
  if (sort === "title") out.sort((a,b)=>a.title.localeCompare(b.title,"ko"));
  if (sort === "recommended") out.sort((a,b)=>(b.featured?.includes("오늘의 추천")||0)-(a.featured?.includes("오늘의 추천")||0));
  return out;
}
function renderCatalog() {
  const list = filtered();
  $("#catalog").innerHTML = list.map(card).join("");
  $("#result-count").textContent = `${list.length}개 작품`;
  $("#empty").classList.toggle("hidden", list.length !== 0);
}
function renderSaved() {
  const list = items.filter(x => saved.has(x.id));
  $("#saved-list").innerHTML = list.length ? list.map(x=>`<span class="saved-chip">${safe(x.title)} · ${safe(x.year)}</span>`).join("") : '<p class="muted">아직 저장한 작품이 없어.</p>';
}
function openDetail(id) {
  const x = items.find(v=>v.id===id); if (!x) return;
  const links = x.links || {};
  $("#detail-content").innerHTML = `
    <span class="detail-kicker">${safe(x.type)} · CONTENT GUIDE</span>
    <h2 class="detail-title">${safe(x.title)}</h2>
    <div class="detail-meta">${safe(x.originalTitle)} · ${safe(x.year)} · ${safe(x.country)} · ${safe(x.runtime)}</div>
    <div class="tags" style="margin-top:14px">${x.genres.map(g=>`<span class="tag">${safe(g)}</span>`).join("")}</div>
    <p class="detail-synopsis">${safe(x.synopsis)}</p>
    <div class="detail-reason"><strong>추천 이유</strong><br>${safe(x.reason)}</div>
    <p class="detail-meta" style="margin-top:17px">OTT 제공 여부: 확인된 정보 없음</p>
    <div class="detail-links">
      <a target="_blank" rel="noopener noreferrer" href="${linkMap.imdb(links.imdb || x.title)}">IMDb에서 확인 ↗</a>
      <a target="_blank" rel="noopener noreferrer" href="${linkMap.rt(links.rt || x.title)}">Rotten Tomatoes ↗</a>
      <a target="_blank" rel="noopener noreferrer" href="${linkMap.letterboxd(links.letterboxd || x.title)}">Letterboxd ↗</a>
    </div>
    <button class="detail-save" data-save="${safe(x.id)}">${saved.has(x.id) ? "관심 작품 해제" : "관심 작품에 저장"}</button>
    <button class="detail-save" style="margin-left:7px;background:#303640;color:#e6e9ed" data-watched="${safe(x.id)}">${watched.has(x.id) ? "시청 완료 취소" : "시청 완료 표시"}</button>`;
  $("#detail-dialog").showModal();
}
function toggleSave(id) { saved.has(id) ? saved.delete(id) : saved.add(id); persist(); renderCatalog(); }
function toggleWatched(id) { watched.has(id) ? watched.delete(id) : watched.add(id); persist(); renderCatalog(); if ($("#detail-dialog").open) openDetail(id); }
document.addEventListener("click", e => {
  const save = e.target.closest("[data-save]");
  if (save) { e.stopPropagation(); const id=save.dataset.save; toggleSave(id); if ($("#detail-dialog").open) openDetail(id); return; }
  const watch = e.target.closest("[data-watched]");
  if (watch) { e.stopPropagation(); toggleWatched(watch.dataset.watched); return; }
  const open = e.target.closest("[data-open]");
  if (open) openDetail(open.dataset.open);
});
["search","type-filter","genre-filter","sort-filter"].forEach(id => $("#"+id).addEventListener(id==="search"?"input":"change", renderCatalog));
$("#dialog-close").addEventListener("click", ()=>$("#detail-dialog").close());
$("#detail-dialog").addEventListener("click", e => { if (e.target === $("#detail-dialog")) $("#detail-dialog").close(); });

fetch("./content.json").then(r=>{if(!r.ok)throw new Error("content.json을 읽을 수 없어");return r.json();}).then(data=>{
  items = Array.isArray(data) ? data : [];
  genres(); renderFeatured(); renderCatalog(); persist();
}).catch(err=>{
  $("#catalog").innerHTML = `<p class="muted">${safe(err.message)}. 파일을 웹 서버 또는 GitHub Pages에서 열어줘.</p>`;
});
