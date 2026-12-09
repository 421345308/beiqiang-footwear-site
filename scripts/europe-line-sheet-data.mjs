import { factoryOrders } from '../app/data/factory-orders.ts';
import { formatFobRange } from '../app/data/fob-reference-prices.ts';
import { products } from '../app/data/products.ts';
import { selectLineSheetProducts } from '../app/data/line-sheet-selection.ts';
import { productTitle, productFact, productColour, productSizeNote } from '../app/data/europe-products.ts';
import { europeLocales, t } from '../app/data/europe-copy.ts';

const selectedProducts = selectLineSheetProducts(products);
export const sheets = europeLocales.map(locale => ({locale, title:t(locale,'lineSheet'), intro:t(locale,'catalogIntro'), boundary:t(locale,'availability'), supply:t(locale,'supplyIntro'), sample:factoryOrders[locale].tiers[0].detail, delivery:factoryOrders[locale].delivery, contact:t(locale,'quote'), labels:Object.fromEntries(['upper','sole','sizes','closure','colour','view'].map(k=>[k,t(locale,k)])), products:selectedProducts.map(p=>({code:p.code,slug:p.slug,image:p.images[0],title:productTitle(p,locale),upper:productFact(p.upper,locale),sole:productFact(p.sole,locale),size:productFact(p.size,locale),sizeNote:p.sizeNote ? productSizeNote(p.sizeNote,locale) : '',closure:productFact(p.closure,locale),colours:p.colors.map(c=>productColour(c,locale)),fob:formatFobRange(p.code,locale) || ''}))}));
