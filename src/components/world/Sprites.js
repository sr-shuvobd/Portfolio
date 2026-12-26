const colors = {
  x: "#21162d", n: "#362136", h: "#5c3340", b: "#935043", o: "#d67b4c",
  s: "#eb935d", p: "#ffc080", f: "#ffda98", r: "#f64539", m: "#b52039",
  a: "#ff8960", g: "#ffc140", y: "#ffed89", w: "#fffae1", v: "#343669",
  d: "#2358ac", l: "#3188ea", c: "#75dcff", t: "#1fbad1", u: "#30f4f9",
  e: "#59ee94", j: "#219678",
};

// A path per color keeps the sprite crisp at any scale.
function pixels(rows) {
  const paths = {};
  for (const [y, row] of rows.entries()) {
    for (const [x, color] of [...row].entries()) {
      if (color !== ".") paths[color] = (paths[color] || "") + `M${x} ${y}h1v1h-1z`;
    }
  }
  return Object.entries(paths).map(([key, d]) => <path key={key} fill={colors[key]} d={d} />);
}

const head = pixels([
  "...........xx....xx.....",
  "........xxxhhxxxxhx.....",
  "......xxhhhhhhhhhx......",
  "....xxhboobbbbhhhhxx....",
  "..xxhhbbbbbboobhhhhhx...",
  "...xhhhbhhhhbbhhbhhnx...",
  "...xnhhhnhhhhhnhhhnhnx..",
  "..xnhhnnhhhnhhnnhnhhnx..",
  ".xxnnhnxhhnphnnnhnnhnx..",
  "...xnnxshnsspnhnhssxnx..",
  "...xnnxsnpppppnnpppxnx..",
  "...xnnxpppffpfpnffpxnx..",
  "...xssnppffffffffffsx...",
  "...xppnppfffffffffppx...",
  "....xsspppffffffpppsx...",
  ".....xnpssppppppsspx....",
  "......xxpppppsppppx.....",
  "........xxsppppssx......",
  "..........xxxxxxx.......",
]);
const scarf = pixels([
  "xx.....xxx...",
  ".xxxxxxrrrxx.",
  "..xarmmaaarrx",
  "..xrrrrrmmmmm",
  ".xmmmxxx....x",
  ".xxxx........",
]);
const coat = pixels([
  "...xxx........xxx...",
  "..xobxxrrrrrrrmxox..",
  "..xbhxmrrrrrrmmxhx..",
  "..xhhllxmmmmmxdhhx..",
  ".xhhcllbxdggxlblldx.",
  ".xbblllbldwwllbllldx",
  ".xhdldlbldwwllddlldx",
  ".xxddxllldwwlllxddvx",
  ".xpppxdddgyydddxpppx",
  ".xpssxvvvgggvvvxsspx",
  "..xxxnhhhhxhhhhvxxx.",
  ".....xvvvx.xvvvx....",
  "......xxx...xxx.....",
]);
const boot = pixels([".xvvvx.", ".xhhbx.", ".xbobx.", "xbobbhx", "xxxxxxx"]);

export function Adventurer({ portrait = false }) {
  return (
    <svg viewBox={portrait ? "5 0 24 23" : "0 0 34 34"} aria-hidden="true" shapeRendering="crispEdges">
      <g className="boot-left"><g transform="translate(10 29)">{boot}</g></g>
      <g className="boot-right"><g transform="translate(18 29)">{boot}</g></g>
      <g className="cape"><g transform="translate(0 17)">{scarf}</g></g>
      <g transform="translate(7 17)">{coat}</g>
      <g className="face">
        <g transform="translate(5 0)">
          {head}
          <g className="eyes">
            <path fill={colors.x} d="M9 11h2v4H9zM17 11h2v4h-2z"/>
            <path fill="white" d="M9 11h1v1H9zM17 11h1v1h-1z"/>
          </g>
        </g>
      </g>
    </svg>
  );
}

const icons = {
  heart: [
    "..xxx...xxx..",
    ".xrrrx.xrrrx.",
    "xraarrxrrrrrx",
    "xrawrrrrrrrrx",
    "xrrrrrrrrrrmx",
    "xrrrrrrrrrmmx",
    ".xrrrrrrrmmx.",
    "..xrrrrmmmx..",
    "...xrrmmmx...",
    "....xmmmx....",
    ".....xmx.....",
    "......x......",
  ],
  star: [
    "......g......",
    ".....gyg.....",
    ".....gwg.....",
    "....gywyg....",
    "ggggyyyyygggg",
    "gywwyyyyyyggo",
    ".gyyyyyygggo.",
    "..gyyyggggo..",
    "...gyggggo...",
    "..gyggggggo..",
    "..ggggoogggo.",
    "..ggo...ogo..",
    ".go.......o..",
  ],
  frontend: [
    ".....gggg.....",
    "....gyyyyg....",
    "...gywwyyyg...",
    "...gyyyyyyg...",
    "...gyyyyyyg...",
    "....gyyyyg....",
    ".....goog.....",
    "..............",
    "...ggyyyygg...",
    "..gyyyyyyyyg..",
    ".gywyyyyyyyyg.",
    ".gyyyyyyyyyyg.",
    ".gggggggggggg.",
    ".oooooooooooo.",
  ],
  backend: [
    "......cc......",
    ".....cwwc.....",
    "....cwuutc....",
    "...cwuutttc...",
    "..cwuuttttdc..",
    ".cwuuttttdddc.",
    ".ccuuutttdddc.",
    "..cuuutttddc..",
    "...cuuttddc...",
    "....cutddc....",
    ".....ctdc.....",
    "......cc......",
    "..............",
    "..............",
  ],
  languages: [
    "..............",
    ".ggggg........",
    "gyyyyyg.......",
    "gyyyyyggggggg.",
    "gyyyyyyyyyyyyg",
    "gggggggggggggg",
    "gwwyyyyyyyyyyg",
    "gyyyyyyyyyyyyg",
    "gyyyyyyyyyyyyg",
    "gyyyyyyyyyyyyg",
    "gggggggggggggg",
    ".oooooooooooo.",
    "..............",
    "..............",
  ],
  tools: [
    "..............",
    "..............",
    ".ffffffffffff.",
    "frwwwwwwwwwwrf",
    "frrwwwwwwwwrrf",
    "fwrraawwaarrwf",
    "fwwrrrrrrrrwwf",
    "fwwwarrrrawwwf",
    "fwwwwwaawwwwwf",
    "fwwwwwwwwwwwwf",
    "ffffffffffffff",
    ".pppppppppppp.",
    "..............",
    "..............",
  ],
};
const glyphs = Object.fromEntries(Object.entries(icons).map(([key, rows]) => [
  key, <svg key={key} aria-hidden="true" viewBox={`0 0 ${rows[0].length} ${rows.length}`} shapeRendering="crispEdges">{pixels(rows)}</svg>
]));

export function Icon({ name }) {
  return glyphs[name];
}

export function Sparkle() {
  return (
    <svg viewBox="0 0 11 13" aria-hidden="true" shapeRendering="crispEdges">
      <path fill="#ffe163" d="M5 0h1v3h1v2h2v1h2v1H9v1H7v2H6v3H5v-3H4V8H2V7H0V6h2V5h2V3h1z"/>
      <path fill="#fffde1" d="M5 4h1v2h2v1H6v2H5V7H3V6h2z"/>
    </svg>
  );
}
