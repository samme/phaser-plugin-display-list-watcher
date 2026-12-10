import Phaser from 'phaser'
import DisplayListWatcher from './src/main'

function stringToColor(str) {
  let hash = 5381

  for (let i = 0; i < str.length; i++) {
    hash = (hash * 33) ^ str.charCodeAt(i)
  }

  return hash >>> (0 % 0xffffff)
}

class Example extends Phaser.Scene {
  init() {
    this.cameras
      .add(512, 384, 512, 384)
      .setAngle(45)
      .setBackgroundColor(stringToColor(this.sys.settings.key))
      .centerOn(0, 0)
  }

  preload() {}

  create() {
    this.add.sky('night').addStars()
    this.add.blitter(0, 0, '__DEFAULT').create(0, 0)
    this.add.container(0, 0, [this.add.container(0, 0, this.add.container())])
    this.add.gradient(undefined, 0, 0, 32, 32)
    this.add.layer([this.add.layer(this.add.layer())])
    this.add.noise({}, 0, 0, 16, 16)

    if (this.time !== undefined) {
      this.add.noisecell2d({}, 0, 0, 16, 16)
    }

    this.add.particles(0, 0, '__DEFAULT')
    this.add.shader(0, 0)
    this.add.spriteGPULayer(0, 0, '__DEFAULT')
    this.add.stamp(0, 0, '__DEFAULT')
    this.add.text(0, 0, '👀', { font: '72px sans-serif' }).setName('eyes')

    const tilemap = this.make.tilemap({ data: [[0]] })
    const tileset = tilemap.addTilesetImage('__DEFAULT')

    tilemap.createLayer(0, tileset)

    for (let i = 0; i < 100 * this.scene.getIndex(this); i++) {
      this.add.zone(i, i)
    }

    this.add.zone(-1, -1).setName('last')
  }
}

new Phaser.Game({
  type: Phaser.WEBGL,
  pixelArt: true,
  plugins: {
    scene: [
      {
        key: 'DisplayListWatcher',
        plugin: DisplayListWatcher
      }
    ]
  },
  scene: [
    new Example({ key: '1 active', active: true }),
    new Example({ key: '2 active', active: true }),
    new Example({ key: '3 inactive', active: false }),
    new Example({ key: '4 active', active: true }),
    new Example({
      key: '5 no other plugins',
      active: true,
      plugins: ['DisplayListWatcher']
    }),
    new Example({ key: '6 active', active: true })
  ]
})
