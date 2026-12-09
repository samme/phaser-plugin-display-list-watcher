import Phaser from 'phaser'

import './dist/display-list-watcher.umd.js'

// Manual harness: the automated tests are in tests/browser/.
new Phaser.Game({
  plugins: {
    scene: [
      {
        key: 'DisplayListWatcher',
        // biome-ignore lint/correctness/noUndeclaredVariables: global
        plugin: DisplayListWatcher,
        start: true
      }
    ]
  }
})
