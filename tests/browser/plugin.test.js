import Phaser from 'phaser'
import { describe, expect, test, vi } from 'vitest'
import DisplayListWatcher from '../../src/main'
import fontData from '../../src/proggy_clean_inv'

describe('Phaser', () => {
  test('is an object', () => {
    expect(Phaser).toBeTypeOf('object')
  })

  test('is the required version', () => {
    expect(Phaser.VERSION).toBe('4.3.0')
  })
})

describe('DisplayListWatcher', () => {
  test('is a function', () => {
    expect(DisplayListWatcher).toBeTypeOf('function')
  })
})

describe.each([{ type: Phaser.CANVAS }, { type: Phaser.WEBGL }])(
  'Add the plugin to the game ($type)',
  (config) => {
    test('With `plugins.scene`, the plugin class is in the plugin manager', async () => {
      const game = await new Promise((resolve) => {
        new Phaser.Game({
          ...config,
          plugins: {
            scene: [
              {
                key: 'DisplayListWatcher',
                plugin: DisplayListWatcher,
                start: true
              }
            ]
          },
          callbacks: {
            postBoot: resolve
          }
        })
      })

      try {
        expect(game.plugins.scenePlugins).toContain('DisplayListWatcher')

        // The plugin loads its font image asynchronously; let it finish before destroying the game.
        await vi.waitFor(() => {
          expect(game.textures.exists(fontData.image)).toBe(true)
        })
      } finally {
        game.destroy(true)
      }
    })
  }
)
