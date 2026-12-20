import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { test } from 'node:test'
import ts from 'typescript'
import { Payment, Shop } from './fixtures/store-evolution.ts'

// @need verification: verification-public-site
test('adding mixed payment exposes each missing mapping and rejects a mistyped price', () => {
  const file = resolve('test/fixtures/store-evolution.ts')
  const original = readFileSync(file, 'utf8')
  const diagnose = (source: string) => {
    const options = { strict: true, noEmit: true, types: [], target: ts.ScriptTarget.ES2024 }
    const host = ts.createCompilerHost(options)
    const read = host.readFile.bind(host)
    host.readFile = (name) => (resolve(name) === file ? source : read(name))
    const program = ts.createProgram([file], options, host)
    return program
      .getSemanticDiagnostics(program.getSourceFile(file))
      .map((d) => [d.code, source.slice(d.start!, d.start! + d.length!)])
  }
  const entries = new Map([
    ['prices', '  mixed: { coins: 20, vouchers: 1 },'],
    ['limits', '  mixed: 1,'],
    ['labels', "  mixed: 'Combined',"],
  ])
  for (const missing of [
    [],
    ['prices'],
    ['limits'],
    ['labels'],
    ['prices', 'limits'],
    ['limits', 'labels'],
    ['prices', 'labels'],
    ['prices', 'limits', 'labels'],
  ]) {
    const source = missing.reduce((text, key) => text.replace(entries.get(key)!, ''), original)
    assert.deepEqual(
      diagnose(source),
      missing.map((key) => [2741, key]),
    )
  }
  assert.deepEqual(diagnose(original.replace('coins: 20', "coins: '20'")), [[2322, 'coins']])
  assert.deepEqual(diagnose(original.replace('coins: 20', 'coins: 19')), [])
})

// @need verification: verification-public-site
test('432 attempts agree on payment, wallet, stock and remaining quota', () => {
  const cases = [
    [Payment.Coins, 30, 0, 2, 'Paid'],
    [Payment.Voucher, 0, 1, 2, 'Redeemed'],
    [Payment.Gift, 0, 0, 1, 'Claimed'],
    [Payment.Mixed, 20, 1, 1, 'Combined'],
  ] as const
  let attempts = 0
  for (const [mode, cost, tickets, limit, success] of cases)
    for (const coins of [0, 19, 20, 29, 30, 60])
      for (const vouchers of [0, 1, 2])
        for (const stock of [0, 1, 2]) {
          const shop = new Shop(coins, vouchers, stock)
          const available = Math.min(
            stock,
            limit,
            cost === 0 ? 2 : Math.floor(coins / cost),
            tickets === 0 ? 2 : vouchers,
          )
          for (const step of [1, 2]) {
            const sold = Math.min(step, available)
            const amount = coins - sold * cost
            const left = vouchers - sold * tickets
            const result = shop.buy(mode)
            if (step <= available) assert.equal(result, success)
            else if (stock === sold) assert.equal(result, 'Sold out')
            else if (limit === sold) assert.equal(result, 'Limit')
            else if (amount < cost) assert.equal(result, 'Need coins')
            else assert.equal(result, 'Need voucher')
            assert.equal(shop.state(mode), [amount, left, stock - sold, limit - sold].join(','))
            attempts++
          }
        }
  assert.equal(attempts, 432)
})

// @need verification: verification-public-site
test('payment modes share stock but keep independent quotas', () => {
  const shop = new Shop(60, 2, 2)
  assert.equal(shop.buy(Payment.Mixed), 'Combined')
  assert.equal(shop.buy(Payment.Mixed), 'Limit')
  assert.equal(shop.state(Payment.Mixed), '40,1,1,0')
  assert.equal(shop.buy(Payment.Coins), 'Paid')
  assert.equal(shop.state(Payment.Coins), '10,1,0,1')
  assert.equal(shop.buy(Payment.Gift), 'Sold out')
})
