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

// 6. Downloading the CVS
function download() {
  const trial = jsPsych.data.get().filter({ task: "stroop" }).values();

  let csv = "trial_number,word,ink_colour,condition,key_pressed,correct,response_time_ms\n";
  for (const e of trial) {
    csv += [e.trial_number, e.word, e.ink_colour, e.condition,
            e.key_pressed, e.correct ? 1 : 0, Math.round(e.rt)].join(",") + "\n";
  }

  const lien = document.createElement("a");
  lien.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  lien.download = "stroop_results.csv";
  lien.click();
}

// 7. Final screen
timeline.push({
  type: jsPsychHtmlKeyboardResponse,
  stimulus: `<h2>Finished</h2><button id="button">Download results (CSV)</button>`,
  choices: "NO_KEYS",
  on_load: function () {
    document.getElementById("button").addEventListener("click", download);
  },
});

// 8. Launch
jsPsych.run(timeline);