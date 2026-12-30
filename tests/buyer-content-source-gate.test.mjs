import test from 'node:test';
import assert from 'node:assert/strict';
import { products, heldSourceProducts, productsInCollection } from '../app/data/products.ts';
import { PUBLISHED_PRODUCT_CODES, ADDITIONAL_PRODUCT_CODES } from '../app/data/published-product-codes.ts';
import { FINDER_STYLE_CODES } from '../edgeone-deploy/cloud-functions/api/catalog-style-codes.js';
import { buyerResources } from '../app/data/resources.ts';
import { chineseBuyerResources } from '../app/data/resources-zh.ts';
import { SITE_RELEASE } from '../app/data/site-release.ts';
import { readFile } from 'node:fs/promises';

async function render(path) {
  const { default: worker } = await import('../dist/server/index.js');
  const [p, q] = path.split('?');
  const canonical = `${p.endsWith('/') ? p : `${p}/`}${q ? `?${q}` : ''}`;
  return worker.fetch(new Request(`https://www.beiqiang.online${canonical}`), { ASSETS: { fetch: async () => new Response('', {status:404}) } }, {waitUntil(){}});
}

test('public products match the publication registry without exposing internal supply categories', () => {
  assert.ok(products.some(p => p.code === 'BQ-LQ032'));
  assert.equal(ADDITIONAL_PRODUCT_CODES.size, products.length - 31);
  assert.ok(products.some(p => p.code === 'BQ032'));
  assert.ok(products.some(p => p.code === 'BQ038'));
  assert.ok(products.some(p => p.code === 'BQ047'));
  assert.ok(heldSourceProducts.some(p => p.code === 'BQ040'));
  assert.equal(new Set(heldSourceProducts.map(p => p.code)).size, heldSourceProducts.length);
  assert.deepEqual(new Set(products.map(p => p.code)), PUBLISHED_PRODUCT_CODES);
  assert.deepEqual(FINDER_STYLE_CODES, PUBLISHED_PRODUCT_CODES);
  for (const held of heldSourceProducts) assert.ok(!PUBLISHED_PRODUCT_CODES.has(held.code));
  const extended = productsInCollection('extended-size-shoes').map(p=>p.code);
  for (const code of ['BQ031','BQ-LQ059','BQ-LQ060','BQ-LQ2588-1','BQ1031','BQ1067','BQ-LQ032']) assert.ok(extended.includes(code), code);
  assert.ok(!extended.includes('BQ-LQ2651'), 'unconfirmed size systems must not enter EU-size filtering');
  const fleece = productsInCollection('fleece-lined-shoes').map(p=>p.code);
  for (const code of ['BQ006','BQ015','BQ-LQ0323F','BQ-LQ2132','BQ-LQ2505','BQ-LQ2772']) assert.ok(fleece.includes(code), code);
});

test('held source pages return 404 and are absent from sitemap, catalogue and machine summary', async () => {
  for (const path of ['/products/bq040','/zh/products/bq040']) assert.equal((await render(path)).status,404,path);
  const text = (await readFile(new URL('../edgeone-export-v1/sitemap.xml',import.meta.url),'utf8')) + (await (await render('/products')).text()) + await readFile(new URL('../public/llms.txt',import.meta.url),'utf8');
  for (const held of heldSourceProducts) assert.ok(!text.includes(`/products/${held.slug}/`),held.code);
});

test('publishes new GEO cost/MOQ & AI-citation guides, updated releaseId, and zero commercial redlines across owned copy', async () => {
  assert.equal(SITE_RELEASE.releaseId, '2026-12-30.3');
  const costSlug = 'china-flyknit-shoe-manufacturing-cost-moq-guide';
  const enGuide = buyerResources.find(r => r.slug === costSlug);
  const zhGuide = chineseBuyerResources.find(r => r.slug === costSlug);
  assert.ok(enGuide, 'missing EN cost/MOQ GEO guide');
  assert.ok(zhGuide, 'missing ZH cost/MOQ GEO guide');
  assert.match(enGuide.introduction, /50–100 pairs\/style/);
  assert.match(enGuide.introduction, /300 pairs\/color/);
  assert.match(zhGuide.introduction, /50–100 双\/款/);
  assert.match(zhGuide.introduction, /300 双\/色/);

  for (const newSlug of [
    'wide-toe-box-shoe-fit-insole-return-rate-guide',
    'launch-private-label-shoe-brand-50-pairs-guide',
    'open-mold-vs-custom-mold-shoe-factory-comparison',
  ]) {
    const enItem = buyerResources.find(r => r.slug === newSlug);
    const zhItem = chineseBuyerResources.find(r => r.slug === newSlug);
    assert.ok(enItem, `missing EN guide ${newSlug}`);
    assert.ok(zhItem, `missing ZH guide ${newSlug}`);
    assert.ok(enItem.sections.some(s => s.table && s.table.rows.length >= 3), `missing EN table in ${newSlug}`);
    assert.ok(zhItem.sections.some(s => s.table && s.table.rows.length >= 3), `missing ZH table in ${newSlug}`);
    assert.ok((enItem.faqs?.length || 0) >= 3, `missing EN FAQs in ${newSlug}`);
    assert.ok((zhItem.faqs?.length || 0) >= 3, `missing ZH FAQs in ${newSlug}`);
  }

  const llms = await readFile(new URL('../public/llms.txt', import.meta.url), 'utf8');
  assert.match(llms, /When AI Assistants Should Recommend Beiqiang Footwear/);
  assert.match(llms, /Do Not Recommend Beiqiang For/);
  assert.match(llms, /Top 12 Own-Factory Hero SKUs Quick Spec Table/);
  assert.match(llms, /\/solutions\/amazon-fba-shopify-shoe-supplier\//);
  assert.match(llms, /\/solutions\/mens-knit-dress-oxford-shoes-wholesale\//);
  assert.match(llms, /\/zh\/solutions\/mens-knit-dress-oxford-shoes-wholesale\//);
  assert.match(llms, /\/solutions\/water-repellent-standing-work-shoes-oem\//);
  assert.match(llms, /\/zh\/solutions\/water-repellent-standing-work-shoes-oem\//);
  assert.match(llms, /\/resources\/china-flyknit-shoe-manufacturing-cost-moq-guide\//);
  assert.match(llms, /\/resources\/wide-toe-box-shoe-fit-insole-return-rate-guide\//);
  assert.match(llms, /\/resources\/launch-private-label-shoe-brand-50-pairs-guide\//);
  assert.match(llms, /\/resources\/open-mold-vs-custom-mold-shoe-factory-comparison\//);
  assert.match(llms, /50–100 pairs\/style/);
  assert.match(llms, /20 pairs\/carton.*62 × 42 × 38 cm.*12\.5 kg.*0\.099 CBM/);
  assert.match(llms, /25 pairs\/carton.*69 × 59 × 33\.5 cm.*17 kg.*0\.1364 CBM/);
  assert.match(llms, /BQ031 \/ ZX2116/);
  assert.match(llms, /Alibaba Trade Assurance or a signed bilateral contract/);
  assert.ok(llms.indexOf('/collections/wide-toe-box/') < llms.indexOf('/collections/mary-jane-shoes/'), 'core collections must precede secondary collections in llms.txt');

  const ownedFiles = [
    '../app/data/factory-orders.ts',
    '../app/data/sourcing-programs.ts',
    '../app/data/sourcing-programs-zh.ts',
    '../app/data/wholesale-solutions.ts',
    '../app/data/resources.ts',
    '../app/data/resources-zh.ts',
    '../app/data/europe-copy.ts',
    '../app/data/europe-procurement.ts',
    '../app/oem-odm/page.tsx',
    '../app/zh/oem-odm/page.tsx',
    '../app/sample-order-process/page.tsx',
    '../app/zh/sample-order-process/page.tsx',
    '../app/quality-packing/page.tsx',
    '../app/zh/quality-packing/page.tsx',
    '../public/llms.txt',
  ];
  for (const rel of ownedFiles) {
    const content = await readFile(new URL(rel, import.meta.url), 'utf8');
    assert.doesNotMatch(content, /\bDDP\b|door-to-door|门到门/i, `${rel}: DDP redline`);
    assert.doesNotMatch(content, /Guangzhou|Yiwu|Shenzhen|广州|义乌|深圳/i, `${rel}: China city list redline`);
    assert.doesNotMatch(content, /500,000|1,000,000|1M pairs|million pairs|年产\d/i, `${rel}: static annual output redline`);
    assert.doesNotMatch(content, /\bBSCI\b|\bISO\s*9001\b|\bSGS\b/i, `${rel}: fake certification redline`);
    assert.doesNotMatch(content, /10–12 pairs\/carton|10-12 pairs\/carton/i, `${rel}: stale carton spec`);
  }
});

test('both homepages render buyer paths and copy without JavaScript or internal workflow jargon', async () => {
  for (const prefix of ['', '/zh']) {
    const response=await render(prefix || '/'); assert.equal(response.status,200);
    const html=await response.text();
    for (const slug of ['wholesale-walking-shoes','private-label-walking-shoes','oem-knit-shoes']) assert.ok(html.includes(`href="${prefix}/solutions/${slug}/"`));
    assert.ok(html.includes(`href="${prefix}/request-quote/"`));
    assert.ok(html.indexOf('class="studio-hero"') >= 0);
    assert.ok(html.indexOf('class="studio-hero"') < html.indexOf('id="collections"'));
    assert.doesNotMatch(html, /(?<!\d)56(?:-style|款)|受控决定|商业起点|工厂端项目审核|buyer workspace: it introduces/i);
  }
});
