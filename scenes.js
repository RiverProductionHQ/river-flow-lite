// Both scenes use a 720-unit short edge and a continuous phase [0,1).
function render(canvas, scene, title, caption, ink, phase) {
  const c = canvas.getContext("2d"),
    w = canvas.width,
    h = canvas.height;
  const { sin, cos, PI } = Math,
    tau = PI * 2,
    t = phase * tau;
  const paper = "#fff4d8",
    navy = "#16132b";
  function ellipse(x, y, rx, ry, fill) {
    c.beginPath();
    c.ellipse(x, y, rx, ry, 0, 0, tau);
    c.fillStyle = fill;
    c.fill();
  }
  function line(x, y, X, Y, r, color) {
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(X, Y);
    c.strokeStyle = color;
    c.lineWidth = r;
    c.lineCap = "round";
    c.stroke();
  }
  function type(text, x, y, size, width, fill, weight = 900) {
    c.fillStyle = fill;
    c.font = weight + " " + size + "px Arial, sans-serif";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(text, x, y, width);
  }
  function gradient(g, ...colors) {
    colors.forEach((v, i) => g.addColorStop(i / (colors.length - 1), v));
    return g;
  }
  function star(x, y, r, fill) {
    c.fillStyle = fill;
    c.beginPath();
    for (let i = 0; i < 8; i++) {
      const d = i % 2 ? r * 0.24 : r;
      c.lineTo(x + d * cos((i * PI) / 4), y + d * sin((i * PI) / 4));
    }
    c.closePath();
    c.fill();
  }
  function orange(x, y, r, angle, skew) {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.scale(1, skew);
    ellipse(0, 7, r, r, "#b43d09");
    ellipse(0, 0, r, r, "#ffab0c");
    ellipse(0, 0, r * 0.94, r * 0.94, paper);
    for (let k = 0; k < 10; k++) {
      c.rotate(tau / 10);
      c.beginPath();
      c.moveTo(r * 0.09, r * 0.036);
      c.arc(0, 0, r * 0.87, 0.028, 0.59);
      c.closePath();
      c.fillStyle = ["#ff7104", "#ff8b0d", "#f94a05"][k % 3];
      c.fill();
      for (let j = 0; j < 20; j++) {
        const a = 0.06 + 0.49 * (0.5 + 0.5 * sin(j * 77 + k)),
          d = r * (0.26 + 0.54 * (0.5 + 0.5 * cos(j * 94 + k)));
        line(
          d * cos(a),
          d * sin(a),
          (d + 0.045 * r) * cos(a),
          (d + 0.045 * r) * sin(a),
          r * 0.022,
          "#ffe88588",
        );
      }
    }
    c.restore();
  }
  function can() {
    c.save();
    c.translate(0, 8 + 14 * sin(t));
    c.rotate(-0.16 + 0.1 * sin(t));
    const metal = gradient(
      c.createLinearGradient(-110, 0, 110, 0),
      "#625248",
      "#fff",
      "#846b53",
      "#efe7d5",
      "#fff",
      "#47382e",
    );
    const shape = new Path2D(
      "M-97 -221 Q-98 -201 -117 -178 L-117 182 Q-114 204 -94 218 Q0 234 94 218 Q114 204 117 182 L117 -178 Q98 -201 97 -221 Z",
    );
    c.shadowColor = "#5a170745";
    c.shadowBlur = 34;
    c.shadowOffsetY = 23;
    c.fillStyle = ink;
    c.fill(shape);
    c.shadowColor = "transparent";
    c.save();
    c.clip(shape);
    for (let i = 0; i < 6; i++) {
      c.beginPath();
      c.arc(-74, 143, 50 + i * 15, 0, tau);
      c.strokeStyle = paper;
      c.lineWidth = 7;
      c.stroke();
    }
    ellipse(58, 116, 52, 52, "#ffbe16");
    ellipse(58, 116, 32, 32, ink);
    type("S P A R K L I N G", 0, -148, 13, 170, paper);
    type(title, 0, -53, 86, 209, paper);
    type(caption, 0, 4, 18, 198, paper);
    type("330 ml", 48, 180, 15, 66, paper);
    c.fillStyle = gradient(
      c.createLinearGradient(-117, 0, 117, 0),
      "#32100677",
      "#fff4",
      "#fff0",
      "#fff0",
      "#34060310",
      "#34060270",
      "#fff3",
    );
    c.fillRect(-120, -225, 240, 454);
    const glint = -50 + 32 * cos(t);
    c.fillStyle = gradient(
      c.createLinearGradient(glint - 23, 0, glint + 23, 0),
      "#fff0",
      "#fff3",
      "#fff0",
    );
    c.fillRect(-120, -225, 240, 454);
    for (let i = 0; i < 68; i++) {
      const x = 108 * sin(47 * i),
        y = 178 * cos(31 * i),
        r = 1.1 + 2.7 * (1 + sin(i * 65)) * 0.5;
      if (Math.abs(y + 35) < 66) continue;
      ellipse(x, y, r, r * 1.2, "#3e150531");
      ellipse(x - 0.4 * r, y - 0.5 * r, r * 0.55, r * 0.4, "#fff9");
    }
    c.restore();
    for (const y of [-219, 219]) {
      ellipse(0, y, 99, 11, metal);
      ellipse(0, y - 3, 93, 7, "#fbf2df99");
    }
    c.restore();
  }
  function soda() {
    c.fillStyle = gradient(
      c.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2),
      "#ffda78",
      "#ffaf27",
      ink,
    );
    c.fillRect(-w / 2, -h / 2, w, h);
    c.save();
    c.rotate(-0.14);
    for (let i = -1; i <= 1; i++)
      type(
        title,
        35 * sin(t + i),
        i * 227,
        257,
        Math.min(w * 1.15, 1050),
        "#fff4cf62",
      );
    c.restore();
    orange(210 + 15 * sin(t), -172 + 18 * cos(t), 114, 0.6 + 0.3 * sin(t), 0.8);
    ellipse(6, 270, 120 - 11 * sin(t), 13, "#77210030");
    for (let i = 0; i < 26; i++) {
      const x = sin(62 * i) * w * 0.48,
        y = h * (0.5 - ((i * 0.383 + phase) % 1)),
        r = 3 + 6 * (1 + cos(45 * i));
      ellipse(x, y, r, r, "#ffffff25");
      ellipse(x - r * 0.35, y - r * 0.4, r * 0.32, r * 0.22, "#fff9");
    }
    can();
    orange(
      -185 + 16 * cos(t),
      138 + 24 * sin(t),
      119,
      -0.4 + 0.22 * cos(t),
      0.9,
    );
    star(-202, -183, 25 + 8 * sin(2 * t), paper);
    star(185, 126, 37 - 9 * sin(2 * t), paper);
    if (h > w) {
      type(caption, 0, -h * 0.38, 36, w * 0.8, navy);
      type(title, 0, h * 0.36, 116, w * 0.85, paper);
    } else type(caption, 0, 313, 28, w * 0.78, navy);
  }
  function orbit() {
    c.fillStyle = gradient(
      c.createLinearGradient(0, -h / 2, 0, h / 2),
      "#100f29",
      "#282052",
      ink,
    );
    c.fillRect(-w / 2, -h / 2, w, h);
    for (let i = 0; i < 95; i++)
      star(
        sin(i * 47) * w * 0.48,
        cos(i * 33) * h * 0.48,
        2 + 3 * (1 + sin(t + i)),
        paper,
      );
    const y = h * 0.42;
    c.save();
    c.translate(-w * 0.36, y - 63);
    c.rotate(-0.35);
    ellipse(0, 0, 76, 76, ink);
    ellipse(0, -9, 73, 56, "#fff2");
    c.beginPath();
    c.ellipse(0, 0, 127, 23, 0, -0.35, PI + 0.35);
    c.strokeStyle = "#fdb863";
    c.lineWidth = 10;
    c.stroke();
    c.restore();
    c.save();
    c.translate(18 * cos(t), 14 + 24 * sin(t));
    c.rotate(0.1 * sin(t));
    const suit = gradient(
      c.createLinearGradient(-95, 0, 87, 0),
      "#9c91c5",
      "#f9f8ff",
      "#fff",
      "#c2b9e8",
    );
    for (const s of [-1, 1]) {
      line(
        s * 38,
        113,
        s * (68 + 14 * sin(t)),
        177 + 15 * s * sin(t),
        58,
        "#b3a5dc",
      );
      line(
        s * 38,
        106,
        s * (68 + 14 * sin(t)),
        164 + 15 * s * sin(t),
        49,
        "#fff",
      );
      c.save();
      c.translate(s * 60, 60);
      c.rotate(s === 1 ? 0.43 + 0.33 * sin(3 * t) : -0.33 + 0.18 * sin(t));
      const d = s === 1 ? -82 : 65;
      line(0, 0, s * 100, d, 46, "#eee9ff");
      ellipse(s * 100, d, 30, 31, ink);
      ellipse(s * 83, d - 18, 12, 15, ink);
      c.restore();
    }
    ellipse(0, 76, 86, 82, suit);
    line(-26, 103, 26, 103, 32, navy);
    ellipse(18, 103, 7, 7, ink);
    ellipse(-8, 103, 6, 6, paper);
    ellipse(0, -56, 151, 145, suit);
    ellipse(0, -55, 137, 129, navy);
    const fur = "#ffad50";
    for (const s of [-1, 1]) {
      c.save();
      c.scale(s, 1);
      c.beginPath();
      c.moveTo(20, -110);
      c.quadraticCurveTo(94, -180, 91, -133);
      c.lineTo(99, -61);
      c.closePath();
      c.fillStyle = fur;
      c.fill();
      line(76, -120, 70, -92, 14, "#ee7751");
      c.restore();
    }
    ellipse(0, -47, 107, 94, fur);
    ellipse(0, -10, 82, 57, "#fff0cf");
    for (const s of [-1, 1]) {
      const x = s * 46 + 6 * sin(t),
        blink = Math.max(0.07, 1 - Math.pow(Math.cos(t + 0.75), 100));
      ellipse(x, -52, 11, 18 * blink, navy);
      if (blink > 0.5) ellipse(x - 3, -58, 3.8, 4, "#fff");
      ellipse(s * 76, -22, 14, 7, "#ff8273");
      c.beginPath();
      c.arc(s * 12, -21, 12, 0, PI);
      c.strokeStyle = navy;
      c.lineWidth = 5;
      c.stroke();
    }
    ellipse(0, -25, 8, 6, navy);
    c.beginPath();
    c.arc(0, -55, 116, 3.65, 4.35);
    c.lineWidth = 14;
    c.strokeStyle = "#fff9";
    c.stroke();
    star(118, -121, 21 + 7 * sin(2 * t), paper);
    c.restore();
    type(title, 0, -h * 0.39, Math.min(96, h * 0.11), w * 0.84, paper);
    type(caption, 0, h * 0.395, 32, w * 0.64, paper);
  }
  c.save();
  c.translate(w / 2, h / 2);
  if (scene === "orbit") orbit();
  else soda();
  c.restore();
}
