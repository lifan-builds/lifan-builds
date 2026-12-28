// Olallie Meadows (672:WA:SNTL), Dec 15–19, 2026. Paired day-ahead
// settled 24h forecast and station totals in inches, rounded to 0.01".
const snowDays = [[3.01, 1], [3.44, 6], [1.91, 1], [6.40, 14], [3.73, 5]];

// The published run records totals, not a per-action time series.
function replay() {
  const range = document.querySelector('#steps');
  const play = document.querySelector('#play');
  const lanes = [...document.querySelectorAll('#race .lane')];
  const totals = [231125, 5732, 1510];
  const logSpan = Math.log10(totals[0] / 100);
  const ticks = document.querySelectorAll('#race .axis span');
  ticks.forEach((label, i) => { label.style.left = (100 * i / logSpan) + '%'; });
  let timer;

  function draw() {
    const step = range.valueAsNumber;
    document.querySelector('#step-count').textContent = step + ' / 10';
    document.querySelector('#projection').textContent = step === 10 ? 'Measured totals' : 'Est. · even cost per step';
    lanes.forEach((lane, index) => {
      const count = Math.round(totals[index] * step / 10);
      const share = Math.log10(count / 100) / logSpan;
      lane.querySelector('i').style.setProperty('--level', share);
      lane.querySelector('output').textContent = (step === 10 ? '' : '≈') + count.toLocaleString('en-US');
    });
    range.setAttribute('aria-valuetext', 'Step ' + step + ' of 10');
  }

  function stop() {
    clearInterval(timer);
    timer = null;
    play.textContent = range.value === '10' ? 'Replay' : 'Play';
  }

  range.addEventListener('input', () => { stop(); draw(); });
  play.addEventListener('click', () => {
    if (timer) return stop();
    if (range.value === '10') range.value = 1;
    draw();
    play.textContent = 'Pause';
    timer = setInterval(() => {
      range.stepUp();
      draw();
      if (range.value === '10') stop();
    }, 460);
  });
  draw();
  return stop;
}

function forecast() {
  const plot = document.querySelector('.snowplot');
  const day = plot.querySelector('input');
  const cursor = plot.querySelector('#crosshair');
  const labels = document.querySelectorAll('#snow-values b');
  const x = i => 10 + i * 120;
  const y = inches => 118 - inches * 7.4;
  plot.querySelectorAll('polyline').forEach((line, i) => {
    line.setAttribute('points', snowDays.map((v, j) => x(j) + ',' + y(v[i])).join(' '));
  });
  function draw() {
    const index = day.valueAsNumber;
    cursor.setAttribute('transform', 'translate(' + x(index) + ' 0)');
    cursor.querySelectorAll('circle').forEach((dot, i) => dot.setAttribute('cy', y(snowDays[index][i])));
    labels[0].textContent = 'Dec ' + (15 + index);
    labels[1].textContent = snowDays[index][0].toFixed(2) + '″';
    labels[2].textContent = snowDays[index][1] + '″';
    const tip = plot.querySelector('output');
    tip.textContent = labels[0].textContent + ' · ' + labels[1].textContent + ' / ' + labels[2].textContent;
    tip.style.left = Math.min(71, Math.max(29, x(index) / 5)) + '%';
    day.setAttribute('aria-valuetext', Array.from(labels, b => b.parentElement.textContent).join(', '));
  }
  day.addEventListener('input', draw);
  function point(event) {
    const bounds = plot.getBoundingClientRect();
    day.value = Math.round(((event.clientX - bounds.left) / bounds.width * 500 - 10) / 120);
    draw();
  }
  plot.addEventListener('pointermove', point);
  plot.addEventListener('pointerdown', point);
  draw();
}

function trace(key, states) {
  const panel = document.querySelector('[data-lab="' + key + '"]');
  const buttons = panel.querySelectorAll('.flow button');
  const control = panel.querySelector('#failover');
  function show(index) {
    buttons.forEach((button, i) => {
      button.setAttribute('aria-current', String(i === index));
      button.classList.toggle('visited', i < index);
    });
    panel.querySelector('.trace-note').textContent = states[index];
    if (control) {
      control.textContent = ['Simulate 429', 'Exhaust pool', 'Reset route'][index];
      panel.querySelector('.route-status').textContent = ['6 seats · expiry first', '18.4 ms · 0 drops', '30 s watcher · Gemini'][index];
    }
  }
  buttons.forEach((button, i) => button.addEventListener('click', () => show(i)));
  control?.addEventListener('click', () => {
    const index = Array.from(buttons).findIndex(button => button.getAttribute('aria-current') === 'true');
    show((index + 1) % buttons.length);
  });
  show(0);
}

export function initInstruments(builds) {
  const stop = replay();
  forecast();
  trace('autofill', [
    'The extension checks the origin of the active tab. A one-time handle identifies the approved request.',
    'The local socket checks the peer’s user ID. The request travels between processes on this Mac.',
    'Keychain protects the encryption key. The vault releases approved fields to the matching page, keeping the password out of chat.'
  ]);
  trace('quotaswitch', [
    'The local gateway picks expiring API credits first. Six seats are available in this example.',
    'HTTP 429 → next seat. The recorded gateway example switched in 18.4 ms with zero dropped streams.',
    'The 30-second watcher can resume Antigravity on Gemini when the Claude pool is exhausted.'
  ]);
  const questions = {
    fmu: ['What does an', 'agent cost?'],
    closesnow: ['How much', 'snow fell?'],
    autofill: ['Who sees', 'your login?'],
    quotaswitch: ['HTTP 429.', 'What next?']
  };
  const tabs = [...document.querySelectorAll('[data-instrument]')];
  function choose(key) {
    stop();
    for (const tab of tabs) tab.setAttribute('aria-pressed', String(tab.dataset.instrument === key));
    for (const panel of document.querySelectorAll('[data-lab]')) panel.hidden = panel.dataset.lab !== key;
    const title = document.querySelector('.thesis h1');
    title.firstChild.textContent = questions[key][0];
    title.querySelector('span').textContent = questions[key][1];
    document.querySelector('#sample-command').textContent = builds[key].command;
  }
  tabs.forEach(tab => tab.addEventListener('click', () => choose(tab.dataset.instrument)));
  document.querySelectorAll('[data-preview]').forEach(btn => btn.addEventListener('click', () => {
    choose(btn.dataset.preview);
    tabs.find(t => t.dataset.instrument === btn.dataset.preview).focus({ preventScroll: true });
    document.querySelector('#instrument').scrollIntoView({ block: 'center' });
  }));
  return index => {
    if (!tabs[index]) return;
    tabs[index].click();
    if (tabs[index].getBoundingClientRect().top < 60) tabs[index].scrollIntoView({ block: 'center' });
  };
}

// Keep card readouts in-place so comparing builds never loses the current filter.
export function initReadouts() {
  const series = {
    fmu: [
      ['WebMCP', '104 ms', 104], ['DOM diff', '281 ms', 281],
      ['agent-browser', '1,608 ms', 1608], ['Playwright', '1,850 ms', 1850]
    ],
    closesnow: snowDays.map(([forecast, observed], i) =>
      ['Dec ' + (15 + i), forecast.toFixed(2) + '″ forecast · ' + observed + '″ actual', observed]),
    autofill: [['Vault', 'AES-GCM on device'], ['Broker', 'One-time handle'], ['Page', 'Origin-bound fields']],
    quotaswitch: [['Pool', '6 seats'], ['Failure', 'HTTP 429'], ['Resume', '18.4 ms · 0 dropped streams']]
  };
  for (const preview of document.querySelectorAll('[data-preview]')) {
    const points = series[preview.dataset.preview];
    const max = Math.max(...points.map(([, , value]) => value || 0));
    const rail = document.createElement('div');
    rail.className = 'signal-rail';
    const readout = document.createElement('output');
    const options = document.createElement('div');
    options.setAttribute('role', 'group');
    options.setAttribute('aria-label', preview.closest('article').querySelector('h3').textContent + ' measurements');
    function inspect(index) {
      const [name, value] = points[index];
      readout.textContent = name + ' · ' + value;
      Array.from(options.children).forEach((button, i) => button.setAttribute('aria-current', String(i === index)));
    }
    points.forEach(([label, detail, value], i) => {
      const button = document.createElement('span');
      button.className = 'signal-readout';
      button.setAttribute('aria-label', label + ' · ' + detail);
      if (max) button.style.setProperty('--bar', (value / max * 100) + '%');
      else button.textContent = String(i + 1).padStart(2, '0');
      for (const event of ['click', 'pointerenter', 'focus']) button.addEventListener(event, () => inspect(i));
      options.append(button);
    });
    rail.append(options, readout);
    preview.after(rail);
    inspect(preview.dataset.preview === 'closesnow' ? 3 : 0);
  }
}
