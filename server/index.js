import http from 'node:http';
import { URL } from 'node:url';

const PORT = Number(process.env.PORT || 8787);
const HOST = '127.0.0.1';

const KEYWORD_CATALOG = [
  { key: 'ultrasonic', match: /ultrasonic|hc-sr04|sonar|rangefinder|distance sensor/i, label: 'HC-SR04 Ultrasonic Sensor' },
  { key: 'lidar', match: /lidar|tof|vl53l0x|laser ranging/i, label: 'LiDAR / ToF Sensor' },
  { key: 'ir', match: /\bir sensor\b|infrared|line follow|tcrt5000|obstacle sensor/i, label: 'IR Sensor Array' },
  { key: 'servo', match: /servo|sg90|mg996|pan[- ]tilt|gimbal/i, label: 'Servo Actuator' },
  { key: 'l298n', match: /l298n|l293d|h-bridge|motor driver|tb6612/i, label: 'Motor Driver (L298N / TB6612)' },
  { key: 'arduino', match: /arduino|atmega328|uno r3|uno r4|nano/i, label: 'Arduino Uno / Nano' },
  { key: 'esp32', match: /esp32|esp8266|nodemcu|wi-fi|bluetooth/i, label: 'ESP32 Microcontroller' },
  { key: 'rpi', match: /raspberry pi|jetson|opencv|edge ai|computer vision/i, label: 'Raspberry Pi / Vision SBC' },
  { key: 'camera', match: /camera|esp32-cam|vision|object detection|yolo|image classif/i, label: 'Camera / Vision Module' },
  { key: 'imu', match: /imu|mpu6050|gyroscope|accelerometer|odometry|encoder/i, label: 'IMU / Wheel Encoders' },
  { key: 'solar', match: /solar|photovoltaic|ldr|photoresistor|tracker/i, label: 'Solar Panel + LDR Array' },
  { key: 'dht', match: /dht11|dht22|bme280|bmp280|temperature|humidity|weather|air quality|mq-135/i, label: 'Environmental Sensor Suite' },
  { key: 'moisture', match: /moisture|soil|pump|relay|irrigation|hydroponic|plant/i, label: 'Soil Moisture & Pump Relay' },
  { key: 'pid', match: /\bpid\b|slam|path planning|a\*|kalman|navigation|autonomous/i, label: 'Autonomous Navigation Logic' },
  { key: 'drone', match: /drone|quadcopter|uav|brushless|flight controller|esc/i, label: 'Brushless UAV Flight Stack' },
  { key: 'wind', match: /wind turbine|generator|anemometer|renewable|alternator/i, label: 'Wind Turbine Generator' },
  { key: 'traffic', match: /traffic|pedestrian|intersection|signal/i, label: 'Smart Traffic Control Logic' },
  { key: 'ml', match: /machine learning|neural network|tensorflow|tflite|scikit|teachable|classifier/i, label: 'Machine Learning Model' },
];

async function fetchJsonWithTimeout(url, options = {}, timeoutMs = 4500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      ...options,
      signal: controller.signal,
      headers: {
        'User-Agent': 'StemCraftLab-K12-Education/1.0 (Educational prototype)',
        Accept: 'application/json',
        ...(options.headers || {}),
      },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function cleanText(text, maxLen = 220) {
  if (!text) return '';
  const stripped = String(text)
    .replace(/<[^>]*>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return stripped.length > maxLen ? `${stripped.slice(0, maxLen - 1).trim()}…` : stripped;
}

async function searchWikipedia(query) {
  const q = encodeURIComponent(query);
  const url = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${q}&srlimit=3&format=json&origin=*`;
  const data = await fetchJsonWithTimeout(url);
  const hits = data?.query?.search || [];
  return hits.map((item) => ({
    source: 'Wikipedia',
    type: 'encyclopedia',
    title: item.title,
    snippet: cleanText(item.snippet, 200),
    url: `https://en.wikipedia.org/wiki/${encodeURIComponent(item.title.replace(/\s+/g, '_'))}`,
    badge: 'Reference',
  }));
}

async function searchGitHub(query) {
  const enhanced = `${query} arduino OR robotics OR stem OR python`;
  const url = `https://api.github.com/search/repositories?q=${encodeURIComponent(enhanced)}&sort=stars&order=desc&per_page=3`;
  const data = await fetchJsonWithTimeout(url);
  const items = data?.items || [];
  return items.map((repo) => ({
    source: 'GitHub',
    type: 'repository',
    title: repo.full_name,
    snippet: cleanText(repo.description || `Open-source ${repo.language || 'STEM'} project repository`, 180),
    url: repo.html_url,
    badge: repo.stargazers_count ? `★ ${repo.stargazers_count.toLocaleString()}` : 'Open Source',
  }));
}

async function searchDuckDuckGo(query) {
  const url = `https://api.duckduckgo.com/?q=${encodeURIComponent(query + ' robotics arduino stem')}&format=json&no_html=1&skip_disambig=1`;
  const data = await fetchJsonWithTimeout(url);
  if (!data) return [];
  const results = [];
  if (data.AbstractText && data.AbstractURL) {
    results.push({
      source: 'Web Knowledge',
      type: 'web',
      title: data.Heading || query,
      snippet: cleanText(data.AbstractText, 220),
      url: data.AbstractURL,
      badge: 'Web Digest',
    });
  }
  const related = Array.isArray(data.RelatedTopics) ? data.RelatedTopics : [];
  for (const topic of related.slice(0, 2)) {
    if (topic?.Text && topic?.FirstURL) {
      results.push({
        source: 'DuckDuckGo',
        type: 'web',
        title: cleanText(topic.Text.split(' - ')[0], 64),
        snippet: cleanText(topic.Text, 180),
        url: topic.FirstURL,
        badge: 'Related',
      });
    }
  }
  return results;
}

async function searchOpenAlex(query) {
  const url = `https://api.openalex.org/works?search=${encodeURIComponent(query + ' education robotics')}&per-page=2`;
  const data = await fetchJsonWithTimeout(url);
  const works = data?.results || [];
  return works.map((w) => ({
    source: 'OpenAlex',
    type: 'academic',
    title: cleanText(w.title || 'STEM Research Paper', 90),
    snippet: cleanText(
      `Published ${w.publication_year || 'recent'} · Cited by ${w.cited_by_count || 0}${w.primary_location?.source?.display_name ? ` · ${w.primary_location.source.display_name}` : ''}`,
      180
    ),
    url: w.doi || w.id,
    badge: w.publication_year ? `${w.publication_year}` : 'Paper',
  }));
}

function sendJson(res, status, payload) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Cache-Control': 'no-store',
  });
  res.end(JSON.stringify(payload));
}

const server = http.createServer(async (req, res) => {
  const parsedUrl = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);

  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET,OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    });
    res.end();
    return;
  }

  if (parsedUrl.pathname === '/api/health') {
    sendJson(res, 200, { ok: true, service: 'stemcraft-research-api', timestamp: new Date().toISOString() });
    return;
  }

  if (parsedUrl.pathname === '/api/research') {
    const query = (parsedUrl.searchParams.get('q') || '').trim();
    const grade = Number(parsedUrl.searchParams.get('grade') || 10);
    if (!query) {
      sendJson(res, 400, { error: 'Missing query parameter q' });
      return;
    }

    const searchPhrase = `${query} ${grade >= 9 ? 'arduino esp32 sensors' : 'robotics stem project'}`;
    const [wikiRes, ghRes, ddgRes, alexRes] = await Promise.allSettled([
      searchWikipedia(query),
      searchGitHub(query),
      searchDuckDuckGo(searchPhrase),
      searchOpenAlex(query),
    ]);

    const sources = [
      ...(ddgRes.status === 'fulfilled' ? ddgRes.value : []),
      ...(wikiRes.status === 'fulfilled' ? wikiRes.value : []),
      ...(ghRes.status === 'fulfilled' ? ghRes.value : []),
      ...(alexRes.status === 'fulfilled' ? alexRes.value : []),
    ].filter((s) => s && s.title && s.url);

    const corpus = `${query} ${sources.map((s) => `${s.title} ${s.snippet}`).join(' ')}`;
    const detectedKeywords = KEYWORD_CATALOG.filter((k) => k.match.test(corpus)).map((k) => ({
      key: k.key,
      label: k.label,
    }));

    const live = sources.length > 0;
    const summary = live
      ? `Extracted ${sources.length} live references across ${new Set(sources.map((s) => s.source)).size} public sources for "${query}" (Grade ${grade}).`
      : `Live web endpoints were unreachable right now; generated Grade ${grade} blueprint using StemCraft Lab's built-in engineering knowledge base.`;

    sendJson(res, 200, {
      query,
      grade,
      live,
      fetchedAt: new Date().toISOString(),
      summary,
      sources,
      detectedKeywords,
    });
    return;
  }

  sendJson(res, 404, { error: 'Not found' });
});

server.listen(PORT, HOST, () => {
  console.log(`[stemcraft-api] Research server listening on http://${HOST}:${PORT}`);
});
