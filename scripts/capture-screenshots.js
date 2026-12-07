'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

async function main() {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
    await page.goto('http://127.0.0.1:8081/', { waitUntil: 'domcontentloaded' });
    await page.getByText('Kubernetes Microservices WORKING!', { exact: false }).waitFor({ timeout: 45000 });
    await page.locator('#students tbody tr').first().waitFor({ timeout: 15000 });
    await page.waitForTimeout(700);
    await page.screenshot({ path: 'screenshots/05-frontend-browser.png', fullPage: true });

    const report = `<!doctype html><html><meta charset="utf-8"><title>DevOps end-to-end pipeline</title><style>body{font:20px system-ui;background:#f4f7fb;color:#14233c;padding:40px}h1{text-align:center;color:#1f4e78}.flow{display:flex;flex-wrap:wrap;gap:14px;justify-content:center;margin:60px auto;max-width:1400px}.step{background:white;border:2px solid #4675a8;border-radius:14px;padding:24px 18px;min-width:160px;text-align:center;box-shadow:0 5px 18px #14233c22}.arrow{font-size:30px;color:#4675a8;align-self:center}.loop{text-align:center;background:#e9f4ea;padding:18px;border-radius:10px;max-width:900px;margin:auto}</style><h1>DevOps Pipeline — Labs 1–9</h1><div class="flow">${['Plan','Code + Git','Build','Test','SAST / DAST','Package + Nexus','Docker image','Registry','Deploy to Kubernetes','Operate + Scale','Monitor'].map((s,i)=>`${i?'<span class="arrow">→</span>':''}<div class="step">${s}</div>`).join('')}</div><div class="loop">Continuous feedback from Monitor / Operate returns to Plan. Lab 9 demonstrates Service discovery, self-healing, scale, rolling update and rollback.</div></html>`;
    fs.mkdirSync('results', { recursive: true });
    fs.writeFileSync('results/devops-pipeline.html', report);
    await page.setContent(report, { waitUntil: 'load' });
    await page.screenshot({ path: 'screenshots/07-devops-pipeline.png', fullPage: true });
  } finally {
    await browser.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
