const twoSpaces = / {2,}/g

const GetObjectDescription = (obj, precision = 1) => {
  const { type } = obj

  let output
  let count = null

  if (type === 'Blitter') {
    count = obj.children.list.length
  } else if (type === 'ParticleEmitter') {
    count = obj.getParticleCount()
  } else if (type === 'SpriteGPULayer') {
    count = obj.memberCount
  } else if (type === 'TilemapLayer' || type === 'TilemapGPULayer') {
    count = obj.tilesTotal
  } else if (obj.list) {
    count = obj.list.length
  }

  const countStr = count === null ? '' : `(${count})`

  if (typeof obj.depth === 'number') {
    const visible = obj.visible ? '+' : '-'
    const pos =
      typeof obj.x === 'number'
        ? `(${obj.x.toFixed(precision)}, ${obj.y.toFixed(precision)})`
        : ''
    const depth = obj.depth.toFixed(precision)

    output = `${visible} ${obj.type} ${obj.name} ${pos} ${depth} ${countStr}`
  } else {
    output = `${obj.type} ${obj.name} ${countStr}`
  }

  output = output.replace(twoSpaces, ' ').trimEnd()

  return output
}

export default GetObjectDescription
