document.addEventListener('DOMContentLoaded', () => {
    
    const valoresURL = new URLSearchParams(window.location.search);
    const numeroPases = valoresURL.get('pases');
    const elementoPases = document.getElementById('texto-pases');

    if (elementoPases) {
        if (numeroPases === '2') {
            elementoPases.textContent = 'Pase para 2 personas';
            elementoPases.style.display = 'block';
        } else {
            elementoPases.style.display = 'none';
        }
    }

    const zonaClic = document.getElementById('zona-clic-puertas');
    
    if (zonaClic) {
        zonaClic.addEventListener('click', () => {
            const audioSello = document.getElementById('audio-sello');
            if (audioSello) {
                audioSello.play().catch(() => {});
            }
            
            zonaClic.style.display = 'none';

            document.getElementById('puerta-izq').classList.add('abierta');
            document.getElementById('puerta-der').classList.add('abierta');
            
            setTimeout(() => {
                const pantallaEntrada = document.getElementById('pantalla-entrada');
                if (pantallaEntrada) {
                    pantallaEntrada.style.display = 'none';
                }
            }, 1600); 
        });
    }

    const audioFondo = document.getElementById('audio-fondo');
    const btnPlayPause = document.getElementById('btn-play-pause');
    const barraProgreso = document.getElementById('barra-progreso');
    const tiempoActualEl = document.getElementById('tiempo-actual');
    const tiempoTotalEl = document.getElementById('tiempo-total');

    function formatearTiempo(segundos) {
        if (isNaN(segundos)) return "00:00";
        const min = Math.floor(segundos / 60);
        const seg = Math.floor(segundos % 60);
        return `${min.toString().padStart(2, '0')}:${seg.toString().padStart(2, '0')}`;
    }

    if (audioFondo) {
        audioFondo.addEventListener('loadedmetadata', () => {
            tiempoTotalEl.textContent = formatearTiempo(audioFondo.duration);
        });

        audioFondo.addEventListener('ended', () => {
            document.getElementById('icono-pause').style.display = 'none';
            document.getElementById('icono-play').style.display = 'block';
            barraProgreso.value = 0;
            barraProgreso.style.background = `rgba(92, 20, 28, 0.3)`;
            tiempoActualEl.textContent = "00:00";
        });
    }

    if (btnPlayPause && audioFondo) {
        btnPlayPause.addEventListener('click', () => {
            if (audioFondo.paused) {
                audioFondo.play();
                document.getElementById('icono-play').style.display = 'none';
                document.getElementById('icono-pause').style.display = 'block';
            } else {
                audioFondo.pause();
                document.getElementById('icono-pause').style.display = 'none';
                document.getElementById('icono-play').style.display = 'block';
            }
        });

        document.getElementById('btn-adelantar').addEventListener('click', () => audioFondo.currentTime += 10);
        document.getElementById('btn-retroceder').addEventListener('click', () => audioFondo.currentTime -= 10);

        audioFondo.addEventListener('timeupdate', () => {
            if (!isNaN(audioFondo.duration)) {
                const porcentaje = (audioFondo.currentTime / audioFondo.duration) * 100;
                barraProgreso.value = porcentaje;
                barraProgreso.style.background = `linear-gradient(to right, #5c141c ${porcentaje}%, rgba(92, 20, 28, 0.3) ${porcentaje}%)`;
                tiempoActualEl.textContent = formatearTiempo(audioFondo.currentTime);
            }
        });

        barraProgreso.addEventListener('input', () => {
            const porcentaje = barraProgreso.value;
            barraProgreso.style.background = `linear-gradient(to right, #5c141c ${porcentaje}%, rgba(92, 20, 28, 0.3) ${porcentaje}%)`;
            audioFondo.currentTime = (porcentaje / 100) * audioFondo.duration;
        });
    }

    const fechaMeta = new Date("Aug 29, 2026 14:00:00-06:00").getTime();
    const actualizarContador = setInterval(() => {
        const ahora = new Date().getTime();
        const dist = fechaMeta - ahora;

        const elDias = document.getElementById("dias");
        const elHoras = document.getElementById("horas");
        const elMinutos = document.getElementById("minutos");
        const elSegundos = document.getElementById("segundos");

        if (elDias && elHoras && elMinutos && elSegundos) {
            elDias.innerHTML = Math.floor(dist / (1000 * 60 * 60 * 24)).toString().padStart(2, '0');
            elHoras.innerHTML = Math.floor((dist % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)).toString().padStart(2, '0');
            elMinutos.innerHTML = Math.floor((dist % (1000 * 60 * 60)) / (1000 * 60)).toString().padStart(2, '0');
            elSegundos.innerHTML = Math.floor((dist % (1000 * 60)) / 1000).toString().padStart(2, '0');
        }

        if (dist < 0) {
            clearInterval(actualizarContador);
            if (elDias) elDias.innerHTML = "00";
            if (elHoras) elHoras.innerHTML = "00";
            if (elMinutos) elMinutos.innerHTML = "00";
            if (elSegundos) elSegundos.innerHTML = "00";
        }
    }, 1000);

    const btnSubir = document.getElementById('btn-subir');
    if (btnSubir) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                btnSubir.classList.add('mostrar');
            } else {
                btnSubir.classList.remove('mostrar');
            }
        });

        btnSubir.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});