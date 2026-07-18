import './style.css';

document.querySelector('#app').innerHTML = `
  <main class="page">
    <div class="grain"></div>
    <div class="ambient ambient-one"></div>
    <div class="ambient ambient-two"></div>
    <div class="wave wave-left"></div>
    <div class="wave wave-right"></div>

    <header class="nav">
      <a class="wordmark-small" href="/" aria-label="GreyClaw home">GREYCLAW</a>

      <a class="mail" href="mailto:info@greyclaw.net">
        info@greyclaw.net
      </a>
    </header>

    <section class="hero">
      <p class="eyebrow">LAUNCHING SOON</p>
      <span class="eyebrow-line"></span>

      <div class="logo-animation" aria-label="Animated GreyClaw logo">
        <div class="logo-stage">
          <div class="brand-word">
            <span>G</span>
            <span>R</span>
            <span>E</span>
            <span>Y</span>

            <span class="c-letter">
              C
              <span class="scratch scratch-one"></span>
              <span class="scratch scratch-two"></span>
              <span class="scratch scratch-three"></span>
              <span class="final-slash final-slash-one"></span>
              <span class="final-slash final-slash-two"></span>
            </span>

            <span>L</span>
            <span>A</span>
            <span>W</span>
          </div>

          <div class="scratch-dust" aria-hidden="true">
            <i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>
          </div>
        </div>

        <button class="replay-button" type="button" aria-label="Replay logo animation">
          Replay animation
        </button>
      </div>

      <div class="message">
        <h1>Something exceptional is coming.</h1>
        <p>We’re crafting a new experience.<br />Stay tuned.</p>
      </div>

      <div class="contact-block">
        <a class="contact-button" href="mailto:info@greyclaw.net?subject=GreyClaw%20Launch%20Enquiry">
          Contact GreyClaw
          <span>↗</span>
        </a>
        <span class="domain">greyclaw.net</span>
      </div>
    </section>

    <footer class="footer">
      <span>© <span id="year"></span> GreyClaw</span>
      <span>Launching soon</span>
    </footer>
  </main>
`;

document.querySelector('#year').textContent = new Date().getFullYear();

const animation = document.querySelector('.logo-animation');
const replayButton = document.querySelector('.replay-button');

function replayAnimation() {
  animation.classList.remove('animate');
  void animation.offsetWidth;
  animation.classList.add('animate');
}

replayButton.addEventListener('click', replayAnimation);

window.addEventListener('load', () => {
  window.setTimeout(() => animation.classList.add('animate'), 450);
});
