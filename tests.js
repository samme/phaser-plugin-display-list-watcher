import 'mocha/mocha.js'
import { assert } from 'chai'
import Phaser from 'phaser'
import DisplayListWatcher from './src/main'

const { mocha, Mocha } = window

mocha.setup('bdd')

const { describe: context, test } = Mocha

context('Phaser', () => {
  test('is an object', () => {
    assert.isObject(Phaser)
  })

  test('is the required version', () => {
    assert.propertyVal(Phaser, 'VERSION', '4.0.0 RC7')
  })
})

context('DisplayListWatcher', () => {
  test('is a function', () => {
    assert.isFunction(DisplayListWatcher)
  })
})

for (const config of [{ type: Phaser.CANVAS }, { type: Phaser.WEBGL }]) {
  context(`Add the plugin to the game (${JSON.stringify(config)})`, () => {
    test('With `plugins.scene`, the plugin class is in the plugin manager', (done) => {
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
          preBoot: () => {
            console.debug('preBoot')
          },
          postBoot: (game) => {
            console.debug('postBoot')

            assert.include(game.plugins.scenePlugins, 'DisplayListWatcher')

            done()
          }
        }
      })
    })
  })
}

mocha.checkLeaks()
mocha.globals(['Phaser'])
mocha.run()
