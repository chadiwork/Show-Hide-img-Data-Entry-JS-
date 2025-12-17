// Mostra la pagina selezionata
function mostraPagina(nomePagina, bottone) {
    // Nascondi tutto
    var pgnHome = document.getElementById('home');
    var pgnImmagini = document.getElementById('immagini');
    var pgnTabella = document.getElementById('tabella');
    pgnHome.classList.add('nascosto');
    pgnImmagini.classList.add('nascosto');
    pgnTabella.classList.add('nascosto');

    // Rimuovi classe attivo dai bottoni
    var bottoni = document.querySelectorAll('.bottone-nav');
    for (var i = 0; i < bottoni.length; i++) {
        bottoni[i].classList.remove('attivo');
    }

    // Mostra pagina
    var pgnSelezionata = document.getElementById(nomePagina);
    pgnSelezionata.classList.remove('nascosto');

    // Aggiungi classe attivo al bottone cliccato
    bottone.classList.add('attivo');
}

// Mostra o nascondi le immagini
function mostraImmagini(mostra) {
    var img = document.querySelectorAll('.contenitore-immagine');

    for (var i = 0; i < img.length; i++) {
        if (mostra === true) {
            img[i].classList.remove('nascosto');
        } else {
            img[i].classList.add('nascosto');
        }
    }
}

// Riempi tabella
function riempiTabella() {
    var celle = document.querySelectorAll('#corpo-tabella td');

    for (var i = 0; i < celle.length; i++) {
        celle[i].textContent = 'PIENA';
    }
}

// Svuota tabella
function svuotaTabella() {
    var celle = document.querySelectorAll('#corpo-tabella td');

    for (var i = 0; i < celle.length; i++) {
        celle[i].textContent = '';
    }
}