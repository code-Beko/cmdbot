for (let i = 1; i < 99999; i++) clearInterval(i);

const bets = [48, 64, 80, 160];
let index = 0;

let lastAction = 0;
let wakeClicks = 0;       // kaç kez uyandırma yapıldı
let wakeStart = Date.now(); // uyandırma başlama zamanı

function realClick(el) {
    const rect = el.getBoundingClientRect();
    const x = rect.left + rect.width/2;
    const y = rect.top + rect.height/2;

    ["pointerdown","pointerup","click"].forEach(type => {
        el.dispatchEvent(new PointerEvent(type, {
            bubbles: true,
            clientX: x,
            clientY: y
        }));
    });
}

function clickCenter() {
    const el = document.elementFromPoint(window.innerWidth/2, window.innerHeight/2);
    if (el) realClick(el);
}

setInterval(() => {
    const now = Date.now();
    if (now - lastAction < 5000) return; // 5 sn cooldown

    const value = bets[index];
    const btn = document.querySelector(`#bet-${value}00`);
    if (!btn) return;

    const style = getComputedStyle(btn);
    const active = !btn.disabled && style.pointerEvents !== "none";

    // 🔴 OYUN KİLİTLİ
    if (!active) {

        // 30 sn boyunca basılamadıysa uyandırmayı sıfırla
        if (now - wakeStart > 30000) {
            wakeClicks = 0;
            wakeStart = now;
        }

        if (wakeClicks < 2) {
            clickCenter();
            wakeClicks++;
            console.log("😴 Uyandırma tık:", wakeClicks);
            lastAction = now;
        }

        return;
    }

    // 🟢 BUTON AKTİF → BAHİS BAS
    realClick(btn);
    console.log("🎯 BASILDI:", value);

    index = (index + 1) % bets.length;

    wakeClicks = 0;        // uyandırma sıfırla
    wakeStart = now;       // uyandırma zamanlayıcısını resetle
    lastAction = now;

}, 1000);