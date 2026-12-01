import test from 'node:test';
import assert from 'node:assert/strict';
import {products} from '../app/data/products.ts';
import {defaultSelection, parseSelection, selectionParams, filterCatalog, documentedSizes, matchingColour} from '../app/lib/catalog-selection.ts';
import {productColours} from '../app/lib/product-colours.ts';

test('catalog links restore valid filters, preserve attribution and reject unknown values',()=>{
 const input={...defaultSelection,q:'黑色 BQ',colour:'black',size:'40',closure:'Zip-Up',limit:24};
 const params=selectionParams(input,new URLSearchParams('utm_source=sample&compare=BQ001,BQ003'));
 assert.deepEqual(parseSelection(params, products.length),input);
 assert.equal(params.get('utm_source'),'sample');assert.equal(params.get('compare'),'BQ001,BQ003');
 assert.deepEqual(parseSelection(new URLSearchParams('direction=unknown&closure=Fake&colour=golden&size=999&show=-1&sort=popular'), products.length),defaultSelection);
 assert.equal(parseSelection(new URLSearchParams('q='+'a'.repeat(300)), products.length).q.length,80);
 assert.equal(parseSelection(new URLSearchParams('closure=Dial'), products.length).closure,'Dial');
});
test('catalog restores expanded and legacy links within the current product count', () => {
  for (const [query, count, expected] of [
    ['show=132', 176, 132],
    ['show=304', 176, 176],
    ['show=176', 176, 176],
    ['show=-3', 176, 12],
    ['show=bogus', 176, 12],
    ['show=Infinity', 176, 12],
    ['show=120', 176, 120],
    ['show=24&direction=fleece', 176, 24],
    ['direction=fleece', 176, 12],
    ['show=132', 7, 7],
    ['show=132', 0, 0],
  ]) {
    assert.equal(parseSelection(new URLSearchParams(query), count).limit, expected, query);
  }
});
test('dial filtering keeps rotary-closure footwear distinct from lace-up styles',()=>{
 const filtered=filterCatalog(products,{...defaultSelection,closure:'Dial'});
 for (const code of ['BQ-LQ02412','BQ-LQ02503']) assert.ok(filtered.some(p=>p.code===code),code);
 assert.ok(filtered.every(p=>p.closure==='Dial'));
 const brownDial=filterCatalog(products,{...defaultSelection,closure:'Dial',colour:'neutral'});
 assert.equal(brownDial.find(p=>p.code==='BQ-LQ02503')?.code,'BQ-LQ02503');
 assert.equal(matchingColour(brownDial.find(p=>p.code==='BQ-LQ02503'),'neutral'),'tan');
});
test('colour and size intersections return source-backed photo choices without inventing EU conversions',()=>{
 const selected=filterCatalog(products,{...defaultSelection,colour:'black',size:'40'});
 assert.ok(selected.length>0);
 for(const p of selected){assert.ok(documentedSizes(p).includes(40));assert.ok(productColours(p).some(c=>c.id===matchingColour(p,'black')&&/black/i.test(c.name)));}
 assert.deepEqual(documentedSizes(products.find(p=>p.code==='BQ-C2627')),[]);
 assert.deepEqual(filterCatalog(products,{...defaultSelection,q:'BQ018',colour:'blue'}),[]);
 assert.equal(filterCatalog(products,{...defaultSelection,q:'BQ018 薰衣草紫'})[0].code,'BQ018');
 assert.ok(filterCatalog(products,{...defaultSelection,closure:'Zip-Up'}).length>0);
});
test('public products and order-facing models use only their current Beiqiang identity',()=>{
 for (const product of products) {assert.equal(product.sourceModel,product.code);assert.match(product.sourceModel,/^BQ/);}
});

test('a solid-colour photo takes precedence over a mixed-colour match',()=>{
 assert.equal(matchingColour(products.find(p=>p.code==='BQ004'),'black'),'all-black');
});

test('EU paired ranges include intermediate and final labels without asserting individual availability',()=>{
 const product=products.find(p=>p.code==='BQ1045');
 assert.deepEqual(documentedSizes(product),[36,37,38,39,40,41,42,43,44,45]);
 for(const size of ['36','38','40','42','44','45']){
  assert.equal(filterCatalog(products,{...defaultSelection,q:'BQ1045',size})[0]?.code,'BQ1045');
 }
 for(const size of ['35','46']) assert.deepEqual(filterCatalog(products,{...defaultSelection,q:'BQ1045',size}),[]);
 for(const code of ['BQ-C2627','BQ-CA67']) {
  assert.deepEqual(documentedSizes(products.find(p=>p.code===code)),[]);
  assert.deepEqual(filterCatalog(products,{...defaultSelection,q:code,size:'40'}),[]);
 }
});

test('EU size parsing requires a complete, bounded range with coherent paired endpoints',()=>{
 const withSize=size=>({...products[0],size});
 assert.deepEqual(documentedSizes(withSize('EU 39–45')),[39,40,41,42,43,44,45]);
 assert.deepEqual(documentedSizes(withSize('EU 36-37–46-47')),Array.from({length:12},(_,i)=>36+i));
 for(const size of ['36–45','EU 45–39','EU 19–40','EU 39–56','EU 36-38–44-45','EU 36-37–43-44','EU 36-37–44-','EU 36–45 extra']) {
  assert.deepEqual(documentedSizes(withSize(size)),[],size);
 }
});


test('discontinuous documented EU sizes preserve gaps in filters and large-size direction', async()=>{
 const item=products.find(p=>p.code==='BQ-LQ052');
 assert.equal(item.size,'EU 39, 42–48');
 assert.deepEqual(documentedSizes(item),[39,42,43,44,45,46,47,48]);
 for(const size of ['39','42','43','44','45','46','47','48']) assert.equal(filterCatalog(products,{...defaultSelection,q:item.code,size})[0]?.code,item.code);
 for(const size of ['38','40','41','49']) assert.deepEqual(filterCatalog(products,{...defaultSelection,q:item.code,size}),[]);
 const { productMatchesCatalogDirection }=await import('../app/lib/catalog-filtering.ts');
 assert.equal(productMatchesCatalogDirection(item,'large_size'),true);
 const { productFact }=await import('../app/data/europe-products.ts');
 for(const locale of ['de','fr','es']) { assert.equal(productFact(item.size,locale),item.size); assert.equal(productFact('EU 39, 42–60',locale),''); }
 for(const size of ['EU 39, 42–60','EU 39, 48–42','EU 39, unknown','EU 19, 42–48']) assert.deepEqual(documentedSizes({...item,size}),[]);
});


test('hook-and-loop and toggle closures round-trip and filter as distinct recorded types', async()=>{
 const {closureZh}=await import('../app/data/products-zh.ts');const {productFact}=await import('../app/data/europe-products.ts');
 for(const [closure,code,zh] of [['Hook & Loop','BQ1021','魔术贴搭扣'],['Toggle','BQ-LQ2633','抽绳扣']]) {
  const state={...defaultSelection,closure};const url=selectionParams(state).toString();assert.equal(parseSelection(new URLSearchParams(url), products.length).closure,closure);
  const found=filterCatalog(products,state);assert.ok(found.some(p=>p.code===code));assert.ok(found.every(p=>p.closure===closure));assert.equal(closureZh(closure),zh);
  assert.ok(filterCatalog(products,{...defaultSelection,q:zh}).some(p=>p.code===code));
  for(const l of ['de','fr','es']) { const translated=productFact(closure,l);assert.ok(translated);assert.notEqual(translated,closure); }
 }
});


test('unconverted BQ1017 labels do not enter the EU-size filter',()=>{
 const p=products.find(x=>x.code==='BQ1017');assert.deepEqual(documentedSizes(p),[]);
 assert.ok(filterCatalog(products,{...defaultSelection,q:'BQ1017'}).includes(p));
 assert.ok(!filterCatalog(products,{...defaultSelection,q:'BQ1017',size:'40'}).includes(p));
});

test('buyer-entered sizes use documented EU options and preserve the other filters', () => {
  const find = q => filterCatalog(products, {...defaultSelection, q}).map(p => p.code);
  const eligible = filterCatalog(products, {...defaultSelection, size: '47'}).map(p => p.code);
  assert.ok(eligible.length > 1);
  for (const query of ['47', 'ＥＵ４７', 'EU 47', 'size 47', 'Größe 47', 'EU-Größe 47', 'pointure EU 47', 'talla EU 47', '47码']) {
    assert.deepEqual(find(query), eligible, query);
  }
  assert.deepEqual(find('47,48,48'), eligible.filter(code => {
    const product = products.find(p => p.code === code);
    return documentedSizes(product).includes(48);
  }));
  assert.deepEqual(find('US 47'), []);
  assert.deepEqual(find('UK 10'), []);
  assert.ok(!find('40').includes('BQ1017'));
  assert.deepEqual(filterCatalog(products, {...defaultSelection, q:'EU 47', colour:'black'}),
    filterCatalog(products, {...defaultSelection, size:'47', colour:'black'}));
});

test('search recognises formatted model numbers and established footwear spellings', () => {
  const find = q => filterCatalog(products, {...defaultSelection, q}).map(p => p.code);
  for (const q of ['BQ032','BQ-032','BQ 032','ＢＱ０３２']) assert.deepEqual(find(q), ['BQ032']);
  assert.deepEqual(find('BQ M858'), ['BQ-M858']);
  assert.deepEqual(find('trainers'), find('sneakers'));
  assert.ok(find('trainers').length > 1);
  assert.deepEqual(find('wide-toe-box'), find('wide toe box'));
  for (const p of products.filter(p => p.collections.includes('wide-toe-box'))) assert.ok(find('wide toe box').includes(p.code));
  const shapeOnly = { ...products[0], code: "TEST", name: "Round toe shoe", group: "Walking", collections: ["wide-toe-box"] };
  assert.deepEqual(filterCatalog([shapeOnly], {...defaultSelection, q:'wide fit'}), []);
});
