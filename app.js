// ==========================================
// 手势识别粒子云数字演示 - 增强版
// Gesture Recognition Particle Demo - Enhanced
// ==========================================

// DOM 元素
const videoElement = document.getElementById('camera');
const handCanvas = document.getElementById('handCanvas');
const particleCanvas = document.getElementById('particleCanvas');
const handCtx = handCanvas.getContext('2d');
const particleCtx = particleCanvas.getContext('2d');
const loadingElement = document.getElementById('loading');
const fingerValueElement = document.getElementById('fingerValue');
const cameraValueElement = document.getElementById('cameraValue');
const speakerValueElement = document.getElementById('speakerValue');
const cameraIconElement = document.getElementById('cameraIcon');
const speakerIconElement = document.getElementById('speakerIcon');
const cameraStatusElement = document.getElementById('cameraStatus');
const speakerStatusElement = document.getElementById('speakerStatus');

// 状态变量
let cameraOverlayEnabled = true;
let speakerEnabled = true;
let lastFingerCount = -1;
let currentFingerCount = 0;
let lastGestureTime = 0;
const GESTURE_COOLDOWN = 1200; // 手势冷却时间（毫秒）

// 粒子系统 - 大幅增加粒子数量
let particles = [];
const PARTICLE_COUNT = 500; // 增加到500个粒子
let targetPositions = [];

// 手部颜色配置
const HAND_COLORS = {
    right: {
        primary: '#00ff88',      // 绿色 - 右手用于计数
        secondary: '#00ffcc',
        glow: 'rgba(0, 255, 136, ',
        name: '右手'
    },
    left: {
        primary: '#ff6b9d',      // 粉红色 - 左手用于控制
        secondary: '#ff9ecf',
        glow: 'rgba(255, 107, 157, ',
        name: '左手'
    }
};

// 数字路径定义（归一化坐标 0-1）- 增加更多点以支持更多粒子
const numberPaths = {
    0: generateOvalPath(),
    1: generateOnePath(),
    2: generateTwoPath(),
    3: generateThreePath(),
    4: generateFourPath(),
    5: generateFivePath()
};

// ==========================================
// 数字路径生成函数 - 增强版，更多点
// ==========================================

function generateOvalPath() {
    const points = [];
    // 外圈 - 更密集的点
    for (let i = 0; i < 120; i++) {
        const angle = (i / 120) * Math.PI * 2;
        const radiusX = 0.18 + Math.sin(angle * 3) * 0.02;
        const radiusY = 0.28 + Math.cos(angle * 2) * 0.02;
        points.push({
            x: 0.5 + Math.cos(angle) * radiusX,
            y: 0.5 + Math.sin(angle) * radiusY,
            layer: 0
        });
    }
    // 内圈发光效果
    for (let i = 0; i < 80; i++) {
        const angle = (i / 80) * Math.PI * 2;
        points.push({
            x: 0.5 + Math.cos(angle) * 0.12,
            y: 0.5 + Math.sin(angle) * 0.2,
            layer: 1
        });
    }
    // 填充粒子
    for (let i = 0; i < 50; i++) {
        const angle = Math.random() * Math.PI * 2;
        const r = Math.random() * 0.08;
        points.push({
            x: 0.5 + Math.cos(angle) * (0.15 + r * 0.5),
            y: 0.5 + Math.sin(angle) * (0.24 + r * 0.5),
            layer: 2
        });
    }
    return points;
}

function generateOnePath() {
    const points = [];
    // 主竖线 - 多层
    for (let layer = 0; layer < 3; layer++) {
        const offset = (layer - 1) * 0.015;
        for (let i = 0; i < 60; i++) {
            points.push({
                x: 0.5 + offset + (Math.random() - 0.5) * 0.02,
                y: 0.28 + (i / 60) * 0.44,
                layer
            });
        }
    }
    // 顶部斜线
    for (let i = 0; i < 35; i++) {
        points.push({
            x: 0.5 - (i / 35) * 0.1,
            y: 0.28 + (i / 35) * 0.1,
            layer: 0
        });
    }
    // 底部横线 - 多层
    for (let layer = 0; layer < 2; layer++) {
        for (let i = 0; i < 40; i++) {
            points.push({
                x: 0.38 + (i / 40) * 0.24,
                y: 0.72 + (layer - 0.5) * 0.02,
                layer
            });
        }
    }
    // 装饰粒子
    for (let i = 0; i < 30; i++) {
        points.push({
            x: 0.5 + (Math.random() - 0.5) * 0.06,
            y: 0.28 + Math.random() * 0.44,
            layer: 2
        });
    }
    return points;
}

function generateTwoPath() {
    const points = [];
    // 顶部曲线 - 多层
    for (let layer = 0; layer < 3; layer++) {
        const r = 0.14 + layer * 0.02;
        for (let i = 0; i < 50; i++) {
            const angle = Math.PI + (i / 50) * Math.PI;
            points.push({
                x: 0.5 + Math.cos(angle) * r,
                y: 0.38 + Math.sin(angle) * (r * 0.7),
                layer
            });
        }
    }
    // 斜线
    for (let layer = 0; layer < 2; layer++) {
        for (let i = 0; i < 50; i++) {
            points.push({
                x: 0.64 - (i / 50) * 0.28 + (layer - 0.5) * 0.015,
                y: 0.38 + (i / 50) * 0.32,
                layer
            });
        }
    }
    // 底部横线
    for (let layer = 0; layer < 2; layer++) {
        for (let i = 0; i < 45; i++) {
            points.push({
                x: 0.36 + (i / 45) * 0.28,
                y: 0.70 + (layer - 0.5) * 0.02,
                layer
            });
        }
    }
    return points;
}

function generateThreePath() {
    const points = [];
    // 上半部分曲线
    for (let layer = 0; layer < 3; layer++) {
        const r = 0.13 + layer * 0.015;
        for (let i = 0; i < 45; i++) {
            const angle = -Math.PI * 0.7 + (i / 45) * Math.PI * 1.4;
            points.push({
                x: 0.5 + Math.cos(angle) * r,
                y: 0.36 + Math.sin(angle) * (r * 0.75),
                layer
            });
        }
    }
    // 下半部分曲线
    for (let layer = 0; layer < 3; layer++) {
        const r = 0.15 + layer * 0.015;
        for (let i = 0; i < 50; i++) {
            const angle = -Math.PI * 0.6 + (i / 50) * Math.PI * 1.5;
            points.push({
                x: 0.5 + Math.cos(angle) * r,
                y: 0.58 + Math.sin(angle) * (r * 0.8),
                layer
            });
        }
    }
    // 中心装饰
    for (let i = 0; i < 25; i++) {
        points.push({
            x: 0.48 + Math.random() * 0.08,
            y: 0.46 + (Math.random() - 0.5) * 0.06,
            layer: 2
        });
    }
    return points;
}

function generateFourPath() {
    const points = [];
    // 左边竖线
    for (let layer = 0; layer < 2; layer++) {
        for (let i = 0; i < 40; i++) {
            points.push({
                x: 0.38 + layer * 0.015,
                y: 0.28 + (i / 40) * 0.26,
                layer
            });
        }
    }
    // 横线
    for (let layer = 0; layer < 3; layer++) {
        for (let i = 0; i < 50; i++) {
            points.push({
                x: 0.36 + (i / 50) * 0.28,
                y: 0.54 + (layer - 1) * 0.015,
                layer
            });
        }
    }
    // 右边竖线（长）
    for (let layer = 0; layer < 3; layer++) {
        for (let i = 0; i < 65; i++) {
            points.push({
                x: 0.58 + (layer - 1) * 0.012,
                y: 0.26 + (i / 65) * 0.48,
                layer
            });
        }
    }
    // 装饰粒子
    for (let i = 0; i < 30; i++) {
        points.push({
            x: 0.36 + Math.random() * 0.28,
            y: 0.54 + (Math.random() - 0.5) * 0.08,
            layer: 2
        });
    }
    return points;
}

function generateFivePath() {
    const points = [];
    // 顶部横线
    for (let layer = 0; layer < 2; layer++) {
        for (let i = 0; i < 45; i++) {
            points.push({
                x: 0.64 - (i / 45) * 0.24,
                y: 0.28 + layer * 0.015,
                layer
            });
        }
    }
    // 左边竖线
    for (let layer = 0; layer < 2; layer++) {
        for (let i = 0; i < 30; i++) {
            points.push({
                x: 0.4 + layer * 0.012,
                y: 0.28 + (i / 30) * 0.18,
                layer
            });
        }
    }
    // 曲线部分
    for (let layer = 0; layer < 3; layer++) {
        const r = 0.15 + layer * 0.02;
        for (let i = 0; i < 55; i++) {
            const angle = -Math.PI * 0.5 + (i / 55) * Math.PI * 1.4;
            points.push({
                x: 0.5 + Math.cos(angle) * r,
                y: 0.56 + Math.sin(angle) * (r * 0.85),
                layer
            });
        }
    }
    // 连接装饰
    for (let i = 0; i < 25; i++) {
        const t = i / 25;
        points.push({
            x: 0.4 + t * 0.1,
            y: 0.46 - t * 0.02,
            layer: 2
        });
    }
    return points;
}

// ==========================================
// 粒子类 - 增强版
// ==========================================

class Particle {
    constructor(x, y, layer = 0) {
        this.x = x;
        this.y = y;
        this.targetX = x;
        this.targetY = y;
        this.vx = 0;
        this.vy = 0;
        this.layer = layer;

        // 根据层级调整大小
        const baseSize = layer === 0 ? 3 : (layer === 1 ? 2.5 : 2);
        this.size = Math.random() * 2 + baseSize;
        this.baseSize = this.size;

        this.colorSet = this.getColorSet();
        this.alpha = layer === 0 ? 0.9 : (layer === 1 ? 0.7 : 0.5);
        this.baseAlpha = this.alpha;
        this.pulseOffset = Math.random() * Math.PI * 2;
        this.pulseSpeed = 0.003 + Math.random() * 0.002;
        this.driftX = 0;
        this.driftY = 0;
        this.driftSpeed = 0.001 + Math.random() * 0.002;
        this.driftRadius = 2 + Math.random() * 4;

        // 轨迹效果
        this.trail = [];
        this.maxTrailLength = layer === 0 ? 5 : 3;

        // 闪烁效果
        this.sparkle = Math.random() < 0.3;
        this.sparklePhase = Math.random() * Math.PI * 2;
    }

    getColorSet() {
        const colorSets = [
            { h: 160, s: 100, l: 50 },  // 青绿
            { h: 180, s: 100, l: 50 },  // 青色
            { h: 280, s: 80, l: 60 },   // 紫色
            { h: 330, s: 100, l: 70 },  // 粉色
            { h: 45, s: 100, l: 50 },   // 金色
            { h: 200, s: 100, l: 60 },  // 天蓝
        ];
        return colorSets[Math.floor(Math.random() * colorSets.length)];
    }

    getColor(alpha = 1) {
        const time = Date.now() * 0.001;
        const hueShift = Math.sin(time + this.pulseOffset) * 15;
        const h = this.colorSet.h + hueShift;
        const s = this.colorSet.s;
        const l = this.colorSet.l + Math.sin(time * 2 + this.pulseOffset) * 10;
        return `hsla(${h}, ${s}%, ${l}%, ${alpha})`;
    }

    update() {
        // 保存轨迹
        if (this.trail.length >= this.maxTrailLength) {
            this.trail.shift();
        }
        this.trail.push({ x: this.x, y: this.y });

        // 向目标位置移动
        const dx = this.targetX - this.x;
        const dy = this.targetY - this.y;

        // 弹性运动
        this.vx += dx * 0.06;
        this.vy += dy * 0.06;

        this.vx *= 0.92;
        this.vy *= 0.92;

        this.x += this.vx;
        this.y += this.vy;

        // 有机漂移
        const time = Date.now() * this.driftSpeed;
        this.driftX = Math.sin(time + this.pulseOffset) * this.driftRadius;
        this.driftY = Math.cos(time * 0.7 + this.pulseOffset) * this.driftRadius;

        // 脉冲大小和透明度变化
        const pulse = Math.sin(Date.now() * this.pulseSpeed + this.pulseOffset);
        this.size = this.baseSize + pulse * 1.5;
        this.alpha = this.baseAlpha + pulse * 0.15;

        // 闪烁效果
        if (this.sparkle) {
            this.sparklePhase += 0.1;
            if (Math.sin(this.sparklePhase) > 0.95) {
                this.alpha = 1;
                this.size = this.baseSize * 1.8;
            }
        }
    }

    draw(ctx) {
        const drawX = this.x + this.driftX;
        const drawY = this.y + this.driftY;

        // 绘制轨迹
        if (this.trail.length > 1) {
            ctx.beginPath();
            ctx.moveTo(this.trail[0].x + this.driftX, this.trail[0].y + this.driftY);
            for (let i = 1; i < this.trail.length; i++) {
                const t = this.trail[i];
                ctx.lineTo(t.x + this.driftX, t.y + this.driftY);
            }
            ctx.lineTo(drawX, drawY);
            ctx.strokeStyle = this.getColor(0.2);
            ctx.lineWidth = this.size * 0.5;
            ctx.stroke();
        }

        // 外发光
        const glowSize = this.size * 4;
        const gradient = ctx.createRadialGradient(drawX, drawY, 0, drawX, drawY, glowSize);
        gradient.addColorStop(0, this.getColor(this.alpha));
        gradient.addColorStop(0.3, this.getColor(this.alpha * 0.5));
        gradient.addColorStop(0.6, this.getColor(this.alpha * 0.2));
        gradient.addColorStop(1, this.getColor(0));

        ctx.beginPath();
        ctx.arc(drawX, drawY, glowSize, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        // 内核
        const coreGradient = ctx.createRadialGradient(drawX, drawY, 0, drawX, drawY, this.size);
        coreGradient.addColorStop(0, `rgba(255, 255, 255, ${this.alpha})`);
        coreGradient.addColorStop(0.5, this.getColor(this.alpha));
        coreGradient.addColorStop(1, this.getColor(0));

        ctx.beginPath();
        ctx.arc(drawX, drawY, this.size, 0, Math.PI * 2);
        ctx.fillStyle = coreGradient;
        ctx.fill();
    }
}

// ==========================================
// 粒子系统管理
// ==========================================

function initParticles(count = PARTICLE_COUNT) {
    particles = [];
    for (let i = 0; i < count; i++) {
        const x = Math.random() * particleCanvas.width;
        const y = Math.random() * particleCanvas.height;
        const layer = i < count * 0.4 ? 0 : (i < count * 0.7 ? 1 : 2);
        particles.push(new Particle(x, y, layer));
    }
}

function updateParticleTargets(fingerCount) {
    if (fingerCount < 0 || fingerCount > 5) return;

    const path = numberPaths[fingerCount];
    const centerX = particleCanvas.width / 2;
    const centerY = particleCanvas.height / 2;
    const scale = Math.min(particleCanvas.width, particleCanvas.height) * 0.9;

    particles.forEach((particle, index) => {
        const pathIndex = index % path.length;
        const pathPoint = path[pathIndex];

        // 添加一些随机偏移使效果更自然
        const randomOffset = particle.layer * 5;
        const offsetX = (Math.random() - 0.5) * randomOffset;
        const offsetY = (Math.random() - 0.5) * randomOffset;

        particle.targetX = centerX + (pathPoint.x - 0.5) * scale + offsetX;
        particle.targetY = centerY + (pathPoint.y - 0.5) * scale + offsetY;
    });
}

function animateParticles() {
    // 添加运动模糊效果
    particleCtx.fillStyle = 'rgba(15, 12, 41, 0.15)';
    particleCtx.fillRect(0, 0, particleCanvas.width, particleCanvas.height);

    // 按层级排序绘制
    const sortedParticles = [...particles].sort((a, b) => b.layer - a.layer);

    sortedParticles.forEach(particle => {
        particle.update();
        particle.draw(particleCtx);
    });

    requestAnimationFrame(animateParticles);
}

// ==========================================
// 手指计数逻辑
// ==========================================

function countFingers(landmarks) {
    if (!landmarks || landmarks.length === 0) return 0;

    let count = 0;

    const thumbTip = landmarks[4];
    const thumbIP = landmarks[3];
    const wrist = landmarks[0];
    const middleMCP = landmarks[9];
    const isRightHand = middleMCP.x < wrist.x;

    if (isRightHand) {
        if (thumbTip.x < thumbIP.x) count++;
    } else {
        if (thumbTip.x > thumbIP.x) count++;
    }

    const fingerTips = [8, 12, 16, 20];
    const fingerPIPs = [6, 10, 14, 18];

    for (let i = 0; i < 4; i++) {
        if (landmarks[fingerTips[i]].y < landmarks[fingerPIPs[i]].y) {
            count++;
        }
    }

    return count;
}

// ==========================================
// 手势识别 - 仅用于左手
// ==========================================

function detectGestures(landmarks, handedness) {
    // 只有左手才能触发控制手势
    if (handedness !== 'Left') return null;

    const now = Date.now();
    if (now - lastGestureTime < GESTURE_COOLDOWN) return null;

    const thumbTip = landmarks[4];
    const thumbIP = landmarks[3];
    const indexTip = landmarks[8];
    const indexPIP = landmarks[6];
    const middleTip = landmarks[12];
    const middlePIP = landmarks[10];
    const ringTip = landmarks[16];
    const ringPIP = landmarks[14];
    const pinkyTip = landmarks[20];
    const pinkyPIP = landmarks[18];

    const wrist = landmarks[0];
    const middleMCP = landmarks[9];
    const isRightHand = middleMCP.x < wrist.x;

    const thumbUp = isRightHand ?
        (thumbTip.x < thumbIP.x && thumbTip.y < landmarks[2].y) :
        (thumbTip.x > thumbIP.x && thumbTip.y < landmarks[2].y);
    const indexUp = indexTip.y < indexPIP.y;
    const middleUp = middleTip.y < middlePIP.y;
    const ringUp = ringTip.y < ringPIP.y;
    const pinkyUp = pinkyTip.y < pinkyPIP.y;

    // 👍 大拇指手势
    if (thumbUp && !indexUp && !middleUp && !ringUp && !pinkyUp) {
        lastGestureTime = now;
        return 'thumbsUp';
    }

    // ✌️ V手势
    if (!thumbUp && indexUp && middleUp && !ringUp && !pinkyUp) {
        lastGestureTime = now;
        return 'peace';
    }

    return null;
}

// ==========================================
// 状态切换
// ==========================================

function toggleCameraOverlay() {
    cameraOverlayEnabled = !cameraOverlayEnabled;
    videoElement.classList.toggle('hidden', !cameraOverlayEnabled);
    cameraValueElement.textContent = cameraOverlayEnabled ? '开启' : '关闭';
    cameraIconElement.textContent = cameraOverlayEnabled ? '📷' : '📷❌';
    cameraStatusElement.classList.toggle('active', cameraOverlayEnabled);
    cameraStatusElement.classList.toggle('inactive', !cameraOverlayEnabled);

    showFeedback(cameraOverlayEnabled ? '摄像头叠加：开启' : '摄像头叠加：关闭', HAND_COLORS.left.primary);
}

function toggleSpeaker() {
    speakerEnabled = !speakerEnabled;
    speakerValueElement.textContent = speakerEnabled ? '开启' : '关闭';
    speakerIconElement.textContent = speakerEnabled ? '🔊' : '🔇';
    speakerStatusElement.classList.toggle('active', speakerEnabled);
    speakerStatusElement.classList.toggle('inactive', !speakerEnabled);

    showFeedback(speakerEnabled ? '喇叭：开启' : '喇叭：关闭', HAND_COLORS.left.primary);

    if (speakerEnabled) {
        playSound('toggle');
    }
}

function showFeedback(message, color = '#00ff88') {
    const feedback = document.createElement('div');
    feedback.className = 'feedback-toast';
    feedback.textContent = message;
    feedback.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(0, 0, 0, 0.85);
        color: ${color};
        padding: 25px 50px;
        border-radius: 15px;
        font-size: 28px;
        font-weight: bold;
        z-index: 1000;
        animation: fadeInOut 1.5s ease forwards;
        pointer-events: none;
        border: 2px solid ${color};
        box-shadow: 0 0 30px ${color}40;
    `;

    document.body.appendChild(feedback);
    setTimeout(() => feedback.remove(), 1500);
}

const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInOut {
        0% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
        20% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
        80% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
        100% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
    }
`;
document.head.appendChild(style);

function playSound(type) {
    if (!speakerEnabled) return;

    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        oscillator.frequency.value = type === 'toggle' ? 800 : 400;
        oscillator.type = 'sine';

        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);

        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.2);
    } catch (e) { }
}

// ==========================================
// MediaPipe 手部追踪 - 支持双手
// ==========================================

function setupHandTracking() {
    const hands = new Hands({
        locateFile: (file) => {
            return `https://cdn.jsdelivr.net/npm/@mediapipe/hands@0.4.1675469240/${file}`;
        }
    });

    hands.setOptions({
        maxNumHands: 2,  // 支持双手
        modelComplexity: 1,
        minDetectionConfidence: 0.7,
        minTrackingConfidence: 0.5
    });

    hands.onResults(onHandResults);

    const camera = new Camera(videoElement, {
        onFrame: async () => {
            await hands.send({ image: videoElement });
        },
        width: 1280,
        height: 720
    });

    camera.start().then(() => {
        loadingElement.classList.add('hidden');
        resizeCanvas();
        initParticles();
        animateParticles();

        cameraStatusElement.classList.add('active');
        speakerStatusElement.classList.add('active');
    });
}

function onHandResults(results) {
    handCtx.clearRect(0, 0, handCanvas.width, handCanvas.height);

    let rightHandLandmarks = null;
    let leftHandLandmarks = null;

    if (results.multiHandLandmarks && results.multiHandedness) {
        for (let i = 0; i < results.multiHandLandmarks.length; i++) {
            const landmarks = results.multiHandLandmarks[i];
            const handedness = results.multiHandedness[i].label;

            // MediaPipe的label是从摄像头视角看的，所以需要翻转
            const actualHand = handedness === 'Left' ? 'Right' : 'Left';

            if (actualHand === 'Right') {
                rightHandLandmarks = landmarks;
                drawHand(landmarks, 'right');
            } else {
                leftHandLandmarks = landmarks;
                drawHand(landmarks, 'left');
            }
        }
    }

    // 右手用于计数
    if (rightHandLandmarks) {
        const fingerCount = countFingers(rightHandLandmarks);
        currentFingerCount = fingerCount;
        fingerValueElement.textContent = fingerCount;
        fingerValueElement.style.color = HAND_COLORS.right.primary;

        if (fingerCount !== lastFingerCount) {
            updateParticleTargets(fingerCount);
            lastFingerCount = fingerCount;
        }
    } else if (!leftHandLandmarks) {
        fingerValueElement.textContent = '-';
    }

    // 左手用于控制手势
    if (leftHandLandmarks) {
        const gesture = detectGestures(leftHandLandmarks, 'Left');
        if (gesture === 'thumbsUp') {
            toggleCameraOverlay();
        } else if (gesture === 'peace') {
            toggleSpeaker();
        }
    }
}

function drawHand(landmarks, handType) {
    const colors = HAND_COLORS[handType];

    const connections = [
        [0, 1], [1, 2], [2, 3], [3, 4],
        [0, 5], [5, 6], [6, 7], [7, 8],
        [0, 9], [9, 10], [10, 11], [11, 12],
        [0, 13], [13, 14], [14, 15], [15, 16],
        [0, 17], [17, 18], [18, 19], [19, 20],
        [5, 9], [9, 13], [13, 17]
    ];

    handCtx.save();
    handCtx.translate(handCanvas.width, 0);
    handCtx.scale(-1, 1);

    // 绘制连接线
    handCtx.strokeStyle = colors.glow + '0.6)';
    handCtx.lineWidth = 3;
    handCtx.shadowColor = colors.primary;
    handCtx.shadowBlur = 10;

    connections.forEach(([start, end]) => {
        const startPoint = landmarks[start];
        const endPoint = landmarks[end];

        handCtx.beginPath();
        handCtx.moveTo(startPoint.x * handCanvas.width, startPoint.y * handCanvas.height);
        handCtx.lineTo(endPoint.x * handCanvas.width, endPoint.y * handCanvas.height);
        handCtx.stroke();
    });

    // 绘制关键点
    landmarks.forEach((landmark, index) => {
        const x = landmark.x * handCanvas.width;
        const y = landmark.y * handCanvas.height;

        const gradient = handCtx.createRadialGradient(x, y, 0, x, y, 15);
        gradient.addColorStop(0, colors.glow + '0.9)');
        gradient.addColorStop(0.5, colors.glow + '0.3)');
        gradient.addColorStop(1, colors.glow + '0)');

        handCtx.beginPath();
        handCtx.arc(x, y, 15, 0, Math.PI * 2);
        handCtx.fillStyle = gradient;
        handCtx.fill();

        handCtx.beginPath();
        handCtx.arc(x, y, 5, 0, Math.PI * 2);
        handCtx.fillStyle = index === 0 ? '#ffffff' : colors.primary;
        handCtx.fill();
    });

    handCtx.restore();

    // 绘制手部标签
    const wristX = (1 - landmarks[0].x) * handCanvas.width;
    const wristY = landmarks[0].y * handCanvas.height - 30;

    handCtx.font = 'bold 16px Segoe UI';
    handCtx.textAlign = 'center';
    handCtx.fillStyle = colors.primary;
    handCtx.shadowColor = 'rgba(0,0,0,0.8)';
    handCtx.shadowBlur = 4;

    const label = handType === 'right' ? '右手 (计数)' : '左手 (控制)';
    handCtx.fillText(label, wristX, wristY);
    handCtx.shadowBlur = 0;
}

// ==========================================
// 画布尺寸调整
// ==========================================

function resizeCanvas() {
    const width = window.innerWidth;
    const height = window.innerHeight;

    handCanvas.width = width;
    handCanvas.height = height;
    particleCanvas.width = width;
    particleCanvas.height = height;

    if (particles.length > 0) {
        initParticles();
        if (lastFingerCount >= 0) {
            updateParticleTargets(lastFingerCount);
        }
    }
}

window.addEventListener('resize', resizeCanvas);

// ==========================================
// 初始化
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    setupHandTracking();
});
