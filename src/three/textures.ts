import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from 'three';

const canvas = (size: number) => {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  if (!ctx) throw new Error('2D canvas unavailable');
  return { c, ctx };
};

/** Fine basket-weave normal map, generated from a height field. */
export function weaveNormalMap(size = 128, threads = 16) {
  const { c, ctx } = canvas(size);
  const cell = size / threads;
  const height = (x: number, y: number) => {
    const cx = Math.floor(x / cell);
    const cy = Math.floor(y / cell);
    const fx = (x % cell) / cell;
    const fy = (y % cell) / cell;
    const warpOver = (cx + cy) % 2 === 0;
    const warp = Math.sin(fx * Math.PI);
    const weft = Math.sin(fy * Math.PI);
    return warpOver ? 0.6 * warp + 0.4 * weft * 0.5 : 0.6 * weft + 0.4 * warp * 0.5;
  };
  const img = ctx.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = height((x + 1) % size, y) - height((x - 1 + size) % size, y);
      const dy = height(x, (y + 1) % size) - height(x, (y - 1 + size) % size);
      const nx = -dx * 2;
      const ny = -dy * 2;
      const nz = 1;
      const l = Math.hypot(nx, ny, nz);
      const o = (y * size + x) * 4;
      img.data[o] = ((nx / l) * 0.5 + 0.5) * 255;
      img.data[o + 1] = ((ny / l) * 0.5 + 0.5) * 255;
      img.data[o + 2] = ((nz / l) * 0.5 + 0.5) * 255;
      img.data[o + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new CanvasTexture(c);
  tex.wrapS = tex.wrapT = RepeatWrapping;
  tex.repeat.set(10, 10);
  return tex;
}

/** Speckled concrete, seeded so it is the same every load. */
export function concreteMap(size = 256) {
  const { c, ctx } = canvas(size);
  ctx.fillStyle = '#8c8f93';
  ctx.fillRect(0, 0, size, size);
  let seed = 7;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  for (let n = 0; n < 2600; n++) {
    const v = 110 + Math.floor(rand() * 70);
    ctx.fillStyle = `rgba(${v},${v},${v + 3},${0.25 + rand() * 0.35})`;
    const s = 1 + rand() * 2.5;
    ctx.fillRect(rand() * size, rand() * size, s, s);
  }
  ctx.strokeStyle = 'rgba(60,62,66,0.35)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(0, 0, size, size); // slab joints once the map repeats
  const tex = new CanvasTexture(c);
  tex.colorSpace = SRGBColorSpace;
  tex.wrapS = tex.wrapT = RepeatWrapping;
  tex.repeat.set(4, 4);
  return tex;
}

/** White centre fading to black edge: lets the ground disc dissolve into the band. */
export function radialAlphaMap(size = 128) {
  const { c, ctx } = canvas(size);
  const g = ctx.createRadialGradient(size / 2, size / 2, size * 0.2, size / 2, size / 2, size / 2);
  g.addColorStop(0, '#fff');
  g.addColorStop(0.7, '#bbb');
  g.addColorStop(1, '#000');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return new CanvasTexture(c);
}
