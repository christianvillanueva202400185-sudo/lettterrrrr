const message = `Hi Sarah,
Happy late Valentine’s! I know you said 'ayaw na pag-hassle,' but honestly, it’s never a hassle to appreciate someone like you. Ga give ko anang flowers not just because it’s a late celebration, but as a sincere gesture of appreciation for your character.
To be honest, it’s rare to find someone nowadays with a 'classic soul'. Since we started talking, I couldn't help but notice—as an observant guy, as you called me—that you really stand out. In a world that often settles for the surface level, I truly admire your consistency and the way you value trust and privacy.
You mentioned before nga ang uban kay they  find you intimidating because of your standards, which you only consider as the 'bare minimum'. But for me, that 'bare minimum' is exactly what makes you a rare find. Not everyone has the depth to understand your mindset, but that’s what makes you unique.
I really value our conversations—from our shared taste in classics to the more meaningful parts of life. I hope these flowers make your day as bright as our chats make mine. No pressure at all, just a simple acknowledgment of the person you are.
Enjoy the flowers, and thank you for simply being you.`;

function showLetter() {
  // Play music and set volume
  const music = document.getElementById("letterMusic");
  music.volume = 1.0;
  music.play();

  // Hide the intro
  document.getElementById("introText").style.opacity = 0;
  document.querySelector(".btn").style.display = "none";

  setTimeout(() => {
    const letterBox = document.getElementById("letterBox");
    const typedText = document.getElementById("typedText");
    const signature = document.getElementById("signature");
    
    letterBox.style.display = "block";
    let i = 0;

    function typeWriter() {
      if (i < message.length) {
        if (message.charAt(i) === "\n") {
          typedText.innerHTML += "<br>";
        } else {
          typedText.innerHTML += message.charAt(i);
        }
        i++;
        
        // This keeps the page scrolling down as it types
        window.scrollTo(0, document.body.scrollHeight);
        
        setTimeout(typeWriter, 40);
      } else {
        // Typing is done, show the signature
        if (signature) {
          signature.style.opacity = "1";
        }
        window.scrollTo(0, document.body.scrollHeight);
      }
    }

    typeWriter();
  }, 600);
}