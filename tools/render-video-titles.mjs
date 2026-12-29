/** Keep the static library in sync with the browser's video titles and posters. */
import '../video-names.js';
import '../original-video-names.js';
import '../video-title-map.js';
import '../video-titles.js';
const escape = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
export function renderWorkTitles(html,data) {
  const projects=new Map(data.projects.map(p=>[p.id,p]));
  return html.replace(/<article\b[^>]*data-project-id="([^"]+)"[^>]*>[\s\S]*?<\/article>/g,(article,id)=>{
    const p=projects.get(id);if(!p)return article;
    const { title, source } = globalThis.KixorVideoTitles.resolve(p);
    const label = source === 'unavailable' ? title : `Watch ${title}`;
    const poster = globalThis.KixorVideoTitles.poster(p);
    const options = globalThis.KixorVideoTitles.posterOptions(p);
    const image = poster ? `<img class="video-poster" src="${escape(poster)}" srcset="${options.srcset}" sizes="${options.sizes}" alt="" loading="lazy" decoding="async"><span class="video-duration">${options.duration}</span>` : '';
    return article
      .replace(/aria-label="Watch [^"]*"/, () => `aria-label="${escape(label)}"`)
      .replace(/<h2\b[^>]*>[\s\S]*?<\/h2>/, () => `<h2 title="${escape(title)}">${escape(title)}</h2>`)
      .replace(/(<span class="native-thumbnail film-thumb[^"]*">)(?:<img class="video-poster"[^>]*>)?(?:<span class="video-duration">[^<]*<\/span>)?/, (_, opening) => opening + image);
  });
}
