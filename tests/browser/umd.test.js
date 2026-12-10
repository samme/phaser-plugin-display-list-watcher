import Phaser from 'phaser'
import { afterAll, beforeAll, describe, expect, test } from 'vitest'

const UMD_URL = '/dist/display-list-watcher.umd.js'

beforeAll(async () => {
  window.Phaser = Phaser

  await new Promise((resolve, reject) => {
    const script = document.createElement('script')

    script.src = UMD_URL
    script.onload = resolve
    script.onerror = () => reject(new Error(`Failed to load ${UMD_URL}`))
    document.head.append(script)
  })
})

afterAll(() => {
  // biome-ignore lint/performance/noDelete: deglobalize
  delete window.DisplayListWatcher
})

describe('window', () => {
  test('has DisplayListWatcher', () => {
    expect(window).toHaveProperty('DisplayListWatcher')
  })

  test('DisplayListWatcher is a function', () => {
    expect(window.DisplayListWatcher).toBeTypeOf('function')
  })
})

describe('DisplayListWatcher', () => {
  test('is a function', () => {
    expect(window.DisplayListWatcher).toBeTypeOf('function')
  })

  test('extends Phaser.Plugins.ScenePlugin', () => {
    expect(Object.getPrototypeOf(window.DisplayListWatcher.prototype)).toBe(
      Phaser.Plugins.ScenePlugin.prototype
    )
  })

  test('has prototype.boot() function', () => {
    expect(window.DisplayListWatcher.prototype.boot).toBeTypeOf('function')
  })
})
