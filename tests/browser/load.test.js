import Phaser from 'phaser'
import { afterEach, beforeEach, describe, expect, test } from 'vitest'

describe('load.scenePlugin()', () => {
  let game

  beforeEach(async () => {
    window.Phaser = Phaser

    game = await new Promise((resolve) => {
      new Phaser.Game({
        callbacks: {
          postBoot: resolve
        }
      })
    })
  })

  afterEach(async () => {
    // biome-ignore lint/performance/noDelete: deglobalize
    delete window.DisplayListWatcher

    const destroyed = new Promise((resolve) => {
      game.events.once('destroy', resolve)
    })

    game.destroy(true)

    await destroyed

    game = null
  })

  test('load.scenePlugin("DisplayListWatcher", "dist/display-list-watcher.umd.js") adds the plugin class to the plugin manager', async () => {
    const scene = game.scene.systemScene

    const complete = new Promise((resolve) => {
      scene.load.once('complete', (_loader, totalComplete, totalFailed) => {
        resolve({ totalComplete, totalFailed })
      })
    })

    scene.load
      .scenePlugin('DisplayListWatcher', '/dist/display-list-watcher.umd.js')
      .start()

    const { totalComplete, totalFailed } = await complete

    expect(totalComplete).toBe(1)
    expect(totalFailed).toBe(0)
    expect(window).toHaveProperty('DisplayListWatcher')
    expect(window.DisplayListWatcher).toBeTypeOf('function')
    expect(game.plugins.scenePlugins).toContain('DisplayListWatcher')
  })
})
