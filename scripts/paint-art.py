"""Paints the landing page artwork: original brush-stroke landscapes and faceless portraits.

    python3 scripts/paint-art.py                # everything; needs numpy and Pillow
    python3 scripts/paint-art.py portrait-1     # only the pieces named

Writes src/assets/{dawn,dawn-tall,night,portrait-1,portrait-2}.webp. Output is deterministic.
"""

import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw

ONLY = set(sys.argv[1:])
OUT = Path(__file__).resolve().parent.parent / "src" / "assets"
SCALE = 1.25  # paint large, then downsample for clean edges


def rgb(hex_code):
    return np.array([int(hex_code[i : i + 2], 16) for i in (1, 3, 5)], dtype=np.float32)


def noise(rng, width, height, cells_x, cells_y, octaves=4):
    """Fractal value noise in 0..1."""
    total = np.zeros((height, width), dtype=np.float32)
    amplitude, norm = 1.0, 0.0
    for octave in range(octaves):
        grid = rng.random((cells_y * 2**octave + 3, cells_x * 2**octave + 3)).astype(np.float32)
        layer = Image.fromarray(grid).resize((width, height), Image.BICUBIC)
        total += amplitude * np.asarray(layer, dtype=np.float32)
        norm += amplitude
        amplitude *= 0.55
    return total / norm


def smooth(edge0, edge1, x):
    t = np.clip((x - edge0) / (edge1 - edge0), 0, 1)
    return t * t * (3 - 2 * t)


def mix(a, b, t):
    return a + (np.asarray(b, dtype=np.float32) - a) * t[..., None]


def ramp(v, stops):
    positions = [p for p, _ in stops]
    colours = np.stack([rgb(c) for _, c in stops])
    return np.stack([np.interp(v, positions, colours[:, i]) for i in range(3)], axis=-1).astype(np.float32)


def scene(rng, width, height, palette, sun_at, horizon, calm):
    """The flat composition that the brush strokes sample from, plus the stroke directions."""
    yy, xx = np.mgrid[0:height, 0:width].astype(np.float32)
    u, v = xx / width, yy / height
    aspect = width / height

    image = ramp(v / horizon, palette["sky"])

    # A soft sun, or moon, low in the sky.
    distance = np.hypot((u - sun_at[0]) * aspect, v - sun_at[1])
    image = mix(image, rgb(palette["glow"]), np.exp(-((distance / 0.34) ** 2)) * 0.85)
    image = mix(image, rgb(palette["sun"]), smooth(0.085, 0.06, distance))

    # Cloud banks. `calm` keeps the area behind the headline quiet.
    warp = noise(rng, width, height, 5, 4) - 0.5
    cloud_field = noise(rng, width, height, 4, 9, 5) + warp * 0.35
    cover = smooth(0.54, 0.70, cloud_field) * smooth(horizon + 0.02, horizon - 0.2, v)
    cover *= 1 - calm(u, v)
    lit = np.clip((cloud_field - np.roll(cloud_field, int(height * 0.035), axis=0)) * 5 + 0.5, 0, 1)
    cloud_colour = mix(np.ones_like(image) * rgb(palette["cloud_shade"]), rgb(palette["cloud_light"]), lit)
    image = image + (cloud_colour - image) * (cover * 0.92)[..., None]

    angle = (noise(rng, width, height, 4, 3) - 0.5) * 1.5 + (noise(rng, width, height, 12, 9) - 0.5) * 0.7
    detail = smooth(0.1, 0.6, cover) * 0.6 + smooth(0.14, 0.09, distance)

    # Hills, far to near.
    for i, (base, swell, top, bottom) in enumerate(palette["hills"]):
        line = noise(rng, width, 1, 3 + i, 1, 3)[0]
        ridge = horizon + base + (line - 0.5) * swell
        inside = smooth(-0.0015, 0.0015, v - ridge[None, :])
        depth = np.clip((v - ridge[None, :]) / 0.16, 0, 1)
        texture = noise(rng, width, height, 14, 18) - 0.5
        colour = mix(np.ones_like(image) * rgb(top), rgb(bottom), depth)
        colour = colour + (texture * 46)[..., None]
        image = image + (colour - image) * inside[..., None]
        slope = np.arctan(np.gradient(ridge) * height)
        angle = np.where(inside > 0.5, slope[None, :] * 0.85 + texture * 0.9, angle)
        detail = np.maximum(detail, smooth(0.05, 0.0, np.abs(v - ridge[None, :])) * 0.9)
        detail = np.where(inside > 0.5, np.maximum(detail, 0.35 + i * 0.2), detail)

    # Meadow grass in the very foreground.
    meadow_line = noise(rng, width, 1, 5, 1, 3)[0]
    meadow = smooth(-0.01, 0.02, v - (palette["meadow_at"] + (meadow_line - 0.5) * 0.07)[None, :])
    grass = noise(rng, width, height, 40, 12) - 0.5
    colour = mix(np.ones_like(image) * rgb(palette["meadow"][0]), rgb(palette["meadow"][1]), smooth(0.86, 1.0, v))
    image = image + (colour + (grass * 70)[..., None] - image) * meadow[..., None]
    angle = np.where(meadow > 0.5, -np.pi / 2 + grass * 1.6, angle)

    return np.clip(image, 0, 255), angle.astype(np.float32), np.clip(detail, 0, 1), meadow


# (spacing, width, length, minimum detail, opacity)
LANDSCAPE = [(30, 34, 120, 0.0, 215), (17, 17, 66, 0.0, 190), (11, 8, 34, 0.3, 200)]
PORTRAIT = [(24, 28, 90, 0.0, 215), (13, 14, 48, 0.0, 200), (8, 8, 28, 0.3, 215)]


def paint(rng, base, angle, detail, passes=LANDSCAPE):
    height, width, _ = base.shape
    canvas = Image.fromarray(base.astype(np.uint8))
    relief = Image.new("L", (width, height), 128)
    draw = ImageDraw.Draw(canvas, "RGBA")
    raised = ImageDraw.Draw(relief)

    for spacing, brush, length, needs, alpha in passes:
        xs, ys = np.meshgrid(np.arange(0, width, spacing), np.arange(0, height, spacing))
        points = np.stack([xs.ravel(), ys.ravel()], axis=1) + rng.uniform(-spacing, spacing, (xs.size, 2))
        rng.shuffle(points)
        for x, y in points:
            ix, iy = int(np.clip(x, 0, width - 1)), int(np.clip(y, 0, height - 1))
            if detail[iy, ix] < needs:
                continue
            colour = base[iy, ix] + rng.normal(0, 7) + rng.normal(0, 3.2, 3)
            steps = 4
            step = length * rng.uniform(0.6, 1.25) / steps
            path = [(x, y)]
            px, py = x, y
            for _ in range(steps):
                theta = angle[int(np.clip(py, 0, height - 1)), int(np.clip(px, 0, width - 1))]
                px, py = px + np.cos(theta) * step, py + np.sin(theta) * step
                path.append((px, py))

            nx, ny = path[-1][0] - path[0][0], path[-1][1] - path[0][1]
            norm = max(np.hypot(nx, ny), 1e-6)
            nx, ny = -ny / norm, nx / norm

            # One stroke is a handful of bristles of slightly different paint.
            bristles = 5 if brush > 12 else 3
            gauge = max(2, int(brush / bristles * 1.55))
            for b in range(bristles):
                offset = (b - (bristles - 1) / 2) * brush / bristles
                tint = np.clip(colour + rng.normal(0, 6.5), 0, 255).astype(int)
                trim = int(rng.integers(0, 2))
                line = [(qx + nx * offset, qy + ny * offset) for qx, qy in path[trim:]]
                draw.line(line, fill=(*tint, alpha), width=gauge, joint="curve")
                # Round the ends so strokes read as brush, not tile.
                r = gauge / 2
                for ex, ey in (line[0], line[-1]):
                    draw.ellipse([ex - r, ey - r, ex + r, ey + r], fill=(*tint, alpha // 2))
                raised.line(line, fill=int(rng.integers(92, 168)), width=gauge)

    return canvas, relief


def dabs(rng, canvas, meadow, colours, count, size, blades=("#2c4550", "#45685f", "#1e2f42", "#6b7f7a")):
    """Wildflowers, or fireflies, in loose drifts, with tall grass in front of them."""
    height, width = meadow.shape
    draw = ImageDraw.Draw(canvas, "RGBA")
    drifts = noise(rng, width, height, 9, 22, 2)

    def blade(x, y, reach, tint):
        lean = rng.normal(0, 0.28)
        mid = (x + lean * reach * 0.35, y - reach * 0.55)
        draw.line([(x, y), mid, (x + lean * reach, y - reach)], fill=tint, width=max(2, int(size * 0.55)))

    def bloom(x, y, radius):
        colour = rgb(colours[int(rng.integers(len(colours)))])
        for _ in range(5):
            dx, dy = rng.normal(0, radius * 0.55, 2)
            tint = np.clip(colour + rng.normal(0, 14), 0, 255).astype(int)
            draw.ellipse(
                [x + dx - radius * 0.8, y + dy - radius * 0.55, x + dx + radius * 0.8, y + dy + radius * 0.55],
                fill=(*tint, 220),
            )

    flowers, tries = [], 0
    while len(flowers) < count and tries < count * 60:
        tries += 1
        x, y = rng.uniform(0, width), rng.uniform(height * 0.8, height)
        if meadow[int(y), int(x)] < 0.9 or rng.random() > smooth(0.46, 0.68, drifts[int(y), int(x)]):
            continue
        flowers.append((x, y))

    # Far to near, so closer blooms overlap the ones behind.
    for x, y in sorted(flowers, key=lambda f: f[1]):
        near = np.clip((y / height - 0.84) / 0.16, 0, 1)
        radius = size * (0.25 + near * 1.5) * rng.uniform(0.6, 1.25)
        stem = radius * rng.uniform(1.5, 3.5)
        blade(x, y + stem, stem, (*rgb(blades[1]).astype(int), 200))
        bloom(x, y, radius)

    covered = meadow.max(axis=0)
    for _ in range(2600):
        x = rng.uniform(0, width)
        shade = rgb(blades[int(rng.integers(len(blades)))]).astype(int)
        if covered[int(x)] > 0.9:
            blade(x, height + 6, rng.uniform(0.015, 0.075) * height, (*shade, 215))


def finish(rng, canvas, relief, size, path, quality):
    colour = np.asarray(canvas, dtype=np.float32)
    height_map = np.asarray(relief, dtype=np.float32)
    # Light the paint from the upper left so strokes catch like impasto.
    light = height_map - np.roll(height_map, (2, 2), axis=(0, 1))
    tooth = noise(rng, colour.shape[1], colour.shape[0], colour.shape[1] // 6, colour.shape[0] // 6, 2) - 0.5
    colour = np.clip(colour + (light * 0.13 + tooth * 9)[..., None], 0, 255)
    Image.fromarray(colour.astype(np.uint8)).resize(size, Image.LANCZOS).save(path, "WEBP", quality=quality, method=6)
    print(f"{path.name}: {path.stat().st_size // 1024} KB")


DAWN = {
    "sky": [(0.0, "#a7ace8"), (0.3, "#c9c6f1"), (0.55, "#e6d8ee"), (0.8, "#f8d9c6"), (1.0, "#f7b98e")],
    "glow": "#ffdcae",
    "sun": "#fff3d6",
    "cloud_light": "#fffaf0",
    "cloud_shade": "#d8b9da",
    "hills": [
        (0.02, 0.12, "#a9a3d8", "#c2b4d9"),
        (0.075, 0.15, "#7275bd", "#8d88c2"),
        (0.14, 0.17, "#46508f", "#5d6c94"),
    ],
    "meadow_at": 0.86,
    "meadow": ("#48655f", "#243548"),
}

NIGHT = {
    "sky": [(0.0, "#0c0d24"), (0.45, "#181a40"), (0.8, "#2b2c63"), (1.0, "#4a4585")],
    "glow": "#5c58a8",
    "sun": "#f4ead2",
    "cloud_light": "#565a9c",
    "cloud_shade": "#24264f",
    "hills": [
        (0.02, 0.12, "#32346a", "#2b2c5c"),
        (0.075, 0.15, "#222552", "#1c1f45"),
        (0.14, 0.17, "#151838", "#12142f"),
    ],
    "meadow_at": 0.9,
    "meadow": ("#101a2e", "#090d1c"),
}


def render(name, size, palette, seed, sun_at, horizon, calm, flowers, quality=80):
    if ONLY and name not in ONLY:
        return
    rng = np.random.default_rng(seed)
    width, height = int(size[0] * SCALE), int(size[1] * SCALE)
    base, angle, detail, meadow = scene(rng, width, height, palette, sun_at, horizon, calm)
    canvas, relief = paint(rng, base, angle, detail)
    dabs(rng, canvas, meadow, *flowers)
    finish(rng, canvas, relief, size, OUT / f"{name}.webp", quality)


def portrait(name, seed, sky, skin, hair, cloth, long_hair):
    """A head and shoulders with no face: a person, kept anonymous."""
    if ONLY and name not in ONLY:
        return
    rng = np.random.default_rng(seed)
    side = 1200
    yy, xx = np.mgrid[0:side, 0:side].astype(np.float32) / side
    wobble = (noise(rng, side, side, 7, 7) - 0.5) * 0.035

    def oval(cx, cy, rx, ry, soft=0.02):
        reach = np.hypot((xx - cx) / rx, (yy - cy) / ry) + wobble
        return smooth(1 + soft, 1 - soft, reach), np.arctan2((yy - cy) / ry**2, (xx - cx) / rx**2) + np.pi / 2

    image = ramp(yy + (xx - 0.5) * 0.15, sky)
    angle = (noise(rng, side, side, 3, 3) - 0.5) * 1.8
    detail = np.zeros((side, side), dtype=np.float32)

    def lay(shape, tones, flow, lit_from=0.5):
        """Shade from the shadow side (left) to the lit side (right)."""
        nonlocal image, angle, detail
        light = smooth(lit_from - 0.16, lit_from + 0.16, xx + (yy - 0.45) * -0.25 + wobble * 2)
        colour = mix(np.ones_like(image) * rgb(tones[0]), rgb(tones[1]), light)
        image = image + (colour - image) * shape[..., None]
        angle = np.where(shape > 0.5, flow, angle)
        detail = np.maximum(detail, shape)

    if long_hair:
        back, flow = oval(0.5, 0.50, 0.235, 0.30)
        lay(back, hair, flow, 0.62)
    body, flow = oval(0.5, 1.09, 0.44, 0.42)
    lay(body, cloth, flow, 0.55)
    neck = smooth(0.082, 0.07, np.abs(xx - 0.5) + wobble) * smooth(0.5, 0.54, yy) * smooth(0.735, 0.705, yy + np.abs(xx - 0.5) * 0.35)
    lay(neck, (skin[0], skin[0]), np.full_like(xx, np.pi / 2))
    face, flow = oval(0.5, 0.455, 0.152, 0.2)
    lay(face, skin, flow, 0.5)
    crown, flow = oval(0.5, 0.405, 0.18 if long_hair else 0.168, 0.2)
    # The hairline sweeps across the brow, so the crown sits on the head rather than over it.
    if long_hair:
        parting = 0.365 + 0.10 * np.abs(xx - 0.56) / 0.18
    else:
        # Short sides come down past the temples.
        parting = 0.325 + 0.05 * (xx - 0.38) / 0.24 + 0.17 * smooth(0.125, 0.15, np.abs(xx - 0.5))
    lay(crown * smooth(parting + 0.012, parting - 0.012, yy + wobble), hair, flow, 0.6)

    canvas, relief = paint(rng, np.clip(image, 0, 255), angle.astype(np.float32), detail, PORTRAIT)
    finish(rng, canvas, relief, (560, 560), OUT / f"{name}.webp", 82)


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    flowers = (["#f6a86b", "#fdebcb", "#b3b7f7", "#ee8d72"], 520, 7)

    # Wide: quiet sky at upper left for the headline, sun behind the letter.
    render(
        "dawn", (2400, 1500), DAWN, 7, (0.76, 0.56), 0.72,
        lambda u, v: smooth(0.62, 0.3, u) * smooth(0.02, 0.2, v) * smooth(0.8, 0.62, v),
        flowers,
    )
    # Tall: the same place, composed for phones.
    render(
        "dawn-tall", (1100, 2000), DAWN, 11, (0.7, 0.66), 0.76,
        lambda u, v: smooth(0.05, 0.12, v) * smooth(0.5, 0.34, v),
        flowers,
    )
    render(
        "night", (2400, 1500), NIGHT, 23, (0.47, 0.23), 0.7,
        lambda u, v: smooth(0.4, 0.7, u) * 0.8,
        (["#f4d58a", "#c9ccff", "#f4ead2"], 110, 4, ("#111c30", "#1c2b42", "#0a1020", "#25344a")),
        quality=76,
    )
    portrait(
        "portrait-1", 5,
        sky=[(0.0, "#b4b8ee"), (0.5, "#e6d8ee"), (1.0, "#f7c39c")],
        skin=("#c08fa6", "#fbd0ac"), hair=("#23234f", "#4d4f9c"), cloth=("#4347a0", "#7d82dd"),
        long_hair=True,
    )
    portrait(
        "portrait-2", 9,
        sky=[(0.0, "#f9d3b4"), (0.5, "#ecd3e2"), (1.0, "#b9b6ea")],
        skin=("#8f6a92", "#eab596"), hair=("#1b1b3a", "#3b3a6b"), cloth=("#2f4a52", "#6d8f86"),
        long_hair=False,
    )
