// Estado da rotação e zoom do iPhone 3D
const phone3DState = {
    rotX: 4,
    rotY: -22,
    scale: 1,
    isDragging: false,
    startX: 0,
    startY: 0,
    wallpaperIdx: 0
  };
  
  const WALLPAPERS = ['', 'wallpaper-sunset', 'wallpaper-emerald'];
  
  function applyPhone3DTransform(smooth = false) {
    const device = document.getElementById('phone3dDevice');
    if (!device) return;
  
    device.classList.toggle('smooth-reset', smooth);
    device.style.transform = `rotateX(${phone3DState.rotX}deg) rotateY(${phone3DState.rotY}deg) scale(${phone3DState.scale})`;
  }
  
  // Alternar entre Tela Frontal e Traseira com Câmeras
  function setPhoneView(side) {
    phone3DState.rotX = 2;
    phone3DState.rotY = side === 'back' ? 162 : -18;
    applyPhone3DTransform(true);
  
    const btnFront = document.getElementById('btnViewFront');
    const btnBack = document.getElementById('btnViewBack');
    if (btnFront && btnBack) {
      const isBack = side === 'back';
      btnFront.className = !isBack
        ? 'px-3.5 py-1 rounded-full text-xs font-bold bg-[#1D1D1F] text-white transition'
        : 'px-3.5 py-1 rounded-full text-xs font-bold text-gray-600 hover:text-black transition';
      btnBack.className = isBack
        ? 'px-3.5 py-1 rounded-full text-xs font-bold bg-[#1D1D1F] text-white transition'
        : 'px-3.5 py-1 rounded-full text-xs font-bold text-gray-600 hover:text-black transition';
    }
  }
  
  function resetPhoneRotation() {
    phone3DState.rotX = 4;
    phone3DState.rotY = -22;
    phone3DState.scale = 1;
    applyPhone3DTransform(true);
  }
  
  // Interação dentro da própria tela do iPhone (trocar papel de parede)
  function togglePhoneWallpaper() {
    const screen = document.querySelector('.phone-screen');
    if (!screen) return;
    screen.classList.remove(...WALLPAPERS.filter(Boolean));
    phone3DState.wallpaperIdx = (phone3DState.wallpaperIdx + 1) % WALLPAPERS.length;
    const nextClass = WALLPAPERS[phone3DState.wallpaperIdx];
    if (nextClass) screen.classList.add(nextClass);
  }
  
  // Sincroniza cor e modelo do iPhone 3D quando o usuário troca no PDP
  function syncPhone3DAppearance(bodyHex, frameHex, modelName, isPro) {
    const device = document.getElementById('phone3dDevice');
    const label = document.getElementById('screenModelLabel');
    const thirdLens = document.getElementById('phoneThirdLens');
  
    if (device) {
      device.style.setProperty('--body-color', bodyHex);
      device.style.setProperty('--frame-color', frameHex);
    }
    if (label) label.textContent = modelName;
    if (thirdLens) thirdLens.style.display = isPro ? 'block' : 'none';
  }
  
  // Eventos de arrastar (Mouse e Touch) + Zoom
  document.addEventListener('DOMContentLoaded', () => {
    const stage = document.getElementById('phone3dStage');
    if (!stage) return;
  
    stage.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return; // Não inicia arrasto ao clicar no botão da tela
      phone3DState.isDragging = true;
      phone3DState.startX = e.clientX;
      phone3DState.startY = e.clientY;
      stage.setPointerCapture(e.pointerId);
    });
  
    stage.addEventListener('pointermove', (e) => {
      if (!phone3DState.isDragging) return;
      const dx = e.clientX - phone3DState.startX;
      const dy = e.clientY - phone3DState.startY;
  
      phone3DState.rotY += dx * 0.65;
      phone3DState.rotX = Math.max(-35, Math.min(35, phone3DState.rotX - dy * 0.45));
  
      phone3DState.startX = e.clientX;
      phone3DState.startY = e.clientY;
      applyPhone3DTransform(false);
    });
  
    stage.addEventListener('pointerup', () => {
      phone3DState.isDragging = false;
    });
  
    // Zoom com a roda do mouse
    stage.addEventListener('wheel', (e) => {
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.08 : -0.08;
      phone3DState.scale = Math.max(0.8, Math.min(1.3, phone3DState.scale + delta));
      applyPhone3DTransform(false);
    }, { passive: false });
  });