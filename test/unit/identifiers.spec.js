const { test, expect } = require('@playwright/test')
const { utils } = require('web3')
const { getSoliditySha3ForId } = require('../../src/js/utilities')

test('keeps project identifiers from the original client', () => {
  const state = { web3: { instance: () => ({ utils }) } }
  const examples = [
    ['project', ['0011'], '0xa54d819f633860e09cacb9171ef6be2e936675bd0dceb68d0e2188ddd9e9f745'],
    [23, ['01'], '0x02f2c40e8f645f8674073310c445ef3bf0f7945a820d5d9512363f9ddeea5ef8'],
    ['Projet été', ['00'], '0x40ca0db2bcd29a73a0fec0a1c82128165fa7700397681b80ea3b3565008f6c9a'],
    [0, [], '0x2d97e902e03587e5f03c7bbd1c4dec579a2df56b8526f3bcc01c05a4210a0e0c']
  ]

  for (const [key, parts, expected] of examples) {
    expect(getSoliditySha3ForId(state, key, ...parts)).toBe(expected)
  }
})
