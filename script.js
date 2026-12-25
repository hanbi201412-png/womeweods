 const BEST_KEY = 'clicker_best_score';
    const TOTAL_KEY = 'clicker_total_clicks';

    const timeLeftSpan = document.getElementById('timeLeftSpan');
    const clicksSpan = document.getElementById('clicksSpan');
    const clickBtn = document.getElementById('clickBtn');
    const resetBtn = document.getElementById('resetBtn');
    const resultText = document.getElementById('resultText');
    const bestScoreSpan = document.getElementById('bestScoreSpan');
    const totalClicksSpan = document.getElementById('totalClicksSpan');
    const modeButtons = document.querySelectorAll('.mode-btn');

    let selectedTime = 10;
    let timeLeft = selectedTime;
    let clicks = 0;
    let playing = false;
    let timer = null;

    let bestScore = Number(localStorage.getItem(BEST_KEY)) || 0;
    let totalClicks = Number(localStorage.getItem(TOTAL_KEY)) || 0;

    function updateRecordsUI() {
      bestScoreSpan.textContent = bestScore;
      totalClicksSpan.textContent = totalClicks;
    }

    function startGame() {
      playing = true;
      timer = setInterval(tick, 1000);
    }

    function tick() {
      timeLeft -= 1;
      timeLeftSpan.textContent = timeLeft;

      if (timeLeft <= 0) {
        endGame();
      }
    }

    function endGame() {
      clearInterval(timer);
      timer = null;
      playing = false;
      clickBtn.disabled = true;
      resultText.textContent = 'Время вышло! Твой результат: ' + clicks;

      if (clicks > bestScore) {
        bestScore = clicks;
        localStorage.setItem(BEST_KEY, String(bestScore));
      }

      localStorage.setItem(TOTAL_KEY, String(totalClicks));
      updateRecordsUI();
    }

    function resetGame() {
      clearInterval(timer);
      timer = null;
      playing = false;
      clicks = 0;
      timeLeft = selectedTime;

      clicksSpan.textContent = clicks;
      timeLeftSpan.textContent = timeLeft;
      resultText.textContent = '';
      clickBtn.disabled = false;
    }

    clickBtn.addEventListener('click', function () {
      if (clickBtn.disabled) {
        return;
      }

      if (!playing) {
        startGame();
      }

      clicks += 1;
      totalClicks += 1;
      clicksSpan.textContent = clicks;
      totalClicksSpan.textContent = totalClicks;
    });

    resetBtn.addEventListener('click', resetGame);

    modeButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (playing) {
          return;
        }

        modeButtons.forEach(function (item) {
          item.classList.remove('active');
        });
        btn.classList.add('active');

        selectedTime = Number(btn.dataset.time);
        resetGame();
      });
    });

    updateRecordsUI();
    resetGame();
