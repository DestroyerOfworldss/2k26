// --- SEU BANCO DE DADOS INICIAL DE FIGURINHAS ---
// O script vai tentar carregar do navegador primeiro. Se não achar nada, usa essa lista inicial.
const dadosIniciais = {
    "FWC": [7],
    "África do Sul": [2, 3, 5, 6, 7, 9, 11, 12, 14, 16, 18, 19, 20],
    "Alemanha": [2, 6, 7, 12, 15],
    "Argélia": [5, 6, 7, 9, 14, 20],
    "Argentina": [4, 7, 8, 9, 19],
    "Arábia Saudita": [2, 9],
    "Austrália": [1, 4, 8],
    "Áustria": [11, 16, 19],
    "Bélgica": [5, 9, 17],
    "Bósnia": [2, 6, 10, 15],
    "Brasil": [2, 5, 6, 7, 10, 16, 19, 20],
    "Canadá": [5, 20],
    "Cabo Verde": [3, 7, 11, 16, 20],
    "Colômbia": [4, 8, 12, 17],
    "Coreia do Sul": [5, 14, 18],
    "Curaçao": [5, 10, 11, 15, 16, 19, 20],
    "Croácia": [5, 14],
    "Costa do Marfim": [5, 7, 8, 16, 19],
    "Equador": [1, 4, 6],
    "Egito": [10, 15, 19],
    "Escócia": [2, 3, 7, 16, 20],
    "Espanha": [1, 4, 12],
    "EUA": [16, 17, 20],
    "França": [17, 18, 19],
    "Gana": [13],
    "Haiti": [17],
    "Inglaterra": [13, 15, 16],
    "Irã": [4],
    "Japão": [8, 12, 13, 17, 20],
    "Jordânia": [3, 19],
    "Marrocos": [4, 10, 11, 15, 19],
    "México": [1, 4, 8, 12, 17],
    "Noruega": [4, 8, 10, 12, 17],
    "Nova Zelândia": [3, 7, 11, 12, 15],
    "Países Baixos": [8, 10, 15, 16, 19],
    "Panamá": [3, 5, 7, 9, 14, 15],
    "Paraguai": [6, 10, 15, 19],
    "Portugal": [4, 5, 9, 14, 18, 19],
    "Qatar": [11, 16, 19, 20],
    "República Tcheca": [7, 11],
    "Senegal": [2, 3, 5, 9, 12, 14, 15, 18],
    "Suíça": [3, 7, 10, 15],
    "Suécia": [19],
    "Tunísia": [13],
    "Turquia": [1, 4, 8],
    "Uzbequistão": [2],
    "Congo": [],
    "Iraque": [],
    "Uruguai": []
};

// Lista correta dos jogadores da Coca-Cola
const todasCoca = [
    "yamal", "kimmich", "kane", "jimenez", "josko", 
    "valverde", "lerma", "van dijk", "lautaro m.", 
    "davies", "enner", "magalhaes", "emiliano m."
];

// Carrega os dados salvos ou usa os iniciais caso seja a primeira vez abrindo o site
let dadosAlbum = JSON.parse(localStorage.getItem('meuAlbumData')) || dadosIniciais;
let minhasCoca = JSON.parse(localStorage.getItem('minhasCocaData')) || ["yamal", "kimmich", "kane", "jimenez"];

const albumContainer = document.getElementById('album');

// Salva o estado atual no LocalStorage do navegador
function salvarDados() {
    localStorage.setItem('meuAlbumData', JSON.stringify(dadosAlbum));
    localStorage.setItem('minhasCocaData', JSON.stringify(minhasCoca));
}

function renderizarAlbum() {
    albumContainer.innerHTML = '';

    // 1. Renderiza Países Normais
    for (const pais in dadosAlbum) {
        const card = document.createElement('div');
        card.className = 'pais-card';
        
        const titulo = document.createElement('h2');
        titulo.textContent = pais;
        card.appendChild(titulo);
        
        const grid = document.createElement('div');
        grid.className = 'figurinhas-grid';
        
        // Agora FWC vai até 19
        const limiteFigurinhas = (pais === "FWC") ? 19 : 20; 

        for (let i = 1; i <= limiteFigurinhas; i++) {
            const sticker = document.createElement('div');
            sticker.className = 'sticker';
            sticker.textContent = i;
            
            if (dadosAlbum[pais].includes(i)) {
                sticker.classList.add('colada');
            }

            // Sistema de clique para alternar (ter / não ter)
            sticker.addEventListener('click', () => {
                if (dadosAlbum[pais].includes(i)) {
                    // Se já tem, remove da lista
                    dadosAlbum[pais] = dadosAlbum[pais].filter(num => num !== i);
                    sticker.classList.remove('colada');
                } else {
                    // Se não tem, adiciona na lista
                    dadosAlbum[pais].push(i);
                    sticker.classList.add('colada');
                }
                salvarDados();
            });
            
            grid.appendChild(sticker);
        }
        
        card.appendChild(grid);
        albumContainer.appendChild(card);
    }

    // 2. Seção Coca-Cola Atualizada
    const cocaCard = document.createElement('div');
    cocaCard.className = 'pais-card';
    
    const cocaTitulo = document.createElement('h2');
    cocaTitulo.textContent = 'Coca-Cola';
    cocaCard.appendChild(cocaTitulo);
    
    const cocaGrid = document.createElement('div');
    cocaGrid.className = 'figurinhas-grid coca-grid';
    
    todasCoca.forEach(jogador => {
        const sticker = document.createElement('div');
        sticker.className = 'sticker coca-name';
        sticker.textContent = jogador.toUpperCase();
        
        if (minhasCoca.includes(jogador)) {
            sticker.classList.add('colada');
        }

        // Sistema de clique para a Coca-Cola
        sticker.addEventListener('click', () => {
            if (minhasCoca.includes(jogador)) {
                minhasCoca = minhasCoca.filter(j => j !== jogador);
                sticker.classList.remove('colada');
            } else {
                minhasCoca.push(jogador);
                sticker.classList.add('colada');
            }
            salvarDados();
        });
        
        cocaGrid.appendChild(sticker);
    });
    
    cocaCard.appendChild(cocaGrid);
    albumContainer.appendChild(cocaCard);
}

// Inicia o app
renderizarAlbum();