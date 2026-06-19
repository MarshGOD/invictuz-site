const title = document.querySelector('.glitch');
const original = title ? title.getAttribute('data-text') || title.textContent.trim() : 'INVICTUZ';
const chars = '01INVICTUZ#//';

function scramble() {
  if (!title) return;
  let frame = 0;
  const total = 10;
  const timer = setInterval(() => {
    const text = original
      .split('')
      .map((letter, index) => {
        if (letter === ' ') return ' ';
        if (frame > index + 4) return letter;
        return chars[Math.floor(Math.random() * chars.length)];
      })
      .join('');

    title.textContent = text;
    title.setAttribute('data-text', text);
    frame++;

    if (frame > total) {
      title.textContent = original;
      title.setAttribute('data-text', original);
      clearInterval(timer);
    }
  }, 55);
}

setInterval(scramble, 3200);
