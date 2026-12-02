/* qOBM course — reusable multiple-choice quiz with immediate feedback.
 *
 * Usage:
 *   <div class="quiz" id="q1"></div>
 *   <script src="../assets/quiz.js"></script>
 *   <script>Quiz.mount('q1', [
 *     { q: 'Question?', options: ['right answer', 'wrong', 'wrong'], answer: 0, why: 'Explanation' },
 *   ]);</script>
 *
 * Options are shuffled on every load so position never leaks the answer.
 * Write options with equal word counts so length never leaks it either.
 */
(function () {
  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function mount(id, questions) {
    const root = document.getElementById(id);
    if (!root) return;
    let answered = 0, correct = 0;
    const score = document.createElement('p');
    score.className = 'quiz-score';

    function updateScore() {
      score.textContent = answered < questions.length
        ? `${answered} of ${questions.length} answered`
        : `Done: ${correct} / ${questions.length} correct on first try. Missed ones are worth revisiting tomorrow.`;
    }

    questions.forEach((item, qi) => {
      const block = document.createElement('div');
      block.className = 'quiz-q';
      const p = document.createElement('p');
      p.innerHTML = `${qi + 1}. ${item.q}`;
      block.appendChild(p);

      const order = shuffle(item.options.map((_, i) => i));
      const buttons = [];
      let firstTry = true, done = false;
      const why = document.createElement('div');
      why.className = 'quiz-why';
      why.hidden = true;
      why.innerHTML = item.why || '';

      order.forEach(oi => {
        const b = document.createElement('button');
        b.className = 'quiz-opt';
        b.type = 'button';
        b.innerHTML = item.options[oi];
        b.addEventListener('click', () => {
          if (done) return;
          if (oi === item.answer) {
            b.classList.add('right');
            done = true;
            buttons.forEach(x => x.disabled = true);
            why.hidden = false;
            answered++;
            if (firstTry) correct++;
            updateScore();
          } else {
            b.classList.add('wrong');
            b.disabled = true;
            firstTry = false;
          }
        });
        buttons.push(b);
        block.appendChild(b);
      });
      block.appendChild(why);
      root.appendChild(block);
    });
    updateScore();
    root.appendChild(score);
  }

  window.Quiz = { mount };
})();
