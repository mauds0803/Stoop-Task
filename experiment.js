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
      list.push({ word: word, ink: ink });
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

// 5. LA TIMELINE = la suite des écrans, dans l'ordre
const timeline = [instructions];

// A try for each element
list.forEach(function (trial, index) {
  timeline.push({
    type: jsPsychHtmlKeyboardResponse,
    stimulus: `<div class="word" style="color:${trial.ink.css}">${trial.word.name.toUpperCase()}</div>`,
    choices: ["r", "g", "b", "y"],   // only thoses touches matter
    data: {                          // informations for this trial
      task: "stroop",
      trial_number: index + 1,
      word: trial.word.name,
      ink_colour: trial.ink.name,
      condition: (trial.word === trial.ink) ? "congruent" : "incongruent",
      bonne_touche: trial.ink.touch,
    },
    on_finish: function (data) {
      data.key_pressed = data.response;                 // touch
      data.correct = (data.response === data.good_touch);
    },
  });
});