// Smooth scroll to cards section
const scrollBtn = document.getElementById("scrollToCards");
const cardsSection = document.getElementById("cards");

if (scrollBtn && cardsSection) {
  scrollBtn.addEventListener("click", () => {
    cardsSection.scrollIntoView({ behavior: "smooth" });
  });
}

// Typing animation for special wishes name
const typingNameEl = document.querySelector(".typing-name");

if (typingNameEl) {
  const fullName = typingNameEl.dataset.name || "";
  let index = 0;

  const typeNext = () => {
    if (index <= fullName.length) {
      typingNameEl.textContent = fullName.slice(0, index);
      index += 1;
      setTimeout(typeNext, 130);
    }
  };

  typeNext();
}

// Typing animation for "Happy Birthday!" in hero section
const heroTypingEl = document.querySelector(".hero-typing");

if (heroTypingEl) {
  const heroText = heroTypingEl.dataset.text || "";
  let heroIndex = 0;
  let deleting = false;

  const typeHeroNext = () => {
    const current = heroText.slice(0, heroIndex);
    heroTypingEl.textContent = current;

    if (!deleting) {
      if (heroIndex < heroText.length) {
        heroIndex += 1;
        setTimeout(typeHeroNext, 140);
      } else {
        // Pause at full text, then start deleting
        deleting = true;
        setTimeout(typeHeroNext, 900);
      }
    } else {
      if (heroIndex > 0) {
        heroIndex -= 1;
        setTimeout(typeHeroNext, 90);
      } else {
        // Pause when empty, then start typing again
        deleting = false;
        setTimeout(typeHeroNext, 600);
      }
    }
  };

  typeHeroNext();
}
