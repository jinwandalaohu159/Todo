import { chromium } from 'playwright';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const PORT = 5176;
const URL = `http://localhost:${PORT}`;

const errors = [];

console.log(`🔍 监控浏览器控制台: ${URL}`);
console.log('按 Ctrl+C 停止监控\n');

const browser = await chromium.launch({
  headless: false,
  devtools: true
});

const context = await browser.newContext();
const page = await context.newPage();

// 监听控制台消息
page.on('console', async (msg) => {
  const type = msg.type();
  const text = msg.text();

  if (type === 'error') {
    console.error(`❌ [Console Error] ${text}`);
    try {
      const args = msg.args();
      for (const arg of args) {
        try {
          const json = await arg.jsonValue();
          if (json && typeof json === 'object') {
            console.error('   详情:', JSON.stringify(json, null, 2));
          }
        } catch {}
      }
    } catch {}
  } else if (type === 'warning') {
    console.warn(`⚠️  [Console Warning] ${text}`);
  } else {
    console.log(`📝 [${type}] ${text}`);
  }
});

// 监听页面错误
page.on('pageerror', (error) => {
  console.error(`\n🔴 [Page Error] ${error.message}`);
  console.error(`   堆栈:\n${error.stack}\n`);
  errors.push({ type: 'page', message: error.message, stack: error.stack });
});

// 监听请求失败
page.on('requestfailed', (request) => {
  const failure = request.failure();
  if (failure) {
    console.error(`🌐 [Request Failed] ${request.url()}`);
    console.error(`   原因: ${failure.errorText}\n`);
  }
});

try {
  await page.goto(URL, { waitUntil: 'domcontentloaded', timeout: 10000 });
  console.log(`✅ 页面已加载\n`);

  // 保持页面打开
  await new Promise(() => {});
} catch (error) {
  console.error(`❌ 无法连接到 ${URL}`);
  console.error('请确保开发服务器正在运行: npm run dev');
  process.exit(1);
} finally {
  await browser.close();
}
