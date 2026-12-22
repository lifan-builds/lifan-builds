const BUILD_DATA = {
  fmu: {
    name: 'Faster Mac Use (fmu)',
    route: 'clifan.com/faster-mac-use/',
    href: 'faster-mac-use/',
    art: 'assets/project-fmu-diagram.svg',
    command: 'uvx faster-mac-use mcp',
    repo: 'https://github.com/lifan-builds/faster-mac-use',
    repoLabel: 'lifan-builds/faster-mac-use ↗',
    summary: 'Background multi-cursor browser & macOS computer-use engine with zero-tab fmu site auto-learning, 171+ OpenCLI adapters over one MV3 bridge, and 2026 WebMCP.',
    pillars: ['local', 'agents', 'eval'],
    diagram: `
      <rect x="6" y="14" width="110" height="40" rx="6" fill="#13202c" stroke="#34d399" stroke-width="1.5"/>
      <text x="61" y="31" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="600" fill="#5eead4">AGENT REPL</text>
      <text x="61" y="44" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#cbd5e1">3-Cursor Swarm</text>
      <path d="M116 34 L182 14 M116 34 L182 34 M116 34 L182 54" stroke="#34d399" stroke-width="1.6" stroke-dasharray="5 4" class="signal-flow-line"/>
      <rect x="182" y="4" width="142" height="18" rx="4" fill="#13202c" stroke="#60a5fa" stroke-width="1.2"/>
      <text x="253" y="16" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#93c5fd">Chrome MV3 Tab #1 (bg)</text>
      <rect x="182" y="25" width="142" height="18" rx="4" fill="#13202c" stroke="#60a5fa" stroke-width="1.2"/>
      <text x="253" y="37" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#93c5fd">Chrome MV3 Tab #2 (bg)</text>
      <rect x="182" y="46" width="142" height="18" rx="4" fill="#13202c" stroke="#34d399" stroke-width="1.2"/>
      <text x="253" y="58" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#5eead4">macOS AX Native (fmu-ax)</text>
      <path d="M324 14 L388 34 M324 34 L388 34 M324 54 L388 34" stroke="#34d399" stroke-width="1.6" stroke-dasharray="5 4" class="signal-flow-line"/>
      <rect x="388" y="14" width="126" height="40" rx="6" fill="#13202c" stroke="#34d399" stroke-width="1.5"/>
      <text x="451" y="31" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="600" fill="#5eead4">268-TOK DELTA</text>
      <text x="451" y="44" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#cbd5e1">114× fewer · 0.0px</text>`,
    metrics: [
      { val: '114× fewer', lbl: 'Tokens vs @playwright/mcp' },
      { val: '0.0 px', lbl: 'Physical cursor drift' },
      { val: '326 ms', lbl: '3-agent parallel swarm' }
    ],
    trace: `<span class="tok-comment"># 3-agent background swarm across Chrome + macOS AX</span>\n<span class="tok-cmd">$ fmu</span> <span class="tok-str">'{"parallel":[{"agent":"a1","surface":"browser"},{"agent":"a2","surface":"app"}]}'</span>\n✓ 1,510 total tokens · 0 focus steals · clipboard intact`
  },
  autofill: {
    name: 'Agent Autofill',
    route: 'clifan.com/agent-autofill/',
    href: 'agent-autofill/',
    art: 'assets/project-autofill-diagram.svg',
    command: 'uv tool install agent-autofill',
    repo: 'agent-autofill/demo/',
    repoLabel: 'Interactive approval demo →',
    summary: 'Local-first personal vault and MCP broker for macOS agents. Share scoped fields, origin-bound logins, and 2FA codes with explicit human approval.',
    pillars: ['local', 'agents', 'eval'],
    diagram: `
      <rect x="6" y="14" width="108" height="40" rx="6" fill="#13202c" stroke="#34d399" stroke-width="1.5"/>
      <text x="60" y="31" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="600" fill="#5eead4">AES-GCM VAULT</text>
      <text x="60" y="44" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#cbd5e1">Local Keychain</text>
      <line x1="114" y1="34" x2="152" y2="34" stroke="#34d399" stroke-width="1.6" stroke-dasharray="5 4" class="signal-flow-line"/>
      <rect x="152" y="22" width="114" height="38" rx="6" fill="#13202c" stroke="#60a5fa" stroke-width="1.5"/>
      <text x="209" y="38" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="600" fill="#93c5fd">MCP BROKER</text>
      <text x="209" y="51" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#cbd5e1">Scoped Fields</text>
      <rect x="152" y="2" width="114" height="15" rx="3" fill="#2a1215" stroke="#f87171" stroke-width="1"/>
      <text x="209" y="12" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.8" fill="#fca5a5">✗ LLM Context (0 Secrets)</text>
      <line x1="266" y1="41" x2="304" y2="34" stroke="#f59e0b" stroke-width="1.6" stroke-dasharray="5 4" class="signal-flow-line"/>
      <rect x="304" y="14" width="100" height="40" rx="6" fill="#13202c" stroke="#f59e0b" stroke-width="1.5"/>
      <text x="354" y="31" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="600" fill="#fcd34d">HUMAN GATE ✓</text>
      <text x="354" y="44" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#cbd5e1">Origin Verified</text>
      <line x1="404" y1="34" x2="432" y2="34" stroke="#34d399" stroke-width="1.6" stroke-dasharray="5 4" class="signal-flow-line"/>
      <rect x="432" y="14" width="82" height="40" rx="6" fill="#13202c" stroke="#34d399" stroke-width="1.5"/>
      <text x="473" y="31" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="600" fill="#5eead4">1-TIME FILL</text>
      <text x="473" y="44" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#cbd5e1">DOM Injected</text>`,
    metrics: [
      { val: 'AES-GCM', lbl: 'Local encrypted vault' },
      { val: '1-time', lbl: 'Origin-bound handoff' },
      { val: '0:33 tour', lbl: 'Interactive web sandbox' }
    ],
    trace: `<span class="tok-comment"># Scoped MCP broker check before external submission</span>\n<span class="tok-cmd">mcp.call</span>(<span class="tok-str">"request_credential_use"</span>, { origin: <span class="tok-str">"portal.example"</span> })\n✓ Approved once by user · secret never enters model context`
  },
  quotaswitch: {
    name: 'QuotaSwitch',
    route: 'clifan.com/quotaswitch/',
    href: 'quotaswitch/',
    art: 'assets/project-quotaswitch-diagram.svg',
    command: 'go install github.com/lifan-builds/quotaswitch/cmd/quotaswitch@latest',
    repo: 'https://github.com/lifan-builds/quotaswitch',
    repoLabel: 'lifan-builds/quotaswitch ↗',
    summary: '30s multi-account rotator and local OpenAI-compatible gateway (127.0.0.1:18455/v1) for Antigravity (agy) and Codex with expiry-first API credit draining.',
    pillars: ['local', 'ml', 'agents'],
    diagram: `
      <rect x="6" y="6" width="128" height="24" rx="5" fill="#13202c" stroke="#f59e0b" stroke-width="1.3"/>
      <text x="70" y="21" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#fcd34d">agy: Claude 0% (Exhausted)</text>
      <rect x="6" y="38" width="128" height="24" rx="5" fill="#13202c" stroke="#60a5fa" stroke-width="1.3"/>
      <text x="70" y="53" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#93c5fd">codex: 5h Quota &lt; 5%</text>
      <path d="M134 18 L186 34 M134 50 L186 34" stroke="#60a5fa" stroke-width="1.6" stroke-dasharray="5 4" class="signal-flow-line"/>
      <rect x="186" y="12" width="144" height="44" rx="7" fill="#13202c" stroke="#34d399" stroke-width="1.6"/>
      <text x="258" y="31" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="600" fill="#5eead4">30s AUTO-ROTATOR</text>
      <text x="258" y="45" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#cbd5e1">--provider=all · :18455</text>
      <path d="M330 34 L380 18 M330 34 L380 50" stroke="#34d399" stroke-width="1.6" stroke-dasharray="5 4" class="signal-flow-line"/>
      <rect x="380" y="6" width="134" height="24" rx="5" fill="#13202c" stroke="#34d399" stroke-width="1.3"/>
      <text x="447" y="21" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#5eead4">Waterfall -> Gemini 4 (100%)</text>
      <rect x="380" y="38" width="134" height="24" rx="5" fill="#13202c" stroke="#34d399" stroke-width="1.3"/>
      <text x="447" y="53" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#5eead4">Codex Account #2 Resumed</text>`,
    metrics: [
      { val: ':18455/v1', lbl: 'Local OpenAI gateway' },
      { val: '< 30ms', lbl: 'Expiry-first failover' },
      { val: '30s watch', lbl: 'Auto-rotate & resume' }
    ],
    trace: `<span class="tok-comment"># Local :18455/v1 gateway + expiry-first credit draining</span>\n<span class="tok-cmd">$ quotaswitch</span> gateway status\n✓ 127.0.0.1:18455/v1 healthy · draining expiring API credits · &lt;30ms failover`
  },
  clearcut: {
    name: 'Clearcut',
    route: 'clifan.com/clearcut/',
    href: 'clearcut/',
    art: 'assets/project-clearcut-diagram.svg',
    command: 'clearcut-hub serve --port 8760',
    repo: 'https://clearcut.clifan.com/',
    repoLabel: 'Launch Clearcut Hub ↗',
    summary: 'Multi-catalog specialist gear deal engine powering 5 worlds—Snow, Cycling, Tools, Camp, and Water—across 100 retailers.',
    pillars: ['local', 'eval'],
    diagram: `
      <rect x="6" y="12" width="114" height="44" rx="6" fill="#13202c" stroke="#60a5fa" stroke-width="1.4"/>
      <text x="63" y="30" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.6" font-weight="600" fill="#93c5fd">100 SPECIALISTS</text>
      <text x="63" y="43" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.8" fill="#cbd5e1">Shopify · WC · XO</text>
      <line x1="120" y1="34" x2="164" y2="34" stroke="#f59e0b" stroke-width="1.6" stroke-dasharray="5 4" class="signal-flow-line"/>
      <rect x="164" y="12" width="154" height="44" rx="6" fill="#13202c" stroke="#f59e0b" stroke-width="1.5"/>
      <text x="241" y="30" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="600" fill="#fcd34d">VARIANT + JUNK GATE</text>
      <text x="241" y="43" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.9" fill="#cbd5e1">My Locker · Exact Size</text>
      <path d="M318 34 L368 13 M318 34 L368 34 M318 34 L368 55" stroke="#34d399" stroke-width="1.6" stroke-dasharray="5 4" class="signal-flow-line"/>
      <rect x="368" y="4" width="146" height="18" rx="4" fill="#13202c" stroke="#34d399" stroke-width="1.2"/>
      <text x="441" y="16" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.1" fill="#5eead4">Snow · Bikes · Tools</text>
      <rect x="368" y="25" width="146" height="18" rx="4" fill="#13202c" stroke="#34d399" stroke-width="1.2"/>
      <text x="441" y="37" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.1" fill="#5eead4">Highline (Camp · 12)</text>
      <rect x="368" y="46" width="146" height="18" rx="4" fill="#13202c" stroke="#34d399" stroke-width="1.2"/>
      <text x="441" y="58" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.1" fill="#5eead4">Tideline (Water · 11)</text>`,
    metrics: [
      { val: '5 worlds', lbl: 'Snow · Bike · Tool · Camp · Water' },
      { val: '100 shops', lbl: 'Daily retailer snapshots' },
      { val: '1,412 tests', lbl: 'Variant & junk gates' }
    ],
    trace: `<span class="tok-comment"># Multi-catalog variant-bound clearance query</span>\n<span class="tok-cmd">$ clearcut-hub</span> serve --port 8760\n✓ 1,412 offline checks passed · 5 gear worlds ready`
  },
  echoframe: {
    name: 'EchoFrame',
    route: 'clifan.com/echoframe/',
    href: 'echoframe/',
    art: 'assets/project-echoframe-diagram.svg',
    command: 'git clone https://github.com/lifan-builds/echoframe.git',
    repo: 'https://github.com/lifan-builds/echoframe',
    repoLabel: 'lifan-builds/echoframe ↗',
    summary: 'Turn Amazon Echo Show (Vega OS & Fire OS) into an ad-free, zero-crop AI-curated iPhone photo frame with 1600×960 portrait diptychs and Juno DNS sinkholing.',
    pillars: ['local', 'ml', 'eval'],
    diagram: `
      <rect x="6" y="12" width="110" height="44" rx="6" fill="#13202c" stroke="#60a5fa" stroke-width="1.4"/>
      <text x="61" y="30" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.6" font-weight="600" fill="#93c5fd">IPHONE USB / DIR</text>
      <text x="61" y="43" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.9" fill="#cbd5e1">ImageCaptureCore</text>
      <line x1="116" y1="34" x2="156" y2="34" stroke="#f59e0b" stroke-width="1.6" stroke-dasharray="5 4" class="signal-flow-line"/>
      <rect x="156" y="12" width="152" height="44" rx="6" fill="#13202c" stroke="#f59e0b" stroke-width="1.5"/>
      <text x="232" y="30" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" font-weight="600" fill="#fcd34d">VISION + 16:10 DIPTYCH</text>
      <text x="232" y="43" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.9" fill="#cbd5e1">dHash · focal_xy · sRGB</text>
      <path d="M308 34 L354 15 M308 34 L354 53" stroke="#34d399" stroke-width="1.6" stroke-dasharray="5 4" class="signal-flow-line"/>
      <rect x="354" y="4" width="160" height="22" rx="4" fill="#2a1215" stroke="#f87171" stroke-width="1.2"/>
      <text x="434" y="18" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.0" fill="#fca5a5">✗ Juno trck.ahs / jet -&gt; 0.0.0.0</text>
      <rect x="354" y="42" width="160" height="22" rx="4" fill="#13202c" stroke="#34d399" stroke-width="1.3"/>
      <text x="434" y="56" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.1" fill="#5eead4">✓ 24/7 Echo Show (Mac Off)</text>`,
    metrics: [
      { val: '1600×960', lbl: 'Focal-safe portrait diptychs' },
      { val: '0 ads', lbl: 'Juno DNS + 3h Photo Frame' },
      { val: '0 daemons', lbl: 'Runs 24/7 with Mac closed' }
    ],
    trace: `<span class="tok-comment"># Curate iPhone library + verify Vega OS Juno ad sinkhole</span>\n<span class="tok-cmd">$ python3</span> scripts/configure_alexa_ad_free.py --verify-dns 192.168.1.1\n✓ trck.ahs &amp; prod.na.jet.amazon -&gt; 0.0.0.0 · 390 16:10 slides live`
  },
  freshpowder: {
    name: 'FreshPowder',
    route: 'clifan.com/freshpowder/',
    href: 'freshpowder/',
    art: 'assets/project-freshpowder-diagram.svg',
    command: 'open https://freshpowder.clifan.com/',
    repo: 'https://freshpowder.clifan.com/',
    repoLabel: 'Launch live deal finder ↗',
    summary: 'Ski and snowboard deal aggregator across 28 North American retailers, normalized across USD/CAD and filtered by exact size and budget.',
    pillars: ['local', 'eval'],
    diagram: `
      <rect x="6" y="4" width="112" height="18" rx="4" fill="#13202c" stroke="#60a5fa" stroke-width="1.2"/>
      <text x="62" y="16" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#93c5fd">evo · Backcountry</text>
      <rect x="6" y="25" width="112" height="18" rx="4" fill="#13202c" stroke="#60a5fa" stroke-width="1.2"/>
      <text x="62" y="37" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#93c5fd">Corbetts · Oberson (CAD)</text>
      <rect x="6" y="46" width="112" height="18" rx="4" fill="#13202c" stroke="#60a5fa" stroke-width="1.2"/>
      <text x="62" y="58" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#93c5fd">+24 Specialty Shops</text>
      <path d="M118 13 L176 34 M118 34 L176 34 M118 55 L176 34" stroke="#60a5fa" stroke-width="1.6" stroke-dasharray="5 4" class="signal-flow-line"/>
      <rect x="176" y="12" width="154" height="44" rx="6" fill="#13202c" stroke="#f59e0b" stroke-width="1.5"/>
      <text x="253" y="31" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" font-weight="600" fill="#fcd34d">ENTITY + FX ENGINE</text>
      <text x="253" y="44" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#cbd5e1">USD/CAD · Exact cm/mondo</text>
      <line x1="330" y1="34" x2="376" y2="34" stroke="#34d399" stroke-width="1.6" stroke-dasharray="5 4" class="signal-flow-line"/>
      <rect x="376" y="12" width="138" height="44" rx="6" fill="#13202c" stroke="#34d399" stroke-width="1.5"/>
      <text x="445" y="31" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" font-weight="600" fill="#5eead4">VERIFIED DEALS</text>
      <text x="445" y="44" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#cbd5e1">QST 98 · $449 (-36%)</text>`,
    metrics: [
      { val: '28 shops', lbl: 'Live retailer feeds' },
      { val: 'USD / CAD', lbl: 'Normalized pricing' },
      { val: '2:00 demo', lbl: 'Recorded site walkthrough' }
    ],
    trace: `<span class="tok-comment"># Cross-retailer size &amp; discount match</span>\n<span class="tok-cmd">query</span>(category=<span class="tok-str">"skis"</span>, length_cm=<span class="tok-str">"178"</span>, max_usd=500)\n✓ Matched QST 98 across evo ($449, -36%), Backcountry, Corbetts`
  },
  perks: {
    name: 'Perks Reminder',
    route: 'clifan.com/perks-reminder/',
    href: 'perks-reminder/',
    art: 'assets/project-perks-diagram.svg',
    command: 'npx -y perks-reminder mcp',
    repo: 'https://github.com/lifan-builds/perks-reminder',
    repoLabel: 'lifan-builds/perks-reminder ↗',
    summary: 'Agent-first open-source credit card perks memory (AGPL-3.0-only core + MIT skill) across 88 U.S. cards, 376 credits, 44 guides, and 14 MCP tools with zero bank logins.',
    pillars: ['local', 'agents'],
    diagram: `
      <rect x="6" y="12" width="122" height="44" rx="6" fill="#13202c" stroke="#60a5fa" stroke-width="1.5"/>
      <text x="67" y="31" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="600" fill="#93c5fd">LOCAL + REMOTE</text>
      <text x="67" y="44" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#cbd5e1">Stdio · OAuth 2.1 MCP</text>
      <path d="M128 34 L168 13 M128 34 L168 34 M128 34 L168 55" stroke="#60a5fa" stroke-width="1.6" stroke-dasharray="5 4" class="signal-flow-line"/>
      <rect x="168" y="4" width="164" height="18" rx="4" fill="#13202c" stroke="#34d399" stroke-width="1.2"/>
      <text x="250" y="16" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" fill="#5eead4">88 Cards · 376 Credits · 44 Guides</text>
      <rect x="168" y="25" width="164" height="18" rx="4" fill="#13202c" stroke="#f59e0b" stroke-width="1.2"/>
      <text x="250" y="37" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" fill="#fcd34d">SHA-256 Reconcile · 4d/7d .ics</text>
      <rect x="168" y="46" width="164" height="18" rx="4" fill="#13202c" stroke="#34d399" stroke-width="1.2"/>
      <text x="250" y="58" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" fill="#5eead4">1-Click Undo · EN/中文 Web</text>
      <path d="M332 13 L374 34 M332 34 L374 34 M332 55 L374 34" stroke="#34d399" stroke-width="1.6" stroke-dasharray="5 4" class="signal-flow-line"/>
      <rect x="374" y="12" width="140" height="44" rx="6" fill="#13202c" stroke="#34d399" stroke-width="1.5"/>
      <text x="444" y="31" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" font-weight="600" fill="#5eead4">14 MCP TOOLS</text>
      <text x="444" y="44" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#cbd5e1">Glama A (#1) · 0 Logins</text>`,
    metrics: [
      { val: '88 cards', lbl: '376 credits · 13 issuers' },
      { val: '14 tools', lbl: 'Local + OAuth 2.1 MCP' },
      { val: 'Glama A', lbl: '#1 rated · 0 bank logins' }
    ],
    trace: `<span class="tok-comment"># Local stdio MCP / CLI · SHA-256 reconcile + 1-click undo</span>\n<span class="tok-cmd">$ npx -y</span> perks-reminder status --expiring-days 30\n✓ 88 cards · 376 credits · 4d/7d safe-by .ics · audit snapshot saved`
  },
  brief: {
    name: 'AI Builder Brief',
    route: 'clifan.com/ai-builder-brief/',
    href: 'ai-builder-brief/',
    art: 'assets/project-brief-diagram.svg',
    command: 'open https://clifan.com/ai-builder-brief/',
    repo: 'journal/ai-builder-brief/',
    repoLabel: 'Browse 91 daily briefs →',
    summary: 'Source-linked daily AI engineering developments and builder field notes distilled into evidence-gated Top 10 briefs with primary receipts.',
    pillars: ['ml', 'agents', 'eval'],
    diagram: `
      <polygon points="6,6 138,16 138,52 6,62" fill="#13202c" stroke="#60a5fa" stroke-width="1.5"/>
      <text x="68" y="31" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" font-weight="600" fill="#93c5fd">140+ RAW SIGNALS</text>
      <text x="68" y="43" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.8" fill="#cbd5e1">Commits · ArXiv · HN</text>
      <line x1="138" y1="34" x2="184" y2="34" stroke="#f59e0b" stroke-width="1.6" stroke-dasharray="5 4" class="signal-flow-line"/>
      <rect x="184" y="12" width="150" height="44" rx="6" fill="#13202c" stroke="#f59e0b" stroke-width="1.5"/>
      <text x="259" y="31" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" font-weight="600" fill="#fcd34d">PRIMARY RECEIPT GATE</text>
      <text x="259" y="44" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#cbd5e1">10/10 Links Verified ✓</text>
      <line x1="334" y1="34" x2="380" y2="34" stroke="#34d399" stroke-width="1.6" stroke-dasharray="5 4" class="signal-flow-line"/>
      <rect x="380" y="12" width="134" height="44" rx="6" fill="#13202c" stroke="#34d399" stroke-width="1.5"/>
      <text x="447" y="31" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" font-weight="600" fill="#5eead4">TOP 10 DAILY BRIEF</text>
      <text x="447" y="44" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#cbd5e1">91 Published Editions</text>`,
    metrics: [
      { val: '91 briefs', lbl: 'Published daily archive' },
      { val: '10 stories', lbl: 'Per daily edition' },
      { val: '100% linked', lbl: 'Primary commits & papers' }
    ],
    trace: `<span class="tok-comment"># Evidence gate: every claim requires primary artifact</span>\n<span class="tok-cmd">verify_brief</span>(<span class="tok-str">"2026-12-20.md"</span>) -> 10/10 primary links verified\n✓ Published to clifan.com/journal/ai-builder-brief/2026-12-20.html`
  },
  nitan: {
    name: 'Nitan Podcast (泥潭播客)',
    route: 'clifan.com/nitan-podcast/',
    href: 'nitan-podcast/',
    art: 'assets/project-nitan-diagram.svg',
    command: 'open https://clifan.com/nitan-podcast/',
    repo: 'https://github.com/lifan-builds/nitan-podcast',
    repoLabel: 'lifan-builds/nitan-podcast ↗',
    summary: 'Weekly six-minute Chinese audio digest synthesized from high-signal USCardForum discussions and shipped with verified thread receipts via RSS.',
    pillars: ['ml', 'eval'],
    diagram: `
      <rect x="6" y="12" width="128" height="44" rx="6" fill="#13202c" stroke="#60a5fa" stroke-width="1.5"/>
      <text x="70" y="31" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="600" fill="#93c5fd">USCARDFORUM</text>
      <text x="70" y="44" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#cbd5e1">Cited Thread Clusters</text>
      <line x1="134" y1="34" x2="176" y2="34" stroke="#f59e0b" stroke-width="1.6" stroke-dasharray="5 4" class="signal-flow-line"/>
      <rect x="176" y="8" width="164" height="52" rx="6" fill="#13202c" stroke="#f59e0b" stroke-width="1.5"/>
      <text x="258" y="23" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" font-weight="600" fill="#fcd34d">DUAL-HOST ZH AUDIO (6:00)</text>
      <g fill="#34d399">
        <rect x="196" y="36" width="4" height="14" rx="1"/><rect x="206" y="30" width="4" height="22" rx="1"/>
        <rect x="216" y="34" width="4" height="16" rx="1"/><rect x="226" y="28" width="4" height="26" rx="1"/>
        <rect x="236" y="35" width="4" height="14" rx="1"/><rect x="246" y="31" width="4" height="20" rx="1"/>
        <rect x="256" y="27" width="4" height="26" rx="1"/><rect x="266" y="34" width="4" height="16" rx="1"/>
        <rect x="276" y="30" width="4" height="22" rx="1"/><rect x="286" y="28" width="4" height="25" rx="1"/>
        <rect x="296" y="35" width="4" height="14" rx="1"/><rect x="306" y="31" width="4" height="20" rx="1"/>
        <rect x="316" y="36" width="4" height="12" rx="1"/>
      </g>
      <line x1="340" y1="34" x2="382" y2="34" stroke="#34d399" stroke-width="1.6" stroke-dasharray="5 4" class="signal-flow-line"/>
      <rect x="382" y="12" width="132" height="44" rx="6" fill="#13202c" stroke="#34d399" stroke-width="1.5"/>
      <text x="448" y="31" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="600" fill="#5eead4">RSS + SHOW NOTES</text>
      <text x="448" y="44" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#cbd5e1">Apple · Spotify · Web</text>`,
    metrics: [
      { val: '6 min', lbl: 'Weekly audio briefing' },
      { val: 'RSS + Web', lbl: 'Apple & Spotify feeds' },
      { val: 'CastForge', lbl: 'Validated TTS pipeline' }
    ],
    trace: `<span class="tok-comment"># End-to-end source-to-audio validation stage</span>\n<span class="tok-cmd">castforge build</span> --source uscardforum --validate-audio\n✓ Episode rendered · source links &amp; chapters verified`
  },
  foliofen: {
    name: 'Foliofen CLI',
    route: 'clifan.com/foliofen-cli/',
    href: 'foliofen-cli/',
    art: 'assets/project-foliofen-diagram.svg',
    command: 'npx @lifan-builds/foliofen-cli demo',
    repo: 'https://github.com/lifan-builds/foliofen-cli',
    repoLabel: 'lifan-builds/foliofen-cli ↗',
    summary: 'Local-first CLI for exporting patient-owned Epic MyChart health records into deterministic Markdown or JSONL with zero cloud custody.',
    pillars: ['local', 'eval'],
    diagram: `
      <rect x="6" y="12" width="122" height="44" rx="6" fill="#13202c" stroke="#60a5fa" stroke-width="1.5"/>
      <text x="67" y="31" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="600" fill="#93c5fd">EPIC MYCHART</text>
      <text x="67" y="44" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#cbd5e1">Authenticated Tab</text>
      <line x1="128" y1="34" x2="170" y2="34" stroke="#f59e0b" stroke-width="1.6" stroke-dasharray="5 4" class="signal-flow-line"/>
      <rect x="170" y="22" width="154" height="38" rx="6" fill="#13202c" stroke="#f59e0b" stroke-width="1.5"/>
      <text x="247" y="38" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="600" fill="#fcd34d">PATIENT GUARD ✓</text>
      <text x="247" y="51" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" fill="#cbd5e1">--require-active-patient</text>
      <rect x="170" y="2" width="154" height="15" rx="3" fill="#2a1215" stroke="#f87171" stroke-width="1"/>
      <text x="247" y="12" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.8" fill="#fca5a5">✗ 0 Cloud Custody · PHI Redacted</text>
      <line x1="324" y1="41" x2="368" y2="34" stroke="#34d399" stroke-width="1.6" stroke-dasharray="5 4" class="signal-flow-line"/>
      <rect x="368" y="12" width="146" height="44" rx="6" fill="#13202c" stroke="#34d399" stroke-width="1.5"/>
      <text x="441" y="31" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="600" fill="#5eead4">POSIX 0600 EXPORT</text>
      <text x="441" y="44" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#cbd5e1">Deterministic MD + JSONL</text>`,
    metrics: [
      { val: '0 cloud', lbl: 'Local POSIX 0600 store' },
      { val: 'MD + JSONL', lbl: 'Deterministic chunks' },
      { val: 'Patient guard', lbl: 'Exact chart-owner check' }
    ],
    trace: `<span class="tok-comment"># Patient-scoped sync &amp; PHI-free diagnostic summary</span>\n<span class="tok-cmd">$ npx @lifan-builds/foliofen-cli</span> demo\n✓ Verified --require-active-patient · exported Markdown &amp; JSONL`
  },
  castforge: {
    name: 'CastForge',
    route: 'clifan.com/castforge/',
    href: 'castforge/',
    art: 'assets/project-castforge-diagram.svg',
    command: 'pip install castforge',
    repo: 'https://pypi.org/project/castforge/',
    repoLabel: 'PyPI: castforge 0.1.3 ↗',
    summary: 'Open-source Python framework for source-transparent podcast pipelines with StoryCluster evidence gates, NotebookLM audio, and atomic R2 + RSS checks.',
    pillars: ['ml', 'eval'],
    diagram: `
      <rect x="6" y="12" width="106" height="44" rx="6" fill="#13202c" stroke="#60a5fa" stroke-width="1.4"/>
      <text x="59" y="31" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.6" font-weight="600" fill="#93c5fd">1. DISCOVER</text>
      <text x="59" y="44" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.8" fill="#cbd5e1">StoryCluster Gate</text>
      <line x1="112" y1="34" x2="138" y2="34" stroke="#60a5fa" stroke-width="1.5" stroke-dasharray="4 3" class="signal-flow-line"/>
      <rect x="138" y="12" width="106" height="44" rx="6" fill="#13202c" stroke="#60a5fa" stroke-width="1.4"/>
      <text x="191" y="31" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.6" font-weight="600" fill="#93c5fd">2. SCRIPT</text>
      <text x="191" y="44" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.8" fill="#cbd5e1">Manifest Schema v2</text>
      <line x1="244" y1="34" x2="270" y2="34" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="4 3" class="signal-flow-line"/>
      <rect x="270" y="12" width="106" height="44" rx="6" fill="#13202c" stroke="#f59e0b" stroke-width="1.4"/>
      <text x="323" y="31" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.6" font-weight="600" fill="#fcd34d">3. AUDIO</text>
      <text x="323" y="44" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.8" fill="#cbd5e1">MP3 Ceiling Check</text>
      <line x1="376" y1="34" x2="402" y2="34" stroke="#34d399" stroke-width="1.5" stroke-dasharray="4 3" class="signal-flow-line"/>
      <rect x="402" y="12" width="112" height="44" rx="6" fill="#13202c" stroke="#34d399" stroke-width="1.5"/>
      <text x="458" y="31" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.6" font-weight="600" fill="#5eead4">4. PUBLISH ✓</text>
      <text x="458" y="44" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.8" fill="#cbd5e1">R2 HEAD -> RSS</text>`,
    metrics: [
      { val: 'PyPI 0.1.3', lbl: 'Trusted publishing' },
      { val: 'Schema v2', lbl: 'Cited EpisodeManifest' },
      { val: 'Atomic RSS', lbl: 'R2 byte-length HEAD gate' }
    ],
    trace: `<span class="tok-comment"># Fail-closed source-to-audio validation pipeline</span>\n<span class="tok-cmd">$ castforge validate</span> --config podcast.yaml --check-public\n✓ 10 cited clusters · MP3 duration &lt; ceiling · R2 200 OK verified`
  },
  closesnow: {
    name: 'CloseSnow',
    route: 'clifan.com/close-snow/',
    href: 'close-snow/',
    art: 'assets/project-close-snow-diagram.svg',
    command: 'open https://close-snow.clifan.com/',
    repo: 'https://close-snow.clifan.com/',
    repoLabel: 'Launch close-snow.clifan.com ↗',
    summary: 'Open-physics 15-day mountain snow forecaster across 120 Ikon & Epic ski resorts with calibrated ±1σ error bars, 3D Cobb/Alcott SLR, and live USDA SNOTEL ground-truth.',
    pillars: ['local', 'ml', 'eval'],
    diagram: `
      <rect x="6" y="4" width="118" height="18" rx="4" fill="#13202c" stroke="#60a5fa" stroke-width="1.2"/>
      <text x="65" y="16" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#93c5fd">HRRR 3km · NBM v4.2</text>
      <rect x="6" y="25" width="118" height="18" rx="4" fill="#13202c" stroke="#60a5fa" stroke-width="1.2"/>
      <text x="65" y="37" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#93c5fd">IFS 9km · AI AIFS 15d</text>
      <rect x="6" y="46" width="118" height="18" rx="4" fill="#13202c" stroke="#34d399" stroke-width="1.2"/>
      <text x="65" y="58" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#5eead4">41 SNOTEL Stations</text>
      <path d="M124 13 L178 34 M124 34 L178 34 M124 55 L178 34" stroke="#60a5fa" stroke-width="1.6" stroke-dasharray="5 4" class="signal-flow-line"/>
      <rect x="178" y="12" width="154" height="44" rx="6" fill="#13202c" stroke="#f59e0b" stroke-width="1.5"/>
      <text x="255" y="31" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" font-weight="600" fill="#fcd34d">3D SLR + ±1σ BARS</text>
      <text x="255" y="44" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#cbd5e1">DGZ -15°C · 72.4% Cov</text>
      <line x1="332" y1="34" x2="376" y2="34" stroke="#34d399" stroke-width="1.6" stroke-dasharray="5 4" class="signal-flow-line"/>
      <rect x="376" y="12" width="138" height="44" rx="6" fill="#13202c" stroke="#34d399" stroke-width="1.5"/>
      <text x="445" y="31" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" font-weight="600" fill="#5eead4">2.37&quot; SNOTEL MAE</text>
      <text x="445" y="44" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#cbd5e1">120 Resorts · $0 Free</text>`,
    metrics: [
      { val: '2.37" MAE', lbl: '221 held-out SNOTEL storms' },
      { val: '±1σ bars', lbl: '72.4% empirical coverage' },
      { val: '120 resorts', lbl: 'All Ikon & Epic · $0 free' }
    ],
    trace: `<span class="tok-comment"># Out-of-sample 6-model + USDA SNOTEL storm verification</span>\n<span class="tok-cmd">$ python3</span> benchmarks/run_benchmarks.py\n✓ 2.37" storm MAE (vs OpenSnow 4.01") · 3.23 mtn SLR MAE · 72.4% ±1σ`
  },
  poe2brain: {
    name: 'poe2brain',
    route: 'clifan.com/poe2brain/',
    href: 'poe2brain/',
    art: 'assets/project-poe2brain-diagram.svg',
    command: 'uv run poe2 bootstrap pob2 && uv run poe2 ninja search --preset sleeper',
    repo: 'https://poe2brain.clifan.com/',
    repoLabel: 'Launch poe2brain.clifan.com ↗',
    summary: 'Agent-native Path of Exile 2 (Patch 0.5.5) intelligence engine pairing headless LuaJIT PoB2 dewatering, offline SQLite ground truth, 353 sleeper builds, and 45 MCP tools.',
    pillars: ['local', 'agents', 'eval'],
    diagram: `
      <rect x="6" y="10" width="118" height="48" rx="6" fill="#0b0d12" stroke="#F0C774" stroke-width="1.5"/>
      <text x="65" y="29" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="600" fill="#F0C774">0.5.5 SQLITE</text>
      <text x="65" y="44" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" fill="#F2F0EA">769 Popups · 49 Rules</text>
      <line x1="124" y1="34" x2="162" y2="34" stroke="#F0C774" stroke-width="1.6" stroke-dasharray="5 4" class="signal-flow-line"/>
      <rect x="162" y="10" width="160" height="48" rx="6" fill="#0b0d12" stroke="#38BDF8" stroke-width="1.5"/>
      <text x="242" y="29" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="600" fill="#38BDF8">HEADLESS LUAJIT POB2</text>
      <text x="242" y="44" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" fill="#F2F0EA">Dewater · Bottlenecks</text>
      <path d="M322 34 L366 15 M322 34 L366 53" stroke="#34D399" stroke-width="1.6" stroke-dasharray="5 4" class="signal-flow-line"/>
      <rect x="366" y="4" width="148" height="22" rx="4" fill="#0b0d12" stroke="#34D399" stroke-width="1.2"/>
      <text x="440" y="18" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.1" fill="#34D399">45 MCP + Live Web App</text>
      <rect x="366" y="42" width="148" height="22" rx="4" fill="#0b0d12" stroke="#F0C774" stroke-width="1.2"/>
      <text x="440" y="56" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.1" fill="#F0C774">0-Error Filter · &lt;=50c Regex</text>`,
    metrics: [
      { val: '45 tools', lbl: '1:1 MCP + CLI + Web' },
      { val: '353 builds', lbl: 'Pre-audited 0.5.5 corpus' },
      { val: '0 POESESSID', lbl: 'Strict GGG ToS boundary' }
    ],
    trace: `<span class="tok-comment"># 1-second dewatered sleeper build search (Patch 0.5.5)</span>\n<span class="tok-cmd">$ uv run poe2</span> ninja search --preset sleeper --limit 3\n✓ popyj Pathfinder 15.15M · Noxious_Fumes_ 5.65M · EightChallenge 7.11M`
  }
};

const CONCEPT_LEAD_BUILD = {
  all: 'fmu',
  local: 'perks',
  ml: 'brief',
  agents: 'fmu',
  eval: 'fmu'
};

const LOOP_DATA = {
  source: {
    title: '01 · Source — Anchor on primary artifacts, not summaries',
    desc: 'Start from raw commits, protocol traces, DOM trees, or user failure logs rather than secondary commentary. Every brief and benchmark records its exact input state.',
    proof: 'Applied in: AI Builder Brief (source-linked gates) & Foliofen CLI (live portal DOM snapshots)'
  },
  build: {
    title: '02 · Build — Keep personal data local and interfaces fast',
    desc: 'Prefer zero-cloud local storage, small schemas (268 tokens in fmu), and native OS primitives so tools work without hijacking focus or leaking credentials.',
    proof: 'Applied in: Faster Mac Use (fmu-ax + Chrome MV3 bridge) & Agent Autofill (AES-GCM vault)'
  },
  evaluate: {
    title: '03 · Evaluate — Turn the goal into a repeatable check',
    desc: 'Before optimizing or shipping, encode the target outcome as a deterministic harness across real workloads—measuring tokens, wall-clock latency, and pass rates.',
    proof: 'Applied in: Faster Mac Use (5-workload, 15-system benchmark suite)'
  },
  inspect: {
    title: '04 · Inspect — Leave an auditable trail of failures and diffs',
    desc: 'Log privacy-safe sub-phase timings, visual diffs, and holdout regressions so a human or agent can see why a step failed in seconds.',
    proof: 'Applied in: ~/.fmu/logs/perf-*.jsonl & Context Harness filesystem memory'
  },
  improve: {
    title: '05 · Improve — Turn observed failures into harness guards',
    desc: 'Feed real edge cases directly back into tests, prompts, and skill rules so the next run does not repeat the same mistake.',
    proof: 'Applied in: QuotaSwitch auto-rotation & self-improving skill snapshots'
  },
  ship: {
    title: '06 · Ship — Require human approval before external state',
    desc: 'Pause at explicit checkpoints before submitting forms, publishing posts, or mutating external accounts, then verify the live result.',
    proof: 'Applied in: Agent Autofill approval gates, Foliofen CLI, & clifan.com releases'
  }
};

// 1. Theme Management
const root = document.documentElement;
const themeBtn = document.querySelector('[data-theme-toggle]');

function applyTheme(theme) {
  if (theme === 'dark') {
    root.setAttribute('data-theme', 'dark');
  } else {
    root.removeAttribute('data-theme');
  }
  if (themeBtn) {
    const label = themeBtn.querySelector('[data-theme-label]');
    if (label) label.textContent = theme === 'dark' ? 'Dark' : 'Light';
    themeBtn.setAttribute('aria-pressed', String(theme === 'dark'));
  }
}

const savedTheme = localStorage.getItem('clifan-theme') || 'dark';
applyTheme(savedTheme);

if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    localStorage.setItem('clifan-theme', next);
    applyTheme(next);
  });
}

// 2. Interactive Build Stage & Project-Specific Architecture Schematics
const stageTabsContainer = document.querySelector('.stage-tabs');
const stageTabs = [...document.querySelectorAll('.stage-tab[data-build]')];
const releaseCards = [...document.querySelectorAll('.release-card[data-build]')];
const ledgerRows = [...document.querySelectorAll('.ledger-row[data-pillars]')];
const stageZoom = document.querySelector('.stage-zoom');
stageZoom?.addEventListener('click', () => {
  const zoomed = stageZoom.getAttribute('aria-pressed') === 'true';
  stageZoom.setAttribute('aria-pressed', String(!zoomed));
  stageZoom.textContent = zoomed ? 'Enlarge diagram' : 'Fit diagram to screen';
});

const stageCommand = document.getElementById('stage-command');
const stageCopy = document.getElementById('stage-copy');
let copyReset;

stageCopy?.addEventListener('click', async () => {
  const command = stageCommand.textContent;
  let message;
  try {
    await navigator.clipboard.writeText(command);
    message = 'Copied';
  } catch {
    message = 'Select and copy';
  }
  if (stageCommand.textContent !== command) return;
  stageCopy.textContent = message;
  clearTimeout(copyReset);
  copyReset = setTimeout(() => { stageCopy.textContent = 'Copy'; }, 2000);
});

const stageBody = document.getElementById('stage-body-panel');
const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const compactStage = window.matchMedia('(max-width: 900px)');

function syncStageTabs() {
  stageTabsContainer.setAttribute('aria-orientation', compactStage.matches ? 'horizontal' : 'vertical');
  const active = stageTabsContainer.querySelector('[aria-selected="true"]');
  if (compactStage.matches && active) {
    const rect = active.getBoundingClientRect();
    const strip = stageTabsContainer.getBoundingClientRect();
    if (rect.left < strip.left || rect.right > strip.right) {
      stageTabsContainer.scrollLeft += rect.left - strip.left - 12;
    }
  }
}

if (stageTabsContainer) {
  syncStageTabs();
  compactStage.addEventListener('change', syncStageTabs);
}

let currentBuildKey = 'fmu';

function selectBuild(key) {
  const item = BUILD_DATA[key];
  if (!item) return;
  const changed = currentBuildKey !== key;
  currentBuildKey = key;

  for (const tab of stageTabs) {
    const active = tab.dataset.build === key;
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
  }
  stageBody?.setAttribute('aria-labelledby', 'tab-' + key);
  syncStageTabs();

  for (const card of releaseCards) {
    card.classList.toggle('is-active', card.dataset.build === key);
  }

  if (stageBody && changed) {
    stageBody.classList.add('is-switching');
    window.clearTimeout(stageBody._switchTimer);
    stageBody._switchTimer = window.setTimeout(() => {
      stageBody.classList.remove('is-switching');
    }, 120);
  }

  const nameEl = document.getElementById('stage-project-name');
  const routeEl = document.getElementById('stage-route-pill');
  const summaryEl = document.getElementById('stage-summary');
  const signalSvgEl = document.getElementById('stage-signal-svg');
  const metricsEl = document.getElementById('stage-metrics');
  const traceEl = document.getElementById('stage-trace');
  const stageArtEl = document.getElementById('stage-art-img');
  const primaryLink = document.getElementById('stage-primary-link');
  const secondaryLink = document.getElementById('stage-secondary-link');

  if (nameEl) nameEl.textContent = item.name;
  if (routeEl) routeEl.textContent = item.route;
  if (summaryEl) summaryEl.textContent = item.summary;
  if (signalSvgEl && item.diagram) {
    signalSvgEl.innerHTML = item.diagram;
    signalSvgEl.parentElement.scrollLeft = 0;
    signalSvgEl.setAttribute('aria-label', item.name + ' architecture');
  }
  stageArtEl.src = item.art;

  if (metricsEl) {
    metricsEl.innerHTML = item.metrics
      .map(
        m =>
          `<div class="stage-metric-cell"><span class="stage-metric-val">${m.val}</span><span class="stage-metric-lbl">${m.lbl}</span></div>`
      )
      .join('');
  }
  if (traceEl) traceEl.innerHTML = item.trace;
  stageCommand.textContent = item.command;
  stageCopy.textContent = 'Copy';
  if (primaryLink) {
    primaryLink.href = item.href;
    primaryLink.textContent = `Open ${item.route} →`;
  }
  if (secondaryLink) {
    secondaryLink.href = item.repo;
    secondaryLink.textContent = item.repoLabel;
  }
}

for (const [index, tab] of stageTabs.entries()) {
  tab.addEventListener('click', () => selectBuild(tab.dataset.build));
  tab.addEventListener('keydown', event => {
    moveStageTab(event, index);
  });
}

function moveStageTab(event, index) {
  const next = {
    [compactStage.matches ? 'ArrowLeft' : 'ArrowUp']: (index + stageTabs.length - 1) % stageTabs.length,
    [compactStage.matches ? 'ArrowRight' : 'ArrowDown']: (index + 1) % stageTabs.length,
    Home: 0,
    End: stageTabs.length - 1
  }[event.key];
  if (!Number.isInteger(next)) return;
  event.preventDefault();
  selectBuild(stageTabs[next].dataset.build);
  stageTabs[next].focus();
}

for (const card of releaseCards) {
  card.addEventListener('mouseenter', () => selectBuild(card.dataset.build));
  card.addEventListener('focusin', () => selectBuild(card.dataset.build));
}

for (const row of ledgerRows) {
  if (row.dataset.build) {
    row.addEventListener('mouseenter', () => selectBuild(row.dataset.build));
    row.addEventListener('focusin', () => selectBuild(row.dataset.build));
  }
}

// 3. Interactive Cover Portal & Click-to-Open Workbench
const coverPortal = document.getElementById('cover-portal');
const fullWorkbench = document.getElementById('full-workbench');
const coverCards = [...document.querySelectorAll('.cover-card[data-open-pillar]')];
const coverOpenAllBtn = document.getElementById('cover-open-all');
const coverBackBtn = document.getElementById('cover-back-btn');
const coverTickerTag = document.getElementById('cover-ticker-tag');
const coverTickerText = document.getElementById('cover-ticker-text');
const wordmarkHome = document.getElementById('wordmark-home');
const navWorkbenchLinks = [...document.querySelectorAll('[data-open-workbench]')];
const conceptChips = [...document.querySelectorAll('.concept-chip[data-concept]')];
const heroConceptPills = [...document.querySelectorAll('.focus-item[data-concept-pill]')];

const COVER_TICKER_DATA = {
  local: {
    tag: 'Local tools',
    links: [
      ['faster-mac-use/', 'Faster Mac Use'],
      ['poe2brain/', 'poe2brain'],
      ['agent-autofill/', 'Agent Autofill'],
      ['close-snow/', 'CloseSnow'],
      ['quotaswitch/', 'QuotaSwitch'],
      ['perks-reminder/', 'Perks Reminder'],
      ['foliofen-cli/', 'Foliofen CLI'],
      ['echoframe/', 'EchoFrame']
    ]
  },
  ml: {
    tag: 'Applied ML',
    links: [
      ['close-snow/', 'CloseSnow'],
      ['ai-builder-brief/', 'AI Builder Brief'],
      ['freshpowder/', 'FreshPowder'],
      ['castforge/', 'CastForge'],
      ['nitan-podcast/', 'Nitan Podcast']
    ]
  },
  agents: {
    tag: 'AI agents',
    links: [
      ['faster-mac-use/', 'Faster Mac Use'],
      ['agent-autofill/', 'Agent Autofill'],
      ['quotaswitch/', 'QuotaSwitch'],
      ['perks-reminder/', 'Perks Reminder'],
      ['castforge/', 'CastForge']
    ]
  },
  eval: {
    tag: 'Evaluation',
    links: [
      ['faster-mac-use/', '114× token benchmark'],
      ['close-snow/', '2.37" SNOTEL MAE'],
      ['journal/ai-builder-brief/', document.querySelector('[data-brief-count]')?.textContent + ' primary-source briefs']
    ]
  }
};

function updateConceptDOM(concept, leadBuild = CONCEPT_LEAD_BUILD[concept]) {
  for (const chip of conceptChips) {
    chip.setAttribute('aria-pressed', String(chip.dataset.concept === concept));
  }
  for (const pill of heroConceptPills) {
    pill.classList.toggle('is-active', concept === 'all' ? pill.dataset.conceptPill === 'local' : pill.dataset.conceptPill === concept);
  }
  for (const entry of [...releaseCards, ...ledgerRows]) {
    entry.hidden = concept !== 'all' && !entry.dataset.pillars.split(/\s+/).includes(concept);
  }
  if (leadBuild) selectBuild(leadBuild);
}

function runViewTransition(updateDom, onFinished) {
  if (document.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const vt = document.startViewTransition(updateDom);
    const ignoreSuperseded = (err) => {
      if (err && err.name === 'AbortError') return;
      throw err;
    };
    vt.ready.catch(ignoreSuperseded);
    vt.updateCallbackDone.catch(ignoreSuperseded);
    if (onFinished) vt.finished.then(onFinished, ignoreSuperseded);
    else vt.finished.catch(ignoreSuperseded);
    return;
  }
  updateDom();
  if (onFinished) onFinished();
}

function applyConceptFilter(concept) {
  runViewTransition(() => updateConceptDOM(concept));
}

function syncWorkbenchUrl(isOpen, concept = 'all', hash = '') {
  const url = new URL(window.location.href);
  if (isOpen) {
    url.searchParams.set('view', 'full');
    if (concept && concept !== 'all') url.searchParams.set('pillar', concept);
    else url.searchParams.delete('pillar');
  } else {
    url.searchParams.delete('view');
    url.searchParams.delete('pillar');
  }
  url.hash = hash || '';
  history.replaceState(null, '', url.pathname + url.search + url.hash);
}

function openWorkbench(concept = 'all', scrollSelector = null, build) {
  if (!coverPortal || !fullWorkbench) return;
  const doOpen = () => {
    document.body.setAttribute('data-cover', 'open');
    coverPortal.hidden = true;
    fullWorkbench.hidden = false;
    updateConceptDOM(concept, build);
    syncWorkbenchUrl(true, concept, scrollSelector && scrollSelector.startsWith('#') ? scrollSelector : '');
    if (typeof updateScrollTelemetry === 'function') updateScrollTelemetry();
  };
  const scrollAfterOpen = () => {
    const target = scrollSelector && document.querySelector(scrollSelector);
    const behavior = prefersReducedMotion() ? 'auto' : 'smooth';
    if (target) target.scrollIntoView({ behavior, block: 'start' });
    else {
      window.scrollTo({ top: 0, behavior });
      stageTabsContainer.querySelector('[aria-selected="true"]').focus({ preventScroll: true });
    }
  };

  runViewTransition(doOpen, scrollAfterOpen);
}

function closeWorkbench() {
  if (!coverPortal || !fullWorkbench) return;
  const doClose = () => {
    document.body.setAttribute('data-cover', 'closed');
    fullWorkbench.hidden = true;
    coverPortal.hidden = false;
    syncWorkbenchUrl(false);
    coverOpenAllBtn.focus({ preventScroll: true });
    if (typeof updateScrollTelemetry === 'function') updateScrollTelemetry();
  };
  runViewTransition(doClose);
  window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
}

function showCategory(card) {
  if (card.getAttribute('aria-selected') === 'true') return;
  for (const tab of coverCards) {
    tab.setAttribute('aria-selected', String(tab === card));
    tab.tabIndex = tab === card ? 0 : -1;
  }

  const info = COVER_TICKER_DATA[card.dataset.openPillar];
  document.getElementById('cover-ticker').setAttribute('aria-labelledby', card.id);
  coverTickerTag.textContent = info.tag;
  coverTickerText.replaceChildren(...info.links.map(([href, label]) => {
    const link = document.createElement('a');
    link.href = href;
    link.textContent = label;
    return link;
  }));
  if (!prefersReducedMotion()) {
    coverTickerText.animate([{ opacity: .55, transform: 'translateY(4px)' }, { opacity: 1, transform: 'none' }],
      { duration: 220, easing: 'cubic-bezier(.16, 1, .3, 1)' });
  }
}

for (const [index, card] of coverCards.entries()) {
  card.addEventListener('click', () => showCategory(card));
  card.addEventListener('keydown', event => {
    const step = window.matchMedia('(max-width: 960px)').matches ? 2 : 1;
    const next = {
      ArrowLeft: index - 1,
      ArrowRight: index + 1,
      ArrowUp: index - step,
      ArrowDown: index + step,
      Home: 0,
      End: coverCards.length - 1
    }[event.key];
    if (!Number.isInteger(next)) return;
    event.preventDefault();
    const target = coverCards[(next + coverCards.length) % coverCards.length];
    showCategory(target);
    target.focus();
  });
}

document.getElementById('cover-filter')?.addEventListener('click', () => {
  const active = coverCards.find(card => card.getAttribute('aria-selected') === 'true');
  openWorkbench(active.dataset.openPillar, '#quests');
});

if (coverOpenAllBtn) {
  coverOpenAllBtn.addEventListener('click', () => openWorkbench('all'));
}

if (coverBackBtn) {
  coverBackBtn.addEventListener('click', () => closeWorkbench());
}

if (wordmarkHome && coverPortal) {
  wordmarkHome.addEventListener('click', e => {
    if (document.body.getAttribute('data-cover') === 'open') {
      e.preventDefault();
      closeWorkbench();
    }
  });
}

for (const link of navWorkbenchLinks) {
  link.addEventListener('click', e => {
    const href = link.getAttribute('href');
    if (href && href.startsWith('#') && document.body.getAttribute('data-cover') === 'closed') {
      e.preventDefault();
      openWorkbench('all', href);
    }
  });
}

// Auto-open workbench if arriving with a section hash (#quests, #journal, #about) or ?view=full
if (coverPortal && fullWorkbench) {
  const hash = window.location.hash;
  const params = new URLSearchParams(window.location.search);
  const pillar = params.get('pillar');
  if (hash === '#quests' || hash === '#journal' || hash === '#about' || params.get('view') === 'full' || pillar) {
    document.body.setAttribute('data-cover', 'open');
    coverPortal.hidden = true;
    fullWorkbench.hidden = false;
    if (pillar && CONCEPT_LEAD_BUILD[pillar]) {
      updateConceptDOM(pillar);
    }
    requestAnimationFrame(syncStageTabs);
  }
}

for (const chip of conceptChips) {
  chip.addEventListener('click', () => {
    const concept = chip.dataset.concept;
    applyConceptFilter(concept);
    syncWorkbenchUrl(true, concept, window.location.hash);
  });
}

// 4. Interactive Evaluation Loop (About Me)
const loopBtns = [...document.querySelectorAll('.loop-step-btn[data-step]')];
const loopProgressFill = document.getElementById('loop-progress-fill');
const loopDetailPanel = document.getElementById('loop-detail-panel');

function selectLoopStep(stepKey) {
  const info = LOOP_DATA[stepKey];
  if (!info) return;

  let activeIdx = 0;
  for (let i = 0; i < loopBtns.length; i++) {
    const btn = loopBtns[i];
    const active = btn.dataset.step === stepKey;
    btn.setAttribute('aria-selected', String(active));
    btn.tabIndex = active ? 0 : -1;
    if (active) activeIdx = i;
  }

  if (loopProgressFill && loopBtns.length > 0) {
    const pct = ((activeIdx + 1) / loopBtns.length) * 100;
    loopProgressFill.style.setProperty('--loop-progress', `${pct.toFixed(2)}%`);
  }

  if (loopDetailPanel) {
    loopDetailPanel.classList.add('is-switching');
    window.clearTimeout(loopDetailPanel._timer);
    loopDetailPanel._timer = window.setTimeout(() => {
      loopDetailPanel.classList.remove('is-switching');
    }, 130);
  }

  const titleEl = document.getElementById('loop-detail-title');
  const descEl = document.getElementById('loop-detail-desc');
  const proofEl = document.getElementById('loop-detail-proof');
  if (titleEl) titleEl.textContent = info.title;
  if (descEl) descEl.textContent = info.desc;
  if (proofEl) proofEl.textContent = info.proof;
}

for (let i = 0; i < loopBtns.length; i++) {
  const btn = loopBtns[i];
  btn.addEventListener('click', () => selectLoopStep(btn.dataset.step));
  btn.addEventListener('keydown', e => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const nextIdx = (i + (e.key === 'ArrowRight' ? 1 : -1) + loopBtns.length) % loopBtns.length;
    const nextBtn = loopBtns[nextIdx];
    nextBtn.focus();
    selectLoopStep(nextBtn.dataset.step);
  });
}

// 5. Journal Filter Pills (/journal/), EN/ZH Thought Toggles & Brief Archive Search (/journal/ai-builder-brief/)
const filterBtns = [...document.querySelectorAll('.filter-pill[data-filter]')];
if (filterBtns.length > 0) {
  const thoughtsSec = document.getElementById('journal-thoughts-section');
  const essaysSec = document.getElementById('journal-essays-section');
  const briefsSec = document.getElementById('journal-briefs-section');
  document.querySelector('a[href="#thoughts"]').addEventListener('click', () => {
    if (thoughtsSec.hidden) filterBtns.find(btn => btn.dataset.filter === 'thoughts').click();
  });
  for (const btn of filterBtns) {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.filter;
      for (const b of filterBtns) {
        b.setAttribute('aria-pressed', String(b === btn));
      }
      if (thoughtsSec) thoughtsSec.hidden = mode !== 'all' && mode !== 'thoughts';
      if (essaysSec) essaysSec.hidden = mode !== 'all' && mode !== 'essays';
      if (briefsSec) briefsSec.hidden = mode !== 'all' && mode !== 'briefs';
      if (typeof updateScrollTelemetry === 'function') updateScrollTelemetry();
    });
  }
}

const thoughtCards = [...document.querySelectorAll('[data-thought-card]')];
for (const card of thoughtCards) {
  const langBtns = [...card.querySelectorAll('.lang-btn[data-lang-btn]')];
  const langPanes = [...card.querySelectorAll('[data-lang-pane]')];
  for (const btn of langBtns) {
    btn.addEventListener('click', () => {
      const targetLang = btn.dataset.langBtn;
      for (const b of langBtns) {
        b.setAttribute('aria-pressed', String(b === btn));
      }
      for (const pane of langPanes) {
        pane.hidden = pane.dataset.langPane !== targetLang;
      }
    });
  }
}

const briefSearch = document.getElementById('brief-search');
const briefCards = [...document.querySelectorAll('.brief-archive-card[data-search]')];
const briefCount = document.getElementById('brief-search-count');
if (briefSearch && briefCards.length > 0) {
  briefSearch.addEventListener('input', () => {
    const q = briefSearch.value.trim().toLowerCase();
    let visible = 0;
    for (const card of briefCards) {
      const hay = card.dataset.search || '';
      const match = !q || hay.includes(q);
      card.hidden = !match;
      if (match) visible += 1;
    }
    if (briefCount) {
      briefCount.textContent = `${visible} of ${briefCards.length} editions`;
    }
  });
}

// 6. Keyboard Shortcuts (Enter to open cover, 1-9 for Build Stage, t for Theme, / for Search)
window.addEventListener('keydown', event => {
  if (event.metaKey || event.ctrlKey || event.altKey) return;
  const tag = document.activeElement?.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || document.activeElement?.isContentEditable) return;

  if (event.key === '/' && briefSearch) {
    event.preventDefault();
    briefSearch.focus();
    return;
  }

  if (event.key === 't' || event.key === 'T') {
    if (themeBtn) themeBtn.click();
    return;
  }

  if (event.key === 'Enter' && tag !== 'BUTTON' && tag !== 'A' && document.body.getAttribute('data-cover') === 'closed') {
    event.preventDefault();
    openWorkbench('all');
    return;
  }

  if (tag === 'BODY' && event.key.startsWith('Arrow') && fullWorkbench && !fullWorkbench.hidden && stageBody.getBoundingClientRect().bottom > 0) {
    moveStageTab(event, stageTabs.findIndex(tab => tab.tabIndex === 0));
  }

  if (!/^[0-9]$/.test(event.key)) return;
  const shortcut = stageTabs.find(tab => tab.querySelector('.stage-tab-key')?.textContent === event.key);
  if (shortcut) {
    if (document.body.getAttribute('data-cover') === 'closed') {
      openWorkbench('all', null, shortcut.dataset.build);
    } else {
      selectBuild(shortcut.dataset.build);
      shortcut.focus({ preventScroll: true });
    }
  }
});

// 7. Scroll Telemetry, Sticky Navbar Section Spy & Tactile "Back up ↑" Control
const backUpBtns = [...document.querySelectorAll('[data-back-to-top]')];
const scrollPctEls = [...document.querySelectorAll('[data-scroll-pct]')];
const sectionSpyLinks = [...document.querySelectorAll('.site-header nav a[href^="#"]')];
const spySections = sectionSpyLinks
  .map(link => {
    const id = link.getAttribute('href')?.slice(1);
    const sec = id ? document.getElementById(id) : null;
    return sec ? { link, sec } : null;
  })
  .filter(Boolean);

function updateScrollTelemetry() {
  const scrollY = window.scrollY || window.pageYOffset || 0;
  const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const ratio = maxScroll > 24 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;
  const coverClosed = document.body.getAttribute('data-cover') === 'closed';

  root.classList.toggle('is-scrolled', scrollY > 12);
  root.style.setProperty('--scroll-progress', ratio.toFixed(4));
  root.style.setProperty('--scroll-progress-alpha', !coverClosed && maxScroll > 60 && scrollY > 8 ? '1' : '0');

  const pctLabel = scrollY < 24 || maxScroll <= 24 ? 'TOP' : `${Math.round(ratio * 100)}%`;
  for (const el of scrollPctEls) {
    el.textContent = pctLabel;
  }

  if (spySections.length > 0) {
    if (coverClosed || scrollY < 100) {
      for (const { link } of spySections) {
        link.classList.remove('is-current');
        link.removeAttribute('aria-current');
      }
    } else {
      const probeY = scrollY + window.innerHeight * 0.28;
      let current = spySections[0];
      for (const entry of spySections) {
        if (entry.sec.offsetTop <= probeY) current = entry;
      }
      for (const entry of spySections) {
        const active = entry === current;
        entry.link.classList.toggle('is-current', active);
        if (active) entry.link.setAttribute('aria-current', 'location');
        else entry.link.removeAttribute('aria-current');
      }
    }
  }
}

window.addEventListener('scroll', updateScrollTelemetry, { passive: true });
window.addEventListener('resize', updateScrollTelemetry, { passive: true });
updateScrollTelemetry();

for (const btn of backUpBtns) {
  btn.addEventListener('click', () => {
    btn.classList.add('is-launching');
    window.setTimeout(() => btn.classList.remove('is-launching'), 360);
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  });
}

import './telemetry.js';
