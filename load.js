import Phaser from 'phaser'

// Manual harness: the automated tests are in tests/browser/.
new Phaser.Game({
  callbacks: {
    postBoot: (game) => {
      game.scene.systemScene.load
        .scenePlugin('DisplayListWatcher', 'dist/display-list-watcher.umd.js')
        .start()
    }
  }
})
