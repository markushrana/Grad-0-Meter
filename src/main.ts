import './style.css'
import confetti from 'canvas-confetti'

const video = document.getElementById('video-feed') as HTMLVideoElement;
const captureBtn = document.getElementById('capture-btn') as HTMLButtonElement;
const retryBtn = document.getElementById('retry-btn') as HTMLButtonElement;
const cameraSection = document.getElementById('camera-section') as HTMLDivElement;
const resultSection = document.getElementById('result-section') as HTMLDivElement;
const scoreValue = document.getElementById('score-value') as HTMLSpanElement;
const statusText = document.getElementById('status-text') as HTMLHeadingElement;
const commentText = document.getElementById('comment-text') as HTMLParagraphElement;
const analyzingOverlay = document.getElementById('analyzing') as HTMLDivElement;
const flash = document.getElementById('flash') as HTMLDivElement;

const GRAD_TIERS = [
  { min: 98, status: "最高傑作！ 🎓 (Saikou Kessaku!)", comment: "伝説的な卒業バイブスです。あなたの未来は誰よりも輝いています！" },
  { min: 95, status: "首席のオーラ！ ✨ (Shuseki no Aura!)", comment: "非の打ち所がない完璧な姿。新しい門出にふさわしい輝きです。" },
  { min: 90, status: "満開のサクラ！ 🌟 (Mankai no Sakura!)", comment: "学問の成果が美しく花開きました。素晴らしい成績です！" },
  { min: 85, status: "優等生バイブス！ 💎 (Yuutousei Vibes!)", comment: "洗練された卒業スタイル。自信を持って次のステージへ！" },
  { min: 80, status: "努力の結晶！ 🔥 (Doryoku no Kesshou!)", comment: "これまでの努力が形になりました。今日という日を誇りに思ってください。" },
  { min: 70, status: "希望の光！ 📚 (Kibou no Hikari!)", comment: "未来への希望に満ちた笑顔。世界を驚かせる準備は万端です！" },
  { min: 0, status: "宴会部長！ 🎉 (Enkai Buchou!)", comment: "勉強はおしまい！さあ、最高の卒業パーティーを始めましょう！" }
];

async function setupCamera() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: 'user' },
      audio: false
    });
    video.srcObject = stream;
  } catch (err) {
    console.error("Error accessing camera:", err);
    alert("Camera access is required for the Grad-O-Meter! Please enable it and refresh.");
  }
}

function capturePhoto() {
  // Flash effect
  flash.classList.add('flash-active');
  setTimeout(() => flash.classList.remove('flash-active'), 500);

  // Show analyzing
  analyzingOverlay.innerHTML = '<div class="spinner"></div><p>卒業のバイブスをスキャン中...</p>';
  analyzingOverlay.style.display = 'flex';

  // Fake "Analysis" delay
  setTimeout(() => {
    generateResult();
  }, 2000);
}

function generateResult() {
  // Simple "vibe" logic - random score between 70 and 100 to keep it positive
  const score = Math.floor(Math.random() * (100 - 70 + 1)) + 70;

  const tier = GRAD_TIERS.find(t => score >= t.min) || GRAD_TIERS[GRAD_TIERS.length - 1];

  scoreValue.textContent = score.toString();
  statusText.textContent = tier.status;
  commentText.textContent = tier.comment;

  // Switch views
  cameraSection.style.display = 'none';
  resultSection.style.display = 'flex';
  analyzingOverlay.style.display = 'none';

  // Confetti celebrations!
  fireConfetti();
}

function fireConfetti() {
  const duration = 3 * 1000;
  const animationEnd = Date.now() + duration;
  const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

  function randomInRange(min: number, max: number) {
    return Math.random() * (max - min) + min;
  }

  const interval: any = setInterval(function () {
    const timeLeft = animationEnd - Date.now();

    if (timeLeft <= 0) {
      return clearInterval(interval);
    }

    const particleCount = 50 * (timeLeft / duration);
    // colors: sakura pink, white, soft red
    confetti(Object.assign({}, defaults, {
      particleCount,
      origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
      colors: ['#ffb7c5', '#ffffff', '#e44d61']
    }));
    confetti(Object.assign({}, defaults, {
      particleCount,
      origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
      colors: ['#ffb7c5', '#ffffff', '#e44d61']
    }));
  }, 250);
}

function reset() {
  cameraSection.style.display = 'block';
  resultSection.style.display = 'none';
  analyzingOverlay.style.display = 'none';
}

captureBtn.addEventListener('click', capturePhoto);
retryBtn.addEventListener('click', reset);

// Start
setupCamera();
