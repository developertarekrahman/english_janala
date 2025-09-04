const loadLesson = () => {
  fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res) => res.json())
    .then((json) => displayLesson(json.data));
};

const loadLevelWord = (id) => {
  const url = `https://openapi.programming-hero.com/api/level/${id}`;
  console.log(url);
  fetch(url)
    .then((res) => res.json())
    .then((data) => displayLevelWord(data.data));
};
const displayLevelWord = (words) => {
  const wordContainer = document.getElementById("word-container");
  wordContainer.innerHTML = "";

  if (words.length == 0) {
    wordContainer.innerHTML = `
    <div class="col-span-3 text-center py-5 space-y-3 ">
        <img class="mx-auto" src="./assets/alert-error.png" alt="">
        <p class="text-[16px] text-gray-500 bangla-font font-normal">
          এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।
        </p>
        <h2 class="text-4xl bangla-font font-bold">নেক্সট Lesson এ যান</h2>
      </div>
    `;
    return;
  }

  words.forEach((word) => {
    const card = document.createElement("div");
    card.innerHTML = `
     <div class="bg-white py-10 px-4 text-center rounded-md">
        <h2 class="text-2xl font-bold mb-4">${
          word.word ? word.word : "ওয়ার্ড পাওয়া যায় নি"
        }</h2>
        <p class="mb-6 font-medium">Meaning /Pronounciation</p>
        <div class="mb-14 text-2xl bangla-font font-semibold">"${
          word.meaning ? word.meaning : "Meaning পাওয়া যায় নি"
        } / ${
      word.pronunciation ? word.pronunciation : "Pronunciation পাওয়া যায় নি "
    } "</div>
        <div class="flex justify-between items-center">
        <button class="btn bg-sky-100 hover:bg-sky-200"><i class="fa-solid fa-circle-info"></i></button>
        <button class="btn  bg-sky-100  hover:bg-sky-200"><i class="fa-solid fa-volume-high"></i></i></button>
      </div>
      </div>
      
    `;
    wordContainer.appendChild(card);
  });
};

const displayLesson = (lessons) => {
  const levelContainer = document.getElementById("level-container");
  levelContainer.innerHTML = "";

  for (let lesson of lessons) {
    const btndiv = document.createElement("div");
    btndiv.innerHTML = `
                  <button onclick="loadLevelWord(${lesson.level_no})" class="btn btn-outline btn-primary">
                  <i class="fa-solid fa-book-open"></i> Lesson - ${lesson.level_no}
                  </button>
    `;
    levelContainer.appendChild(btndiv);
  }
};
loadLesson();
