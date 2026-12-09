const readingQuizAnswers = new WeakMap();

function readingParagraph(markup) {
  const parts = markup.split(/(\[\[[^\]]+\]\])/g);
  return parts.map(part => {
    if (!part.startsWith("[[")) return escapeHtml(part);
    const [id, surface] = part.slice(2, -2).split("|");
    const word = byId(id);
    const label = surface || word?.display || id;
    return word
      ? `<button type="button" class="reading-word" data-word="${escapeHtml(id)}" aria-label="${escapeHtml(label + " · " + word.sense.definitionZh)}">${escapeHtml(label)}</button>`
      : escapeHtml(label);
  }).join("");
}

function readingPlainText(markup) {
  return markup.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g,
    (_match, id, surface) => surface || byId(id)?.display || id);
}

function renderReadingLesson(lesson, index) {
  const chapter = lesson.chapters[index];
  const paragraphs = [chapter.text, chapter.second];
  const spoken = paragraphs.map(readingPlainText).join(" ");
  const next = index + 1;
  return `<article class="reading-panel">
    <header>
      <p class="eyebrow">Reading ${next} / ${lesson.chapters.length} · 情境阅读</p>
      <h2 tabindex="-1">${escapeHtml(lesson.title)}</h2>
      <p lang="zh-CN">${escapeHtml(lesson.titleZh)} · 点击带下划线的词查看释义</p>
    </header>
    <section class="reading-chapter">
      <div class="reading-chapter-head">
        <h3>${escapeHtml(chapter.title)}</h3>
        <div class="chapter-audio" role="group" aria-label="章节朗读">
          ${audioButton(spoken, "Play " + chapter.title, "chapter")}
          <button class="audio-button chapter-restart" type="button" data-speech-restart aria-label="从头播放 ${escapeHtml(chapter.title)}"><span aria-hidden="true">↻</span> 从头播放</button>
        </div>
      </div>
      ${paragraphs.map(text => `<p>${readingParagraph(text)}</p>`).join("")}
      <details class="reading-translation" lang="zh-CN">
        <summary>${escapeHtml(chapter.titleZh)} · 中文译文</summary>
        ${chapter.zh.map(text => `<p>${escapeHtml(text)}</p>`).join("")}
      </details>
    </section>
    <div class="quiz-actions">
      ${index > 0 ? `<button class="reading-action reading-secondary" type="button" data-deck="read-${index}">Reading ${index} · 上一段</button>` : ""}
      ${next < lesson.chapters.length
        ? `<button class="reading-action" type="button" data-deck="read-${next + 1}">Reading ${next + 1} · 下一段</button>`
        : '<button class="reading-action" type="button" data-deck="unit-test">Unit Test · 单元测试</button>'}
    </div>
  </article>`;
}

function quizSource(question) {
  if (question.word) {
    const scene = byId(question.word)?.scenes[0];
    const index = scenes.findIndex(item => item.id === scene);
    if (index >= 0) return { id: "scene-" + scene, title: "Scene " + (index + 1) };
  }
  const index = idioms.findIndex(item => item.phrase === question.idiom);
  if (index < 0) return null;
  const group = index < Math.ceil(idioms.length / 2) ? 1 : 2;
  return { id: "idioms-" + group, title: "Idiom " + group };
}

function renderReadingQuiz(lesson) {
  const savedAnswers = readingQuizAnswers.get(lesson);
  const questions = lesson.questions.map((question, index) => `<fieldset class="quiz-question">
    <legend><span class="quiz-kind">${index + 1}. ${question.word ? "Vocabulary" : "Idiom"}</span> ${escapeHtml(question.prompt)}</legend>
    <details class="reading-translation quiz-prompt" lang="zh-CN">
      <summary>中文题意</summary>
      <p>${escapeHtml(question.zh)}</p>
    </details>
    <div class="quiz-options">
      ${question.options.map((option, i) => `<label><input type="radio" name="q${index}" value="${i}" required${savedAnswers?.get("q" + index) === String(i) ? " checked" : ""}> <span>${escapeHtml(option)}</span></label>`).join("")}
    </div>
    <div class="quiz-feedback" hidden></div>
  </fieldset>`).join("");
  return `<section class="reading-panel">
    <header>
      <h2 tabindex="-1">${escapeHtml(activePack.topic.title)} Unit Test · 单元测试</h2>
      <p lang="zh-CN">巩固 Scene 1–5 的单词和 Idiom 1–2 的习语。每题选一个答案，提交后查看得分和双语解析。</p>
    </header>
    <form class="reading-quiz" data-reading-quiz>
      ${questions}
      <div class="quiz-actions">
        <button class="reading-action" type="submit">Check answers · 检查答案</button>
        <button class="reading-action reading-secondary" type="reset">Try again · 重做</button>
      </div>
      <p class="quiz-score" role="status" tabindex="-1"></p>
    </form>
  </section>`;
}

document.addEventListener("submit", event => {
  const form = event.target;
  if (!form.matches("[data-reading-quiz]")) return;
  event.preventDefault();
  const lesson = window.CEFR_READING_LESSONS[activePack.topic.id];
  const answers = new FormData(form);
  let correct = 0;
  for (const [index, fieldset] of [...form.querySelectorAll(".quiz-question")].entries()) {
    const question = lesson.questions[index];
    const selected = Number(answers.get("q" + index) ?? -1);
    const hit = selected === question.answer;
    if (hit) correct++;
    fieldset.querySelectorAll("label").forEach((label, i) => {
      label.classList.toggle("quiz-correct", i === question.answer);
      label.classList.toggle("quiz-incorrect", !hit && i === selected);
    });
    const feedback = fieldset.querySelector(".quiz-feedback");
    const source = quizSource(question);
    feedback.innerHTML = `<strong>${hit ? "Correct · 答对了" : "Correct answer · 正确答案"}: ${escapeHtml(question.options[question.answer])}</strong>
      <span>${escapeHtml(question.explanation)}</span>
      <span lang="zh-CN">${escapeHtml(question.explanationZh)}</span>
      ${source ? `<button class="reading-review" type="button" data-deck="${escapeHtml(source.id)}">Review ${escapeHtml(source.title)} · 返回复习</button>` : ""}`;
    feedback.hidden = false;
  }
  const score = form.querySelector(".quiz-score");
  score.textContent = `Score · 得分 ${correct} / ${lesson.questions.length}`;
  score.focus();
});

document.addEventListener("change", event => {
  const form = event.target.closest("[data-reading-quiz]");
  if (!form) return;
  readingQuizAnswers.set(window.CEFR_READING_LESSONS[activePack.topic.id], new FormData(form));
  if (form.querySelector(".quiz-score").textContent) clearReadingFeedback(form);
});

document.addEventListener("reset", event => {
  if (!event.target.matches("[data-reading-quiz]")) return;
  event.preventDefault();
  readingQuizAnswers.delete(window.CEFR_READING_LESSONS[activePack.topic.id]);
  for (const input of event.target.querySelectorAll('input[type="radio"]')) input.checked = false;
  clearReadingFeedback(event.target);
});

function clearReadingFeedback(form) {
  for (const element of form.querySelectorAll(".quiz-correct, .quiz-incorrect")) {
    element.classList.remove("quiz-correct", "quiz-incorrect");
  }
  for (const feedback of form.querySelectorAll(".quiz-feedback")) {
    feedback.hidden = true;
    feedback.replaceChildren();
  }
  form.querySelector(".quiz-score").textContent = "";
}
