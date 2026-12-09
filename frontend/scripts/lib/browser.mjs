import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { preview } from 'vite';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const withBrowser = async (run) => {
  const candidates = process.platform === 'win32'
    ? ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe']
    : ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'];
  const executable = process.env.CHROME_PATH || candidates.find(file => fs.existsSync(file));
  if (!executable) throw new Error('Set CHROME_PATH to a local Chromium browser to run browser checks.');
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'pss-qa-'));
  const server = await preview({ configFile: 'frontend/vite.config.ts', preview: { host: '127.0.0.1', port: 0 } });
  const base = 'http://127.0.0.1:' + server.httpServer.address().port;
  // This isolated, headless test profile contains no user data. The outer tool
  // sandbox still applies; Chromium's child sandbox cannot launch in this host.
  const processHandle = spawn(executable, ['--headless=new', '--no-sandbox', '--disable-gpu', '--disable-extensions', '--no-first-run', '--remote-debugging-port=0', '--user-data-dir=' + profile, 'about:blank'], { windowsHide: true, stdio: 'ignore' });
  let socket;
  const waitFor = async (check, message = 'Browser condition timed out') => {
    for (let attempt = 0; attempt < 120; attempt++) { if (await check()) return; await delay(100); }
    throw new Error(message);
  };
  try {
    const portFile = path.join(profile, 'DevToolsActivePort');
    await waitFor(() => fs.existsSync(portFile), 'Browser debugging port unavailable');
    const port = fs.readFileSync(portFile, 'utf8').split('\n')[0];
    const target = await (await fetch('http://127.0.0.1:' + port + '/json/new?about:blank', { method: 'PUT', signal: AbortSignal.timeout(10000) })).json();
    socket = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => { socket.onopen = resolve; socket.onerror = reject; });
    const pending = new Map();
    const errors = [];
    const failedRequests = [];
    let sequence = 0;
    socket.onmessage = event => {
      const message = JSON.parse(event.data);
      if (message.method === 'Runtime.exceptionThrown') errors.push(message.params.exceptionDetails.exception?.description ?? message.params.exceptionDetails.text);
      if (message.method === 'Network.loadingFailed' && !message.params.canceled) failedRequests.push(message.params.errorText);
      if (!message.id) return;
      const callback = pending.get(message.id);
      if (!callback) return;
      pending.delete(message.id);
      clearTimeout(callback.timer);
      if (message.error) callback.reject(new Error(JSON.stringify(message.error)));
      else callback.resolve(message.result);
    };
    const send = (method, params = {}) => new Promise((resolve, reject) => {
      const id = ++sequence;
      const timer = setTimeout(() => { pending.delete(id); reject(new Error('CDP timeout: ' + method)); }, 15000);
      pending.set(id, { resolve, reject, timer });
      socket.send(JSON.stringify({ id, method, params }));
    });
    const evaluate = async expression => {
      const result = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
      if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description ?? result.exceptionDetails.text);
      return result.result.value;
    };
    const viewport = (width, height = 1000) => send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 600 });
    const click = selector => evaluate('(selector => { const element = document.querySelector(selector); if (!element) throw new Error("Missing target: " + selector); element.click(); })(' + JSON.stringify(selector) + ')');
    const key = async (keyName, shift = false) => {
      await send('Input.dispatchKeyEvent', { type: 'keyDown', key: keyName, code: keyName, modifiers: shift ? 8 : 0, windowsVirtualKeyCode: keyName === 'Tab' ? 9 : keyName === 'Escape' ? 27 : 13 });
      await send('Input.dispatchKeyEvent', { type: 'keyUp', key: keyName, code: keyName, modifiers: shift ? 8 : 0 });
    };
    const screenshot = async (file) => {
      await delay(250);
      const { data } = await send('Page.captureScreenshot', { format: 'png' });
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, Buffer.from(data, 'base64'));
    };
    const navigate = async (fragment = '') => {
      await send('Page.navigate', { url: base + '/' + fragment });
      await waitFor(() => evaluate('!!document.getElementById("contact-section")'), 'Homepage did not render');
      await evaluate('Promise.race([document.fonts.ready.then(() => true), new Promise(resolve => setTimeout(() => resolve(false), 3000))])');
    };
    await send('Runtime.enable');
    await send('Page.enable');
    await send('Page.bringToFront');
    await send('Network.enable');
    await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
    await viewport(1440);
    await navigate();
    await run({ send, evaluate, click, key, screenshot, viewport, navigate, waitFor, delay, errors, failedRequests, base });
  } finally {
    socket?.close();
    processHandle.kill();
    server.httpServer.closeAllConnections();
    await new Promise(resolve => server.httpServer.close(resolve));
  }
};

