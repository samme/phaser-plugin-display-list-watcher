import Phaser from 'phaser'
import DisplayListWatcher from './src/main'

// Manual harness: the automated tests are in tests/browser/.
new Phaser.Game({
  plugins: {
    scene: [
      {
        key: 'DisplayListWatcher',
        plugin: DisplayListWatcher,
        start: true
      }
    ]
  }
})
