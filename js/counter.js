const MIN_COUNT = 0;

const countValueEl = document.getElementById("count-value");
const countHintEl = document.getElementById("count-hint");
const incrementBtn = document.getElementById("increment-btn");
const decrementBtn = document.getElementById("decrement-btn");
const resetBtn = document.getElementById("reset-btn");

if (
  !countValueEl ||
  !countHintEl ||
  !incrementBtn ||
  !decrementBtn ||
  !resetBtn
) {
  throw new Error("Counter initialization failed: missing required DOM elements.");
}

let count = MIN_COUNT;

function render() {
  const isAtMin = count === MIN_COUNT;

  countValueEl.textContent = String(count);
  countValueEl.dataset.atZero = String(isAtMin);
  countHintEl.dataset.visible = String(isAtMin);

  decrementBtn.disabled = isAtMin;
  resetBtn.disabled = isAtMin;
}

function increment() {
  count += 1;
  render();
}

function decrement() {

  if (count <= MIN_COUNT) {
    return;
  }

  count -= 1;
  render();
}

function reset() {
  if (count === MIN_COUNT) {
    return;
  }

  count = MIN_COUNT;
  render();
}

incrementBtn.addEventListener("click", increment);
decrementBtn.addEventListener("click", decrement);
resetBtn.addEventListener("click", reset);


render();
