const MASTER_LIBRARY = {

  "CURSED & HORROR": [
    ["Cursed Image", "cursed image, unsettling, low quality flash, liminal space"],
    ["Analog Horror", "analog horror, vhs noise, tape distortion, found footage"],
    ["Silent Hill", "foggy horror, rust and decay, psychological atmosphere"],
    ["Eldritch", "lovecraftian cosmic horror, ancient gods, dark nebula"],
    ["Backrooms", "yellow lighting, liminal space, infinite office, damp carpet"],
    ["Body Horror", "grotesque transformation, organic distortion, unsettling anatomy"],
    ["Occult", "ritual symbols, arcane sigils, candlelight darkness"],
    ["Dark Fantasy", "grim fantasy, cursed lands, ominous sky"],
    ["Zombie Decay", "post-apocalyptic rot, undead, desaturated grime"],
    ["Nightmare Fuel", "distorted reality, uncanny forms, dread"]
  ],

  "CYBERPUNK & FUTURE": [
    ["Cyberpunk Neon", "cyberpunk city, neon lights, rain, tech noir"],
    ["Blade Runner", "futuristic noir, neon haze, dystopian skyline"],
    ["Tech Noir", "high contrast neon, futuristic shadows"],
    ["Post-Cyberpunk", "clean futurism, advanced society, soft neon"],
    ["AI Core", "artificial intelligence, glowing neural networks"],
    ["Mecha", "giant robots, industrial armor, sci-fi scale"],
    ["Synthwave", "retro future, neon grid, 1980s sci-fi"],
    ["Solarpunk", "eco futurism, greenery, optimistic future"],
    ["Biopunk", "organic tech, bio-engineered forms"],
    ["Nanotech", "microscopic machines, glowing circuits"]
  ],

  "DIGITAL & MODERN ART": [
    ["Glitchcore", "digital distortion, datamosh, RGB split"],
    ["Vaporwave", "pastel neon, retro nostalgia, surreal internet art"],
    ["Fractal", "infinite patterns, recursive geometry"],
    ["Abstract 3D", "modern abstract 3d shapes, smooth gradients"],
    ["Low Poly", "low poly geometry, faceted surfaces"],
    ["Voxel Art", "voxel 3d, minecraft-like blocks"],
    ["Isometric", "isometric perspective, clean geometry"],
    ["Vector Art", "flat vector illustration, crisp lines"],
    ["Generative Art", "algorithmic patterns, procedural design"],
    ["Concept Art", "game concept art, cinematic design"]
  ],

  "CLASSIC ART STYLES": [
    ["Oil Painting", "oil painting, rich brush strokes, canvas texture"],
    ["Baroque", "baroque painting, dramatic lighting, ornate detail"],
    ["Renaissance", "renaissance realism, classical composition"],
    ["Impressionist", "soft brush strokes, light focused painting"],
    ["Expressionist", "emotional distortion, bold colors"],
    ["Surrealism", "dreamlike imagery, impossible objects"],
    ["Cubism", "fragmented geometry, multiple perspectives"],
    ["Art Nouveau", "ornamental curves, floral elegance"],
    ["Ukiyo-e", "japanese woodblock print, flat colors"],
    ["Ink Wash", "sumi-e ink painting, minimal strokes"]
  ],

  "PHOTOGRAPHY & CINEMA": [
    ["Cinematic", "cinematic lighting, shallow depth of field"],
    ["IMAX", "ultra wide cinematic frame, epic scale"],
    ["35mm Film", "35mm film photography, grain, natural colors"],
    ["Polaroid", "polaroid photo, washed colors, instant film"],
    ["Vintage Film", "kodak portra, grainy analog photo"],
    ["HDR Photo", "high dynamic range, ultra detailed"],
    ["Street Photography", "urban candid photography"],
    ["Fashion Editorial", "high fashion photography, studio lighting"],
    ["Portrait Lens", "85mm portrait lens, creamy bokeh"],
    ["Macro", "macro photography, extreme detail"]
  ],

  "FANTASY & MYTH": [
    ["High Fantasy", "epic fantasy, magical atmosphere"],
    ["Dark Souls", "dark medieval fantasy, ruined castles"],
    ["Mythological", "ancient myths, gods and legends"],
    ["Dragoncore", "dragons, fire, epic scale"],
    ["Fairy Tale", "storybook fantasy, whimsical"],
    ["Elven Realm", "ethereal forests, glowing magic"],
    ["Demonic", "hellfire, demonic entities"],
    ["Angelic", "divine light, celestial beings"],
    ["Rune Magic", "glowing runes, arcane symbols"],
    ["Sword & Sorcery", "heroic fantasy, pulp style"]
  ],

  "MATERIAL & RENDER": [
    ["Liquid Metal", "chrome liquid metal, reflective"],
    ["Glass", "transparent glass, refraction"],
    ["Marble", "polished marble sculpture"],
    ["Gold Foil", "ornate gold texture, luxury"],
    ["Clay Render", "clay model render, soft matte"],
    ["Subsurface Skin", "realistic skin subsurface scattering"],
    ["Octane Render", "octane render, hyper realistic"],
    ["Unreal Engine", "unreal engine 5, real-time render"],
    ["Ray Traced", "ray tracing, global illumination"],
    ["Plastic Toy", "toy-like plastic render"]
  ],

  "RETRO & ERA": [
    ["8-Bit", "8-bit pixel art, NES style"],
    ["16-Bit", "16-bit pixel art, SNES style"],
    ["90s Anime", "1990s anime cel shading"],
    ["80s Sci-Fi", "retro sci-fi movie poster"],
    ["Vintage Poster", "mid-century poster art"],
    ["Art Deco", "1920s art deco geometry"],
    ["Dieselpunk", "dieselpunk retro futurism"],
    ["Steampunk", "steam powered machines, brass gears"],
    ["Y2K", "early 2000s digital aesthetic"],
    ["Retro Game UI", "old video game interface"]
  ],

  "EXPERIMENTAL & WEIRD": [
    ["Liminal", "liminal space, uncanny emptiness"],
    ["Dreamcore", "surreal dreamlike nostalgia"],
    ["Weirdcore", "strange unsettling internet art"],
    ["Psychedelic", "trippy colors, hallucination visuals"],
    ["Escher Style", "impossible geometry, paradox"],
    ["Cosmic Scale", "vast universe, incomprehensible size"],
    ["Minimalist", "extreme minimal composition"],
    ["Maximalist", "overloaded detail, chaos"],
    ["Noise Art", "visual noise, randomness"],
    ["AI Abstract", "machine generated abstraction"]
  ]

};


let activeView = 'thoughts';
let sessionData = { thoughts: [], visions: [] };
let exportCount = 0; 
const copySVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>`;

// Initialize Styles
const select = document.getElementById('vision-style');
if (select) {
    for (const [cat, styles] of Object.entries(MASTER_LIBRARY)) {
        const group = document.createElement('optgroup'); group.label = cat;
        styles.forEach(([name, val]) => {
            const opt = document.createElement('option'); opt.value = val; opt.textContent = name; opt.dataset.name = name;
            group.appendChild(opt);
        });
        select.appendChild(group);
    }
}

function showToast(msg) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div'); toast.className = 'toast'; toast.textContent = msg;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
}

function copyToClipboard(text, successMsg) {
    navigator.clipboard.writeText(text).then(() => showToast(successMsg));
}

function switchView(view) {
    activeView = view;
    // Remove active from all
    document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    
    // Add to target
    document.getElementById(`${view}-panel`).classList.add('active');
    document.getElementById(`tab-${view}`).classList.add('active');
    
    // Toggle the style selector visibility
    const extras = document.getElementById('vision-extras');
    if (extras) extras.style.display = (view === 'visions') ? 'block' : 'none';
}

function autoExpand(field) { field.style.height = 'inherit'; field.style.height = `${field.scrollHeight}px`; }

async function handleExecution() {
    const input = document.getElementById('user-input');
    const prompt = input.value.trim();
    if (!prompt) return;
    input.value = ''; input.style.height = 'inherit';

    if (activeView === 'thoughts') renderThought(prompt);
    else renderVision(prompt);
}

// Logic for New Chats
async function renderThought(prompt) {
    const stream = document.getElementById('thought-stream');
    const uWrap = document.createElement('div'); uWrap.className = 'msg-wrapper';
    uWrap.innerHTML = `<div class="user-bubble">
        <button class="bubble-copy-btn" onclick="copyToClipboard('${prompt.replace(/'/g, "\\'")}', 'Prompt Copied')">${copySVG}</button>
        ${prompt}
    </div>`;
    stream.appendChild(uWrap);

    const aWrap = document.createElement('div'); aWrap.className = 'msg-wrapper';
    aWrap.innerHTML = `<div class="ai-bubble"><div class="ai-content"><i>Syncing...</i></div></div>`;
    stream.appendChild(aWrap);
    aWrap.scrollIntoView({ behavior: 'smooth' });

    try {
        const res = await fetch("https://text.pollinations.ai/", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ messages: [{ role: "user", content: prompt }] })
        });
        const text = await res.text();
        const aiBubble = aWrap.querySelector('.ai-bubble');
        aiBubble.querySelector('.ai-content').innerHTML = marked.parse(text);
        
        const copyBtn = document.createElement('button');
        copyBtn.className = 'bubble-copy-btn';
        copyBtn.innerHTML = copySVG;
        copyBtn.onclick = () => copyToClipboard(text, 'Response Copied');
        aiBubble.prepend(copyBtn);

        sessionData.thoughts.push({ prompt, response: text });
    } catch { aWrap.querySelector('.ai-content').textContent = "Link Lost."; }
}

// Logic for New Visions
function renderVision(prompt) {
    const sEl = document.getElementById('vision-style');
    const styleVal = sEl.value;
    const styleName = sEl.options[sEl.selectedIndex].dataset.name || "Standard";
    const fullPrompt = styleVal === "Standard" ? prompt : `${prompt}, ${styleVal}`;
    const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(fullPrompt)}?seed=${Math.floor(Math.random()*1e6)}&nologo=true&width=1024&height=1024`;
    
    rebuildVisionUI(fullPrompt, url, styleName, true); // true = prepend for new items
    sessionData.visions.push({ prompt: fullPrompt, url, style: styleName });
}

// Helper: Makes items actually appear in the UI (Used by both New and Imported)
// Helper: Makes items actually appear in the UI (Updated with Red Loader)
function rebuildVisionUI(prompt, url, styleName, isNew = false) {
    const grid = document.getElementById('gallery-grid');
    const card = document.createElement('div');
    card.className = 'vision-card';
    
    // Initial HTML with Loader and hidden image
    card.innerHTML = `
        <div class="style-badge">${styleName}</div>
        <div class="loader-container" id="loader-${url}">
            <div class="spinner"></div>
        </div>
        <img src="${url}" id="img-${url}" style="display:none; cursor:pointer" 
             onclick="window.open('${url}')" 
             onload="document.getElementById('loader-${url}').remove(); this.style.display='block'">
        <div class="card-footer">
            <button class="btn-action" onclick="copyToClipboard('${prompt.replace(/'/g, "\\'")}', 'Prompt Copied')">Prompt</button>
            <button class="btn-action" onclick="copyToClipboard('${url}', 'URL Copied')">Link</button>
            <button class="btn-action" style="grid-column: span 2" onclick="renderVision('${prompt}')">Remix Pattern</button>
        </div>`;
    
    if (isNew) grid.prepend(card);
    else grid.appendChild(card);
}

function rebuildThoughtUI(prompt, response) {
    const stream = document.getElementById('thought-stream');
    const wrap = document.createElement('div'); wrap.className = 'msg-wrapper';
    wrap.innerHTML = `
        <div class="user-bubble">
            <button class="bubble-copy-btn" onclick="copyToClipboard('${prompt.replace(/'/g, "\\'")}', 'Prompt Copied')">${copySVG}</button>
            ${prompt}
        </div>
        <div class="ai-bubble" style="margin-top:10px">
            <button class="bubble-copy-btn" onclick="copyToClipboard('${response.replace(/'/g, "\\'")}', 'Response Copied')">${copySVG}</button>
            <div class="ai-content">${marked.parse(response)}</div>
        </div>`;
    stream.appendChild(wrap);
}

// BigStrib AI Naming Logic
function exportData() {
    exportCount++;
    const fileName = exportCount === 1 ? "BigStrib AI.json" : `BigStrib AI (${exportCount}).json`;
    const blob = new Blob([JSON.stringify(sessionData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = fileName; a.click();
    showToast(`Saved as ${fileName}`);
}

// Import Logic with Auto-Tab Switching
function importSession(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
        try {
            const data = JSON.parse(event.target.result);
            sessionData = data;
            document.getElementById('thought-stream').innerHTML = '';
            document.getElementById('gallery-grid').innerHTML = '';

            if (data.thoughts?.length > 0) data.thoughts.forEach(t => rebuildThoughtUI(t.prompt, t.response));
            if (data.visions?.length > 0) data.visions.forEach(v => rebuildVisionUI(v.prompt, v.url, v.style));

            // Smart Tab Select
            if (data.thoughts?.length > 0) switchView('thoughts');
            else if (data.visions?.length > 0) switchView('visions');

            showToast("Neural Session Synced");
        } catch (err) { showToast("Import Failed"); }
    };
    reader.readAsText(file);
}

document.getElementById('user-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleExecution(); }
});