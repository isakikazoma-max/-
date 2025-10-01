// عند الضغط على الصندوق الأبيض تبدأ الأنيميشن
document.addEventListener('DOMContentLoaded', function() {
	const box = document.querySelector('.center-box');
	if (box) {
		box.addEventListener('click', startBirthdaySequence);
	}
});

function startBirthdaySequence() {
	// إخفاء الصندوق الأبيض
	const box = document.querySelector('.center-box');
	if (box) box.style.display = 'none';

	// إضافة طبقة سوداء فوق الشاشة
	let overlay = document.createElement('div');
	overlay.id = 'birthday-overlay';
	overlay.style.position = 'fixed';
	overlay.style.top = 0;
	overlay.style.left = 0;
	overlay.style.width = '100vw';
	overlay.style.height = '100vh';
	overlay.style.background = '#000';
	overlay.style.zIndex = 1000;
	overlay.style.display = 'flex';
	overlay.style.flexDirection = 'column';
	overlay.style.alignItems = 'center';
	overlay.style.justifyContent = 'center';
	overlay.style.overflow = 'hidden';
	document.body.appendChild(overlay);

	// إضافة الألعاب النارية
	addFireworks(overlay);

	// تشغيل موسيقى عيد الميلاد
	playBirthdayMusic();

	// بدء تسلسل الكيكة
	setTimeout(() => {
		showCakeLayers(overlay);
	}, 1000);
}

function showCakeLayers(overlay) {
	// حاوية الكيكة الدائرية
	let cakeContainer = document.createElement('div');
	cakeContainer.id = 'cake-container';
	cakeContainer.style.position = 'relative';
	cakeContainer.style.display = 'flex';
	cakeContainer.style.flexDirection = 'column';
	cakeContainer.style.alignItems = 'center';
	cakeContainer.style.justifyContent = 'flex-end';
	cakeContainer.style.height = '340px';
	cakeContainer.style.width = '240px';
	cakeContainer.style.background = 'none';
	overlay.appendChild(cakeContainer);

	// طبقات الكيك الدائرية
	let layers = [];
	const layerSizes = [180, 140, 100];
	const layerBottoms = [0, 60, 120];
	for (let i = 0; i < 3; i++) {
		let layer = document.createElement('div');
		layer.className = 'cake-layer';
		layer.style.position = 'absolute';
		layer.style.left = (120 - layerSizes[i]/2) + 'px';
		layer.style.width = layerSizes[i] + 'px';
		layer.style.height = '60px';
		layer.style.background = 'radial-gradient(circle at 50% 40%, #ffb6d5 70%, #ff69b4 100%)';
		layer.style.borderRadius = '50% 50% 60% 60%/60% 60% 100% 100%';
		layer.style.bottom = layerBottoms[i] + 'px';
		layer.style.opacity = 0;
		layer.style.transition = 'opacity 0.5s, transform 0.5s';
		layer.style.transform = 'translateY(-100px)';
		layers.push(layer);
		cakeContainer.appendChild(layer);
	}
	// إسقاط الطبقات واحدة تلو الأخرى
	layers.forEach((layer, idx) => {
		setTimeout(() => {
			layer.style.opacity = 1;
			layer.style.transform = 'translateY(0)';
			if (idx === 2) {
				setTimeout(() => showCream(cakeContainer, layerSizes[2], layerBottoms[2]), 600);
			}
		}, 700 * idx);
	});
}

function showCream(cakeContainer, topLayerWidth, topLayerBottom) {
	// الكريمة دائرية فوق الكيكة
	let cream = document.createElement('div');
	cream.className = 'cake-cream';
	cream.style.position = 'absolute';
	cream.style.left = (120 - topLayerWidth/2 + 10) + 'px';
	cream.style.width = (topLayerWidth - 20) + 'px';
	cream.style.height = '32px';
	cream.style.bottom = (topLayerBottom + 48) + 'px';
	cream.style.background = 'radial-gradient(circle at 50% 40%, #fff 80%, #ffe0f7 100%)';
	cream.style.borderRadius = '50% 50% 60% 60%/60% 60% 100% 100%';
	cream.style.zIndex = 3;
	cream.style.opacity = 0;
	cream.style.transition = 'opacity 0.5s';
	cakeContainer.appendChild(cream);
	setTimeout(() => {
		cream.style.opacity = 1;
		setTimeout(() => showCandles(cakeContainer, topLayerWidth, topLayerBottom), 700);
	}, 200);
}

function showCandles(cakeContainer, topLayerWidth, topLayerBottom) {
	// إضافة 3 شمعات فوق الكريمة
	const candleCount = 3;
	for (let i = 0; i < candleCount; i++) {
		let candle = document.createElement('div');
		candle.className = 'cake-candle';
		candle.style.position = 'absolute';
		// توزيع الشموع بشكل متساوي فوق الكريمة
		let candleWidth = 12;
		let candleHeight = 34;
		let creamLeft = (120 - topLayerWidth/2 + 10);
		let creamWidth = (topLayerWidth - 20);
		let x = creamLeft + (creamWidth/(candleCount+1))*(i+1) - candleWidth/2;
		candle.style.left = x + 'px';
		candle.style.width = candleWidth + 'px';
		candle.style.height = candleHeight + 'px';
		candle.style.bottom = (topLayerBottom + 48 + 24) + 'px';
		candle.style.background = '#fff';
		candle.style.borderRadius = '4px';
		candle.style.boxShadow = '0 0 6px #fff';
		candle.style.opacity = 0;
		candle.style.transition = 'opacity 0.5s';
		cakeContainer.appendChild(candle);
		setTimeout(() => {
			candle.style.opacity = 1;
			showCandleFlame(candle);
			if (i === candleCount-1) setTimeout(showMessage, 800);
		}, 300 * i);
	}
}

function showCandleFlame(candle) {
	let flame = document.createElement('div');
	flame.className = 'candle-flame';
	flame.style.position = 'absolute';
	flame.style.top = '-16px';
	flame.style.left = '2px';
	flame.style.width = '6px';
	flame.style.height = '12px';
	flame.style.background = 'radial-gradient(circle at 3px 6px, #fff 60%, #ff0 100%)';
	flame.style.borderRadius = '50% 50% 60% 60%';
	flame.style.opacity = 0.9;
	flame.style.filter = 'blur(0.5px)';
	flame.style.animation = 'flame-flicker 1s infinite alternate';
	candle.appendChild(flame);
}

function showMessage() {
	let overlay = document.getElementById('birthday-overlay');
	let msg = document.createElement('div');
	msg.id = 'birthday-message';
	msg.innerHTML = `كل عام وانتِ بخير يبعد حيلي<br>اتمنالج طولة العمر والفرح والسعادة<br>واتمنى نضل طول العمر سوا وما يفركنا شي<br>واسأل الله ان تكون هذي اللحظة هي بدايتنا لعلاقتنا الأحسن<br>واوعدج بهذا المناسبة انه بإذن الله تكونين من نصيبي<br>وما اخونج ولا اكرر اغلاطي السابقة وراح اصلح كل غلط<br>ونضل سوا لحد ما نتزوج ونموت يبيتي حبج`;
	msg.style.position = 'absolute';
	msg.style.top = '30px';
	msg.style.right = '0';
	msg.style.left = '0';
	msg.style.margin = 'auto';
	msg.style.textAlign = 'center';
	msg.style.fontFamily = 'Cairo, Tajawal, Arial, sans-serif';
	msg.style.fontSize = '2.1rem';
	msg.style.color = '#fff';
	msg.style.textShadow = '0 0 8px #ff69b4, 0 0 16px #fff';
	msg.style.lineHeight = '1.7';
	msg.style.zIndex = 2000;
	msg.style.padding = '10px 20px';
	msg.style.background = 'rgba(0,0,0,0.2)';
	msg.style.borderRadius = '18px';
	msg.style.opacity = 0;
	msg.style.transition = 'opacity 1s';
	overlay.appendChild(msg);
	setTimeout(() => { msg.style.opacity = 1; }, 200);
}

function addFireworks(overlay) {
	// مكتبة ألعاب نارية بسيطة باستخدام canvas
	let canvas = document.createElement('canvas');
	canvas.id = 'fireworks-canvas';
	canvas.style.position = 'absolute';
	canvas.style.top = 0;
	canvas.style.left = 0;
	canvas.style.width = '100vw';
	canvas.style.height = '100vh';
	canvas.style.pointerEvents = 'none';
	canvas.style.zIndex = 0;
	overlay.appendChild(canvas);
	fireworks(canvas);
}

function fireworks(canvas) {
	// كود ألعاب نارية بسيط
	const ctx = canvas.getContext('2d');
	let W = window.innerWidth, H = window.innerHeight;
	canvas.width = W;
	canvas.height = H;
	let particles = [];
	function randomColor() {
		const colors = ['#ff69b4','#fff','#0ff','#f0f','#ff0','#0f0','#00f'];
		return colors[Math.floor(Math.random()*colors.length)];
	}
	function createFirework() {
		let x = Math.random()*W, y = Math.random()*H*0.5;
		let color = randomColor();
		for(let i=0;i<60;i++) {
			let angle = (Math.PI*2)*i/60;
			let speed = Math.random()*4+2;
			particles.push({
				x,y,
				vx: Math.cos(angle)*speed,
				vy: Math.sin(angle)*speed,
				alpha: 1,
				color
			});
		}
	}
	setInterval(createFirework, 900);
	function animate() {
		ctx.clearRect(0,0,W,H);
		for(let i=0;i<particles.length;i++) {
			let p = particles[i];
			ctx.globalAlpha = p.alpha;
			ctx.beginPath();
			ctx.arc(p.x,p.y,3,0,2*Math.PI);
			ctx.fillStyle = p.color;
			ctx.fill();
			p.x += p.vx;
			p.y += p.vy;
			p.vx *= 0.98;
			p.vy *= 0.98;
			p.alpha -= 0.012;
		}
		particles = particles.filter(p=>p.alpha>0);
		requestAnimationFrame(animate);
	}
	animate();
}

function playBirthdayMusic() {
	let audio = document.createElement('audio');
	audio.src = 'https://cdn.pixabay.com/audio/2022/07/26/audio_124bfae5b2.mp3'; // موسيقى عيد ميلاد مجانية
	audio.autoplay = true;
	audio.loop = false;
	audio.volume = 0.5;
	document.body.appendChild(audio);
}

// تأثير لهب الشمعة
const style = document.createElement('style');
style.innerHTML = `
@keyframes flame-flicker {
  0% { transform: scaleY(1) scaleX(1); filter: blur(0.5px); }
  50% { transform: scaleY(1.2) scaleX(0.9); filter: blur(1.2px); }
  100% { transform: scaleY(1) scaleX(1); filter: blur(0.5px); }
}`;
document.head.appendChild(style);
