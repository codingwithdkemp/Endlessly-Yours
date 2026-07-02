document.addEventListener('DOMContentLoaded', () => {

    // CANVAS DELLE PARTICELLE DI LUCE VIVACI
    const canvas = document.getElementById('ambient-particles');
    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height + height; // Partono dal basso
            this.size = Math.random() * 3 + 1;
            this.speedY = Math.random() * 0.6 + 0.2;
            this.speedX = Math.sin(Math.random() * 2) * 0.3;
            // Alterna tra il fucsia vivace e l'oro lucente
            this.color = Math.random() > 0.5 ? '#ff0055' : '#ffd700';
            this.opacity = Math.random() * 0.6 + 0.4;
        }
        update() {
            this.y -= this.speedY;
            this.x += this.speedX;
            if(this.y < -10) { // Se escono, resettano dal basso
                this.y = height + 10;
                this.x = Math.random() * width;
            }
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.globalAlpha = this.opacity;
            ctx.shadowBlur = 10;
            ctx.shadowColor = this.color;
            ctx.fill();
        }
    }

    const particleArray = [];
    for(let i = 0; i < 70; i++) {
        particleArray.push(new Particle());
    }

    function animateParticles() {
        ctx.clearRect(0, 0, width, height);
        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0; // Reset ombre per pulizia di calcolo
        particleArray.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animateParticles);
    }
    animateParticles;

    // LOGICA DELLA MACCHINA DA SCRIVERE
    const startBtn = document.getElementById('scroll-open-btn');
    const parchment = document.getElementById('parchment');
    const titleBox = document.getElementById('poem-title');
    const bodyBox = document.getElementById('poem-body');
    const textBox = document.getElementById('scroll-text-box');

    const titleText = "All'anima splendente che il mio cuore ha scelto";

    // Testo formattato riga per riga per l'effetto macchina da scrivere armonioso
    const poemLines = [
        "Se mi chiedessero quale forza regga il cielo, risponderei il tuo nome.",
        "Non perché tu sia perfetta, ma perché sei l’unica capace di dare pace alle tempeste che porto dentro.",
        "Prima di te conoscevo il trascorrere dei giorni; dopo di te ho imparato il significato della vita.",
        "Tu sei il mattino che dissolve ogni notte, il calore che restituisce vita anche al cuore più stanco, il silenzio in cui ogni mia paura trova finalmente riposo.",
        "Vi sono stelle che illuminano il cielo, ma nessuna possiede la luce che vedo nei tuoi occhi quando sorridi.",
        "Vi sono fiori che sfidano le stagioni, ma nessuno eguaglia la bellezza della tua anima.",
        "Vi sono parole che gli uomini chiamano “amore”, eppure nessuna è abbastanza grande da contenere ciò che provo per te.",
        "Perché tu non sei soltanto la donna che amo.",
        "Sei il motivo per cui il domani non mi spaventa.",
        "Sei il rifugio in cui ritorna il mio cuore ogni volta che il mondo diventa troppo pesante.",
        "Sei il sogno che la vita ha avuto il coraggio di trasformare in realtà.",
        "E se un giorno il destino mi mettesse dinanzi ogni ricchezza del mondo chiedendomi di rinunciare a te, sorriderei.",
        "Perché nessun tesoro vale quanto una sola carezza delle tue mani.",
        "Nessun regno vale quanto un istante vissuto accanto a te.",
        "Nessuna eternità avrebbe significato se non potessi attraversarla stringendo la tua mano.",
        "Ti sceglierei quando tutto è semplice.",
        "Ti sceglierei quando tutto è difficile.",
        "Ti sceglierei nel rumore delle battaglie e nel silenzio delle notti.",
        "Ti sceglierei mille volte, e mille volte ancora, perché il mio cuore non ha mai conosciuto altra strada che conduca lontano da te.",
        "E se esiste una verità che il tempo non potrà mai consumare, è questa:",
        "finché il mio cuore batterà, batterà pronunciando il tuo nome.",
        "Perché tu non sei soltanto l’amore della mia vita.",
        "Tu sei la parte più bella del mio vero essere."
    ];

    let titleIndex = 0;
    let lineIndex = 0;
    let charIndex = 0;

    startBtn.addEventListener('click', () => {
        startBtn.style.opacity = '0';
        setTimeout(() => startBtn.remove(), 500);

        // Mostra e srotola la pergamena
        parchment.classList.add('open');

        // Avvia la scrittura del titolo dopo l'apertura (1.5s)
        setTimeout(typeTitle, 1500);
    });

    function typeTitle() {
        if(titleIndex < titleText.length) {
            titleBox.innerHTML = titleText.substring(0, titleIndex + 1) + '<span class="cursor"></span>';
            titleIndex++;
            setTimeout(typeTitle, 50); // Velocità del titolo
        } else {
            // Rimuove il cursore dal titolo e passa al corpo del testo
            titleBox.innerHTML = titleText;
            bodyBox.innerHTML = '<span class="cursor"></span>';
            setTimeout(typeBody, 800);
        }
    }

    function typeBody() {
        if(lineIndex < poemLines.length) {
            if(charIndex < poemLines[lineIndex].length) {
                // Prende tutto il testo scritto finora nelle righe precedenti
                let previousText = poemLines.slice(0, lineIndex).join('\n\n');
                if(previousText) previousText += '\n\n';

                // Aggiunge la riga corrente fino al carattere attuale
                let currentLineText = poemLines[lineIndex].substring(0, charIndex + 1);

                bodyBox.innerHTML = previousText + currentLineText + '<span class="cursor"></span>';
                charIndex++;

                // Auto-scorrimento automatico veso il basso del contenitore
                textBox.scrollTop = textBox.scrollHeight;

                setTimeout(typeBody, 35); // Velocità di scrittura testo (35ms rende fluida la lettura)
            } else {
                // Fine della riga attuale: passa alla riga successiva
                lineIndex++;
                charIndex = 0;
                setTimeout(typeBody, 1200); // Pausa riflessiva di 1.2 secondi alla fine di ogni paragrafo
            }
        } else {
            // Fine di tutta la poesia: lascia il testo fisso rimuovendo il cursore lampeggiante
            let finalText = poemLines.join('\n\n');
            bodyBox.innerHTML = finalText;
        }
    }
});