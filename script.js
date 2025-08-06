let randomBtn = document.querySelector('.randomBtn');
let colorInput = document.querySelector('#colorInput');
let applyBtn = document.querySelector('.applyBtn');
let currentColorValue = document.querySelector('.currentColorValue');
let container = document.querySelector('.container');

const colorArray = [
  "AliceBlue","AntiqueWhite","Aqua","Aquamarine","Azure","Beige","Bisque","Black","BlanchedAlmond","Blue",
  "BlueViolet","Brown","BurlyWood","CadetBlue","Chartreuse","Chocolate","Coral","CornflowerBlue","Cornsilk",
  "Crimson","Cyan","DarkBlue","DarkCyan","DarkGoldenRod","DarkGray","DarkGreen","DarkKhaki","DarkMagenta",
  "DarkOliveGreen","DarkOrange","DarkOrchid","DarkRed","DarkSalmon","DarkSeaGreen","DarkSlateBlue",
  "DarkSlateGray","DarkTurquoise","DarkViolet","DeepPink","DeepSkyBlue","DimGray","DodgerBlue","FireBrick",
  "FloralWhite","ForestGreen","Fuchsia","Gainsboro","GhostWhite","Gold","GoldenRod","Gray","Green","GreenYellow",
  "HoneyDew","HotPink","IndianRed","Indigo","Ivory","Khaki","Lavender","LavenderBlush","LawnGreen","LemonChiffon",
  "LightBlue","LightCoral","LightCyan","LightGoldenRodYellow","LightGray","LightGreen","LightPink","LightSalmon",
  "LightSeaGreen","LightSkyBlue","LightSlateGray","LightSteelBlue","LightYellow","Lime","LimeGreen","Linen",
  "Magenta","Maroon","MediumAquaMarine","MediumBlue","MediumOrchid","MediumPurple","MediumSeaGreen","MediumSlateBlue",
  "MediumSpringGreen","MediumTurquoise","MediumVioletRed","MidnightBlue","MintCream","MistyRose","Moccasin",
  "NavajoWhite","Navy","OldLace","Olive","OliveDrab","Orange","OrangeRed","Orchid","PaleGoldenRod","PaleGreen",
  "PaleTurquoise","PaleVioletRed","PapayaWhip","PeachPuff","Peru","Pink","Plum","PowderBlue","Purple","RebeccaPurple",
  "Red","RosyBrown","RoyalBlue","SaddleBrown","Salmon","SandyBrown","SeaGreen","SeaShell","Sienna","Silver","SkyBlue",
  "SlateBlue","SlateGray","Snow","SpringGreen","SteelBlue","Tan","Teal","Thistle","Tomato","Turquoise","Violet",
  "Wheat","White","WhiteSmoke","Yellow","YellowGreen"
];

const getRGB = (color) => {
  const dummy = document.createElement('div');
  dummy.style.color = color;
  document.body.appendChild(dummy);
  const computedColor = getComputedStyle(dummy).color;
  document.body.removeChild(dummy);
  const match = computedColor.match(/\d+/g);
  return {
    r: parseInt(match[0]),
    g: parseInt(match[1]),
    b: parseInt(match[2])
  };
};

const mixColors = (colors) => {
  let r = 0, g = 0, b = 0;
  colors.forEach(color => {
    const rgb = getRGB(color);
    r += rgb.r;
    g += rgb.g;
    b += rgb.b;
  });
  r = Math.floor(r / colors.length);
  g = Math.floor(g / colors.length);
  b = Math.floor(b / colors.length);
  return `rgb(${r}, ${g}, ${b})`;
};

const generateRandomColor = () => {
  const shouldMix = Math.random() < 0.5;
  if (!shouldMix) {
    const randomIndex = Math.floor(Math.random() * colorArray.length);
    return colorArray[randomIndex];
  } else {
    const mixCount = Math.random() < 0.5 ? 2 : 3;
    const colorsToMix = [];
    for (let i = 0; i < mixCount; i++) {
      const randomIndex = Math.floor(Math.random() * colorArray.length);
      colorsToMix.push(colorArray[randomIndex]);
    }
    return mixColors(colorsToMix);
  }
};

const changeColor = (color) => {
  container.style.backgroundColor = color;
  currentColorValue.innerText = color;
};

const handleRandomBtnClick = () => {
  let color = generateRandomColor();
  changeColor(color);
};

const handleApplyBtnClick = () => {
  const color = colorInput.value;
  changeColor(color);
};

randomBtn.addEventListener('click', handleRandomBtnClick);
applyBtn.addEventListener('click', handleApplyBtnClick);
