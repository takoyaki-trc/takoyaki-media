// A small isometric preview of the actual recipe. No external texture or WebGL context.
export function plateArt(canvas, dish) {
  const c = canvas.getContext('2d'),
    name = dish.name;
  const dark = name.endsWith('どろ'),
    salt = name.endsWith('しお');
  const sauce = salt
    ? ['#fac25b', '#e09a39', '#ca7732']
    : dark
      ? ['#a13923', '#871d18', '#6f1b15']
      : ['#9c4921', '#782d13', '#65271b'];
  function cube(x, z, y, w, d, h, [top, left, right]) {
    const px = 360 + x * 12 - z * 7,
      py = 185 + x * 4 + z * 7 - y * 12;
    const a = [px, py],
      b = [px + 12 * w, py + 4 * w],
      e = [px - 7 * d, py + 7 * d],
      f = [b[0] - 7 * d, b[1] + 7 * d];
    const bottom = ([x, y]) => [x, y + h * 12];
    const face = (clr, pts) => {
      c.beginPath();
      pts.forEach((p) => c.lineTo(...p));
      c.closePath();
      c.fillStyle = c.strokeStyle = clr;
      c.lineWidth = 1.1;
      c.fill();
      c.stroke();
    };
    face(left, [e, f, bottom(f), bottom(e)]);
    face(right, [b, f, bottom(f), bottom(b)]);
    face(top, [a, b, f, e]);
  }
  const wood = ['#ffdd91', '#dea463', '#ba7643'];
  const shadow = ['#bc6e26', '#ad4f23', '#9e4218'];
  const gold = ['#ffb737', '#f18d24', '#de6519'];
  const mayo = ['#fff6d3', '#ffe09c', '#f5ba65'];
  c.fillStyle = '#d9f1ed';
  c.fillRect(0, 0, 720, 326);
  c.translate(28, 16);
  c.scale(0.92, 0.92);
  for (let i = 0; i < 12; i++)
    cube(-17 + i * 2.8, -8.6, 0, 2.8, 17.2, 1.3, i % 2 ? wood : ['#ffcf77', '#e7a961', '#bd7435']);
  cube(-16.9, -9, 1.8, 34, 0.8, 2.2, wood);
  cube(-17, -9, 1.8, 0.9, 18, 2, wood);
  const topping = [];
  for (const [label, colors] of [
    ['ねぎ', ['#86d345', '#42a133', '#198345']],
    ['チーズ', ['#fff69b', '#ffce47', '#ed9e20']],
    ['コーン', ['#ffe23e', '#ffb424', '#e89c18']],
    ['イカ', ['#fff6f6', '#fabbb9', '#df7c8a']],
    ['たまご', ['#fff9ef', '#f6ac23', '#e88314']],
  ])
    if (name.includes(label)) topping.push(colors);
  for (const z of [-4.15, 4])
    for (const x of [-10, 0, 10]) {
      const block = (size, y, h, pal) => cube(x - size * 0.5, z - size * 0.5, y, size, size, h, pal);
      block(7.7, 0.38, 0.31, shadow);
      block(6, 1.6, 1.5, gold);
      block(7.6, 4, 2.5, gold);
      block(6.6, 5.55, 1.65, gold);
      block(6.75, 5.68, 0.72, sauce);
      block(5.14, 6.65, 1, sauce);
      for (let j = -2; j <= 2; j += 2)
        for (let i = -2; i <= 2; i++)
          cube(x + j + 0.32 * i - 0.24, z + i - 0.59, 6.96, 0.58, 1.29, 0.37, mayo);
      for (let j = 0; j < 8; j++) {
        const a = j * 2.39 + 0.09 * x,
          r = Math.sqrt(j) * 0.83;
        const colors = topping[j % topping.length] || ['#ffd079', '#ed9845', '#c98235'];
        cube(
          x + Math.cos(a) * r - 0.36,
          z + Math.sin(a) * r - 0.42,
          7 + (j % 3) * 0.16,
          0.81,
          0.61,
          0.41,
          colors,
        );
      }
    }
  cube(-17, 8.4, 1.72, 34, 0.81, 2.1, wood);
  cube(16.4, -8.6, 1.72, 0.8, 17.8, 2.1, wood);
}
