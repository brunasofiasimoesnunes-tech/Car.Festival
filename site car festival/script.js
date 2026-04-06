window.addEventListener('scroll', () => {
    const scrollAtual = window.scrollY;

   
    const imgZoom = document.getElementById('carroZoom');
    if (imgZoom) {
        let escala = 1.5 - (scrollAtual / 2000);
        if (escala < 0.4) escala = 0.4;
        if (escala > 1.5) escala = 1.5;
        imgZoom.style.transform = `scale(${escala})`;
    }

    // 2. Lógica do SCROLL HORIZONTAL
    const track = document.getElementById('track');
    const seccao = document.querySelector('.espaco-scroll-horizontal');
    
    if (track && seccao) {
        const inicioSeccao = seccao.offsetTop;
        // Só começa a mover as fotos quando o scroll chegar na secção delas
        if (scrollAtual >= inicioSeccao) {
            let progresso = scrollAtual - inicioSeccao;
            track.style.transform = `translateX(-${progresso}px)`;
        } else {
            track.style.transform = `translateX(0px)`;
        }
    }
});

function abrirPerfil(nome, cargo, bio, email) {
    document.getElementById('modalPerfil').style.display = "flex";
    document.getElementById('modalNome').innerText = nome;
    document.getElementById('modalTexto').innerText = bio;
}

function fecharPerfil() {
    document.getElementById('modalPerfil').style.display = "none";
}