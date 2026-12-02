import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PRODUCTS,
  ZEPTO_STORE_URL,
  BLINKIT_STORE_URL,
  BIGBASKET_STORE_URL,
  getQuickCommerceUrl,
} from './cart';

test('catalog contains all 24 official LA Americana products from PDF with EAN codes, USP claims, and quick commerce URLs', () => {
  assert.equal(PRODUCTS.length, 24);
  assert.equal(PRODUCTS[0].name, 'Brown Bread');
  assert.equal(PRODUCTS[0].eanCode, '8904474000189');
  assert.equal(PRODUCTS[1].name, 'Bran Bread');
  assert.equal(PRODUCTS[1].eanCode, '8904474000165');
  assert.equal(PRODUCTS[23].name, 'Croissant - Pain AU Chocolate');
  assert.equal(PRODUCTS[23].eanCode, '8904474003210');

  // Verify prices are not present or defined on any product
  for (const product of PRODUCTS) {
    assert.equal((product as unknown as { price?: number }).price, undefined);
    assert.ok(product.eanCode.length >= 10, `Product ${product.name} must have valid EAN code`);
    assert.ok(product.uspClaims.length >= 4, `Product ${product.name} must have USP claims`);
    assert.ok(product.gallery.length >= 3, `Product ${product.name} must have 3 gallery images`);
    assert.ok(product.zeptoUrl.includes('zeptonow.com'));
    assert.ok(product.blinkitUrl.includes('blinkit.com'));
    assert.ok(product.bigbasketUrl.includes('bigbasket.com'));
    assert.ok(product.category);
    assert.ok(product.flourType);
  }
});

test('getQuickCommerceUrl resolves store and product-level links for Zepto, Blinkit, and BigBasket', () => {
  assert.equal(getQuickCommerceUrl('zepto'), ZEPTO_STORE_URL);
  assert.equal(getQuickCommerceUrl('blinkit'), BLINKIT_STORE_URL);
  assert.equal(getQuickCommerceUrl('bigbasket'), BIGBASKET_STORE_URL);
  assert.equal(getQuickCommerceUrl('zepto', PRODUCTS[0]), PRODUCTS[0].zeptoUrl);
  assert.equal(getQuickCommerceUrl('blinkit', PRODUCTS[0]), PRODUCTS[0].blinkitUrl);
  assert.equal(getQuickCommerceUrl('bigbasket', PRODUCTS[0]), PRODUCTS[0].bigbasketUrl);
});
