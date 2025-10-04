// Screens setup
const screens = [
  { 
    text: "🎉 Happy Birthday Hardik! Click a gift to start!", 
    gifts: [{emoji:'🎁', target:1}],
    bg:"#ffa2d5ff"
  },
  {
    text:"🎈 Mini Surprise 1! Click the right balloon!",
    gifts: [
      {emoji:'🎈', target:2}, 
      {emoji:'🎂', target:0}
    ],
    bg:"#88b6ffff"
  },
  {
    text:"🍬 Mini Surprise 2! Click the candy to continue!",
    gifts: [
      {emoji:'🍬', target:3}, 
      {emoji:'🍭', target:1}
    ],
    bg:"#fbc2eb"
  },
  {
    text:"🎁 Almost there! Click the gift to unlock your birthday card!",
    gifts: [{emoji:'🎁', target:4}],
    bg:"#f6d365"
  },
  {
    text:"🎂🎉🎈",
    gifts: [],
    bg:"#ffecd2", // solid yellow
    confetti:true,
    fun:"<p style='font-size:6vw; color:dodgerblue; font-family:Segoe Script, cursive;'>🎉 Congratulations Hardik! Here's your birthday gift!</p>"+
        "<p style='font-size:6vw; color:dodgerblue; font-family:Segoe Script, cursive;'>🌟 Happy Birthday Hardik! 🌟</p>"+
        "<p style='font-size:12vw;'>🎂🎉🎈</p>"
  }
];

let currentScreen = 0;

// Show screens
function showScreen(index){
    currentScreen = index;
    const screen = screens[index];
    const container = document.getElementById('screenContent');
    
    // Background — no fading
    document.body.style.background = screen.bg;
    
    // Content
    container.innerHTML = `<p>${screen.text}</p>${screen.fun || ""}`;
    
    // Emoji buttons
    if(screen.gifts){
        screen.gifts.forEach(g=>{
            const btn = document.createElement('button');
            btn.className = 'emoji-btn';
            btn.innerText = g.emoji;
            btn.style.fontSize = '12vw'; // bigger for mobile
            btn.style.margin = '5px';

            btn.onmouseenter = () => {
                const x = Math.random()*10-5;
                const y = Math.random()*10-5;
                btn.style.transform = `translate(${x}px,${y}px) rotate(${Math.random()*10-5}deg)`;
            };
            btn.onmouseleave = () => btn.style.transform = 'translate(0,0) rotate(0deg)';
            
            btn.onclick = () => showScreen(g.target);
            container.appendChild(btn);
        });
    }

    // Emoji rain
    if(screen.confetti) startEmojiRain();
    else stopEmojiRain();
}

// Emoji rain
let emojiCanvas, ctx, emojis=[], emojiInterval;

function startEmojiRain(){
    emojiCanvas = document.getElementById('confettiCanvas');
    ctx = emojiCanvas.getContext('2d');
    emojiCanvas.width = window.innerWidth;
    emojiCanvas.height = window.innerHeight;

    emojis = [];
    const symbols = ["🎂","🎉","🎈"];
    for(let i=0;i<20;i++){ // fewer emojis for mobile
        emojis.push({
            x: Math.random()*emojiCanvas.width,
            y: Math.random()*emojiCanvas.height,
            symbol: symbols[Math.floor(Math.random()*symbols.length)],
            speed: Math.random()*1+0.5,
            size: Math.random()*15+15
        });
    }

    if(emojiInterval) clearInterval(emojiInterval);
    emojiInterval = setInterval(drawEmojiRain,40);
}

function stopEmojiRain(){
    if(emojiInterval) clearInterval(emojiInterval);
    if(ctx) ctx.clearRect(0,0,emojiCanvas.width,emojiCanvas.height);
}

function drawEmojiRain(){
    ctx.clearRect(0,0,emojiCanvas.width,emojiCanvas.height);
    emojis.forEach(e=>{
        ctx.font = e.size+"px Arial";
        ctx.fillText(e.symbol,e.x,e.y);
        e.y += e.speed;
        if(e.y > emojiCanvas.height) e.y = -50;
    });
}

// Music unmute & autoplay on first click
document.addEventListener("click", () => {
  const song = document.getElementById("bgSong");
  song.muted = false;
  song.play().catch(e => console.log("Autoplay blocked:", e));
}, { once: true });

// Start
showScreen(0);

// Handle window resize
window.addEventListener("resize", () => {
    if(emojiCanvas){
        emojiCanvas.width = window.innerWidth;
        emojiCanvas.height = window.innerHeight;
    }
});
