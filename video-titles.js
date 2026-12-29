/* Original titles and descriptive display titles keyed by the video source. */
(function (root) {
  'use strict';
  const videoExtension = /\.(?:mp4|mov|webm|m4v|avi|mkv|mxf|mts|m2ts|wmv|mpg|mpeg|3gp)$/i;
  const text = value => typeof value === 'string'
    ? value.replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, 500) : '';
  const generic = /^(?:watch video|open film|video|film|audio\/video player|untitled(?: video| film)?|google drive|sign in(?:.*)?|access denied|forbidden|not found)$/i;
  // Display titles for the known portfolio videos. Adobe entries also have local posters.
  const displayTitles = {
    "adobe:VWUruzIuyLp": "Velavan Properties • Customer Stories",
    "adobe:MqW2ISjFTBT": "Velavan Hyper City • A Neighbourhood Tour",
    "adobe:4ZPAsdnhg7m": "Velavan City • On Location",
    "adobe:9n7uCXzuAss": "A Visit to Velavan Properties",
    "adobe:-UyhDhSvg8x": "Plots Near Tuticorin Airport",
    "adobe:6QV3f9mrNgg": "54 Luxury Villas • Day to Night",
    "adobe:QEn5yL_UdB9": "Velavan City • Plot Pricing and Offers",
    "adobe:7M8oQ5Br2-N": "Buying a Plot • DTCP and RERA",
    "adobe:P2jnQdXRn4H": "Inside the Villa Community",
    "adobe:PasQT6YRUnN": "Charcoal Quality • From Carbon to Ash",
    "adobe:ADy7fs-yA38": "Inside a Charcoal Factory",
    "adobe:5gFFDLTToHm": "Charcoal Exports • Factory to Port",
    "adobe:4QMQqfXxq7s": "Cosmetic Procedures • What to Know",
    "adobe:9Iwt85Ks4Dw": "What’s Inside Boba Tea?",
    "adobe:VpJDDFMSyF3": "Growing Up With Screens",
    "adobe:LoIWMe_7_8W": "Government Apps and Digital IDs",
    "adobe:AX6Ap6BmGdF": "Why High Heels Have a Heel",
    "adobe:K5C2ttFaBSA": "Frustration Box • A Hands-On Demo",
    "adobe:4S6bEUBo225": "Bottled Drinks • A Taste Test",
    "adobe:-MfoLtwG6Xk": "Six Websites for Remote Jobs",
    "adobe:FTJFyiFHiGf": "Velavan Nagar • Roads and Streetlights",
    "adobe:HCTNuwLi2Sn": "A Tour of Affordable Plots",
    "adobe:MB3HPayG7gz": "How to Choose a Residential Plot",
    "adobe:9XkhbWouYdV": "Velavan Properties • Free Registration",
    "adobe:AuMce4XZMee": "Archery • An Illustrated History",
    "adobe:QTJB79C3Jda": "The History of Nail Extensions",
    "adobe:Q6SefFRYIW4": "Fashion Finds • In-Store Offers",
    "adobe:Irj3wGjg5Ny": "Drive With Sethu • Trichy and Latvia",
    "adobe:-EYjhh3Rnix": "Drive With Sethu • Understanding ADHD",
    "adobe:HuSwFSagXgE": "Business Growth and Scale",
    "adobe:JzfpzFKjdsL": "Drive With Sethu • Finding Harmony",
    "adobe:6UdDDSFqbI8": "Who Is Your Role Model?",
    "drive:1nMSQAS9wrAlWZ0x9whZBL4mDdpUHllux": "AI Video • Featured Reel"
  };
  const durations = {
    "adobe:VWUruzIuyLp": "1:24",
    "adobe:MqW2ISjFTBT": "2:22",
    "adobe:4ZPAsdnhg7m": "0:35",
    "adobe:9n7uCXzuAss": "0:24",
    "adobe:-UyhDhSvg8x": "0:28",
    "adobe:6QV3f9mrNgg": "0:16",
    "adobe:QEn5yL_UdB9": "0:23",
    "adobe:7M8oQ5Br2-N": "0:25",
    "adobe:P2jnQdXRn4H": "0:47",
    "adobe:PasQT6YRUnN": "0:48",
    "adobe:ADy7fs-yA38": "0:16",
    "adobe:5gFFDLTToHm": "0:30",
    "adobe:4QMQqfXxq7s": "0:48",
    "adobe:9Iwt85Ks4Dw": "0:33",
    "adobe:VpJDDFMSyF3": "1:14",
    "adobe:LoIWMe_7_8W": "0:46",
    "adobe:AX6Ap6BmGdF": "0:36",
    "adobe:K5C2ttFaBSA": "1:17",
    "adobe:4S6bEUBo225": "1:25",
    "adobe:-MfoLtwG6Xk": "0:30",
    "adobe:FTJFyiFHiGf": "0:40",
    "adobe:HCTNuwLi2Sn": "0:40",
    "adobe:MB3HPayG7gz": "0:20",
    "adobe:9XkhbWouYdV": "0:28",
    "adobe:AuMce4XZMee": "0:36",
    "adobe:QTJB79C3Jda": "0:39",
    "adobe:Q6SefFRYIW4": "0:57",
    "adobe:Irj3wGjg5Ny": "0:24",
    "adobe:-EYjhh3Rnix": "0:37",
    "adobe:HuSwFSagXgE": "0:37",
    "adobe:JzfpzFKjdsL": "1:36",
    "adobe:6UdDDSFqbI8": "0:46"
  };
  const catalog = root.KIXOR_ORIGINAL_VIDEO_NAMES || [];
  function baseName(value) {
    let name = text(value);
    if (!name || /^https?:\/\//i.test(name)) return '';
    try { if (/%[0-9a-f]{2}/i.test(name)) name = decodeURIComponent(name); } catch { /* Preserve literal %. */ }
    return name.replace(videoExtension, '').trim();
  }
  // Deliberately conservative: no fuzzy semantic matching, dropped numbers,
  // spell correction, export-suffix removal, or inferred category-to-name links.
  const signature = value => baseName(value).replace(/_/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
  const lookup = new Map();
  for (const name of catalog) {
    const key = signature(name);
    lookup.set(key, lookup.has(key) ? null : name);
  }
  function format(value) {
    const name = baseName(value);
    if (!name || generic.test(name)) return '';
    return lookup.get(signature(name)) || name;
  }
  function sourceKey(project = {}) {
    if (root.KixorVideoNames?.fromLocalPath(project.localVideo)) return 'local:' + project.localVideo;
    try {
      const u = new URL(project.embedUrl || project.externalUrl);
      if (u.protocol !== 'https:' || u.username || u.password || u.port) return '';
      if (u.hostname === 'www-ccv.adobe.io') {
        const m = u.pathname.match(/^\/v1\/player\/ccv\/([\w-]+)\/embed$/);
        return m ? 'adobe:' + m[1] : '';
      }
      if (u.hostname === 'drive.google.com') {
        const m = u.pathname.match(/^\/file\/d\/([\w-]+)\/(?:preview|view)$/);
        return m ? 'drive:' + m[1] : '';
      }
      if (u.hostname === 'www.youtube.com' || u.hostname === 'www.youtube-nocookie.com') {
        const m = u.pathname.match(/^\/embed\/([\w-]+)$/);
        return m ? 'youtube:' + m[1] : '';
      }
      if (u.hostname === 'player.vimeo.com') {
        const m = u.pathname.match(/^\/video\/(\d+)$/);
        return m ? 'vimeo:' + m[1] : '';
      }
    } catch { /* Missing source. */ }
    return '';
  }
  function resolve(project = {}) {
    const key = sourceKey(project);
    const map = root.KIXOR_VIDEO_TITLE_MAP || {};
    if (key && Object.hasOwn(map, key)) {
      const approved = text(map[key]);
      if (approved && !/^https?:\/\//i.test(approved)) return { title: approved, source: 'owner-confirmed' };
    }
    const Names = root.KixorVideoNames;
    const filename = Names?.fromMetadata(project) || Names?.fromLocalPath(project.localVideo) || '';
    for (const [raw, source] of [[filename, 'filename'], [Names?.sourceTitle(project.sourceTitle) ?? project.sourceTitle, 'source-title'], [Names?.sourceTitle(project.caption) ?? project.caption, 'caption']]) {
      const title = format(raw);
      if (title) return { title, source };
    }
    if (Object.hasOwn(displayTitles, key)) return { title: displayTitles[key], source: 'display-title' };
    return { title: 'Watch video', source: 'unavailable' };
  }
  const title = project => resolve(project).title;
  function poster(project) {
    const key = sourceKey(project);
    return key.startsWith('adobe:') && Object.hasOwn(displayTitles, key)
      ? `assets/video-posters/${key.slice('adobe:'.length)}.webp`
      : '';
  }
  function posterOptions(project) {
    const path = poster(project);
    if (!path) return null;
    const wide = project.ratio === '16/9';
    return {
      srcset: `${path} ${wide ? 1920 : 1080}w`,
      sizes: '(max-width: 430px) 90vw, (max-width: 760px) 44vw, (max-width: 1300px) 30vw, 380px',
      duration: durations[sourceKey(project)]
    };
  }
  root.KixorVideoTitles = Object.freeze({ format, resolve, title, poster, posterOptions, sourceKey, catalog });
})(typeof globalThis !== 'undefined' ? globalThis : window);
