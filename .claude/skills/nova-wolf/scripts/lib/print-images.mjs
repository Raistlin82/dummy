// The images of a document at the size of the print (PO 4/12/2026, through the Main: Word, PDF and PowerPoint under 5 MB,
// to be sent by mail to a customer). A diagram is exported at scale 3 for the screen and the folder of the diagrams keeps
// it so; inside a document it is a copy at about 220 dpi at the width it takes on the page, with at most 256 colours. The
// copy is made with Python and Pillow, else ImageMagick; without either the original goes in and the caller is told.
import { spawnSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync, statSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { basename, join } from 'node:path'

export const PRINT_DPI = 220

/** The width and the height in pixels of a PNG, from its header. */
export function pngPixels(file) {
  const head = readFileSync(file).subarray(0, 24)
  return { width: head.readUInt32BE(16), height: head.readUInt32BE(20) }
}

const PYTHON = `
import sys
from PIL import Image
src, dst, width = sys.argv[1], sys.argv[2], int(sys.argv[3])
im = Image.open(src)
im = im.convert('RGBA') if im.mode in ('P', 'LA', 'RGBA') else im.convert('RGB')
height = max(1, round(im.height * width / im.width))
im = im.resize((width, height), Image.LANCZOS)
if im.mode == 'RGBA':
    back = Image.new('RGB', im.size, (255, 255, 255)); back.paste(im, mask=im.split()[3]); im = back
im = im.quantize(colors=256, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)
im.save(dst, optimize=True)
`

/**
 * The images of one document: fit(file, inches) gives the path of the image to embed for a place `inches` wide, a copy
 * at PRINT_DPI when the original is larger, else the original; done() removes the copies. `made` counts the copies,
 * `kept` the images left as they were because no tool could make the copy.
 */
export function printImages({ dpi = PRINT_DPI, env = process.env } = {}) {
  const dir = mkdtempSync(join(tmpdir(), 'nova-print-'))
  const cache = new Map()
  const out = { made: 0, kept: 0 }
  const tool = [
    (src, dst, width) => spawnSync('python3', ['-I', '-c', PYTHON, src, dst, String(width)], { env, encoding: 'utf8', timeout: 120000 }),
    (src, dst, width) => spawnSync('convert', [src, '-resize', `${width}x`, '-strip', '-colors', '256', `PNG8:${dst}`], { env, encoding: 'utf8', timeout: 120000 })
  ]
  out.fit = (file, inches) => {
    const wanted = Math.round(inches * dpi)
    const key = `${file}@${wanted}`
    if (cache.has(key)) return cache.get(key)
    let result = file
    try {
      if (pngPixels(file).width > wanted * 1.1) {
        const dst = join(dir, `${cache.size}-${basename(file)}`)
        const done = tool.some(make => { const r = make(file, dst, wanted); try { return r.status === 0 && statSync(dst).size > 0 } catch { return false } })
        if (done && statSync(dst).size < statSync(file).size) { result = dst; out.made++ } else if (!done) out.kept++
      }
    } catch { out.kept++ }
    cache.set(key, result)
    return result
  }
  out.done = () => rmSync(dir, { recursive: true, force: true })
  return out
}
