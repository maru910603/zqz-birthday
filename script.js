const CONFIG = {
  name: "ZQZ",
  birthdayMonth: 6,
  birthdayDay: 3
};

const wishes = [
  "生日快乐！愿你新的一岁，自带高光，万事胜意。",
  "愿 6.3 成为你一年里最闪亮的 commit。",
  "愿你 push 快乐，merge 好运，resolve 所有烦恼。",
  "新的一岁，保持热爱，继续升级。",
  "愿你被鲜花、蛋糕、朋友和好消息包围。",
  "今天的主角只有一个：你。"
];

const els = {
  days: document.querySelector("#days"),
  hours: document.querySelector("#hours"),
  minutes: document.querySelector("#minutes"),
  seconds: document.querySelector("#seconds"),
  message: document.querySelector("#birthday-message"),
  wishText: document.querySelector("#wish-text"),
  wishButton: document.querySelector("#wish-button")
};

document.querySelector("#main-title").textContent = `🎂 ${CONFIG.name} 的生日宇宙`;

function getBirthdayTarget(now = new Date()) {
  const year = now.getFullYear();
  let target = new Date(year, CONFIG.birthdayMonth - 1, CONFIG.birthdayDay, 0, 0, 0);

  const birthdayEnd = new Date(year, CONFIG.birthdayMonth - 1, CONFIG.birthdayDay, 23, 59, 59);
  if (now > birthdayEnd) {
    target = new Date(year + 1, CONFIG.birthdayMonth - 1, CONFIG.birthdayDay, 0, 0, 0);
  }

  return target;
}

function pad(value) {
  return String(value).padStart(2, "0");
}

function updateCountdown() {
  const now = new Date();
  const target = getBirthdayTarget(now);
  const isBirthday =
    now.getMonth() + 1 === CONFIG.birthdayMonth &&
    now.getDate() === CONFIG.birthdayDay;

  if (isBirthday) {
    els.message.textContent = "今天就是 6.3，生日快乐！愿这一刻被 GitHub 永久保存。";
    els.days.textContent = "00";
    els.hours.textContent = "00";
    els.minutes.textContent = "00";
    els.seconds.textContent = "00";
    burstConfetti(110);
    return;
  }

  const diff = Math.max(target - now, 0);
  const totalSeconds = Math.floor(diff / 1000);

  els.days.textContent = pad(Math.floor(totalSeconds / 86400));
  els.hours.textContent = pad(Math.floor((totalSeconds % 86400) / 3600));
  els.minutes.textContent = pad(Math.floor((totalSeconds % 3600) / 60));
  els.seconds.textContent = pad(totalSeconds % 60);
}

els.wishButton.addEventListener("click", () => {
  const randomWish = wishes[Math.floor(Math.random() * wishes.length)];
  els.wishText.textContent = randomWish;
  burstConfetti(80);
});

setInterval(updateCountdown, 1000);
updateCountdown();

// Lightweight confetti, no external libraries.
const canvas = document.querySelector("#confetti");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth * window.devicePixelRatio;
  canvas.height = window.innerHeight * window.devicePixelRatio;
  ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
}

function burstConfetti(amount = 70) {
  const colors = ["#ff6aa2", "#ffd166", "#7c5cff", "#4cc9f0", "#80ed99"];

  for (let i = 0; i < amount; i += 1) {
    particles.push({
      x: window.innerWidth / 2,
      y: window.innerHeight * 0.22,
      size: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      speedX: (Math.random() - 0.5) * 10,
      speedY: Math.random() * -8 - 3,
      gravity: 0.18,
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 12,
      life: 120
    });
  }
}

function tickConfetti() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  particles = particles.filter((p) => p.life > 0);
  particles.forEach((p) => {
    p.x += p.speedX;
    p.y += p.speedY;
    p.speedY += p.gravity;
    p.rotation += p.rotationSpeed;
    p.life -= 1;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate((p.rotation * Math.PI) / 180);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.66);
    ctx.restore();
  });

  requestAnimationFrame(tickConfetti);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
tickConfetti();
burstConfetti(90);
