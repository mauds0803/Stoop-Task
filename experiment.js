// 1. STARTING JSPSYCH
const jsPsych = initJsPsych();

// 2. ADDING THE COLORS
const colors = [
  { name: "red",    css: "#e5383b", touch: "r" },
  { name: "green",  css: "#2eb872", touch: "g" },
  { name: "blue",   css: "#3a86ff", touch: "b" },
  { name: "yellow", css: "#f5c518", touch: "y" },
];


// 3. TRIALS
let list = [];
for (const word of colors) {
  for (const ink of colors) {
    const repetitions = (word === ink) ? 6 : 2;
    for (let i = 0; i < repetitions; i++) {
      liste.push({ word: word, ink: ink });
    }
  }
}
list = jsPsych.randomization.shuffle(list);   // random order


// 4. INSTRUCTIONS
const instructions = {
  type: jsPsychHtmlKeyboardResponse,
  stimulus: `
    <h2>Stroop task</h2>
    <p>A colour word will appear on the screen.</p>
    <p><b>Press the key of the INK colour, not the word.</b></p>
    <p>Example: the word RED written in blue ink -> press B.</p>
    <p>R = red, G = green, B = blue, Y = yellow (shown at the bottom).</p>
    <p>Press SPACE to start.</p>`,
  choices: [" "],
};