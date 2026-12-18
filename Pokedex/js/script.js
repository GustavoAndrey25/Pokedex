const pokemonName = document.querySelector('.pokemon__name');
const pokemonNumber = document.querySelector('.pokemon__number');
const pokemonImage = document.querySelector('.pokemon__image');

const form = document.querySelector('.form');
const input = document.querySelector('.input__search');
const buttonPrev = document.querySelector('.btn-prev');
const buttonNext = document.querySelector('.btn-next');

let searchPokemon = 1;

const fetchPokemon = async (pokemon) => {
  const APIResponse = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`);

  if (APIResponse.status === 200) {
    const data = await APIResponse.json();
    return data;
  }
}

const renderPokemon = async (pokemon) => {

  pokemonName.innerHTML = 'Carregando...';
  pokemonNumber.innerHTML = '';

  const data = await fetchPokemon(pokemon);

  if (data) {
    pokemonImage.style.display = 'block';
    pokemonName.innerHTML = data.name;
    pokemonNumber.innerHTML = data.id;
    pokemonImage.src = data['sprites']['versions']['generation-v']['black-white']['animated']['front_default'];
    input.value = '';
    searchPokemon = data.id;
    renderDetails(data);
  } else {
    pokemonImage.style.display = 'none';
    pokemonName.innerHTML = 'Não encontrado :c';
    pokemonNumber.innerHTML = '';
    details.style.display = 'none';
  }
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  renderPokemon(input.value.toLowerCase());
});

buttonPrev.addEventListener('click', () => {
  if (searchPokemon > 1) {
    searchPokemon -= 1;
    renderPokemon(searchPokemon);
  }
});

buttonNext.addEventListener('click', () => {
  searchPokemon += 1;
  renderPokemon(searchPokemon);
});

// ---------- DETALHES DO POKÉMON (mostrados abaixo da pokédex) ----------
const details = document.querySelector('.details');

const formatName = (name) => name.replace(/-/g, ' ');

// Traduções (a API devolve tudo em inglês)
const statNames = {
  'hp': 'HP',
  'attack': 'Ataque',
  'defense': 'Defesa',
  'special-attack': 'Ataque Especial',
  'special-defense': 'Defesa Especial',
  'speed': 'Velocidade',
};

const typeNames = {
  normal: 'Normal',
  fire: 'Fogo',
  water: 'Água',
  electric: 'Elétrico',
  grass: 'Planta',
  ice: 'Gelo',
  fighting: 'Lutador',
  poison: 'Veneno',
  ground: 'Terra',
  flying: 'Voador',
  psychic: 'Psíquico',
  bug: 'Inseto',
  rock: 'Pedra',
  ghost: 'Fantasma',
  dragon: 'Dragão',
  dark: 'Sombrio',
  steel: 'Aço',
  fairy: 'Fada',
};

// Se aparecer algo que não está nos dicionários, mostra o nome original
const translateStat = (name) => statNames[name] || formatName(name);
const translateType = (name) => typeNames[name] || name;

const abilityNames = {
  'stench': 'Fedor',
  'drizzle': 'Chuvisco',
  'speed-boost': 'Aumento de Velocidade',
  'battle-armor': 'Armadura de Batalha',
  'sturdy': 'Robustez',
  'damp': 'Umidade',
  'limber': 'Flexibilidade',
  'sand-veil': 'Véu de Areia',
  'static': 'Estática',
  'volt-absorb': 'Absorção de Voltagem',
  'water-absorb': 'Absorção de Água',
  'oblivious': 'Distração',
  'cloud-nine': 'Nuvem Nove',
  'compound-eyes': 'Olhos Compostos',
  'insomnia': 'Insônia',
  'color-change': 'Mudança de Cor',
  'immunity': 'Imunidade',
  'flash-fire': 'Fogo Relâmpago',
  'shield-dust': 'Pó Escudo',
  'own-tempo': 'Ritmo Próprio',
  'suction-cups': 'Ventosas',
  'intimidate': 'Intimidação',
  'shadow-tag': 'Marca de Sombra',
  'rough-skin': 'Pele Áspera',
  'wonder-guard': 'Guarda Maravilha',
  'levitate': 'Levitação',
  'effect-spore': 'Esporos de Efeito',
  'synchronize': 'Sincronia',
  'clear-body': 'Corpo Limpo',
  'natural-cure': 'Cura Natural',
  'lightning-rod': 'Para-raios',
  'serene-grace': 'Graça Serena',
  'swift-swim': 'Nado Veloz',
  'chlorophyll': 'Clorofila',
  'illuminate': 'Iluminação',
  'trace': 'Rastro',
  'huge-power': 'Força Descomunal',
  'poison-point': 'Ponto Venenoso',
  'inner-focus': 'Foco Interior',
  'magma-armor': 'Armadura de Magma',
  'water-veil': 'Véu de Água',
  'magnet-pull': 'Atração Magnética',
  'soundproof': 'À Prova de Som',
  'rain-dish': 'Prato de Chuva',
  'sand-stream': 'Tempestade de Areia',
  'pressure': 'Pressão',
  'thick-fat': 'Gordura Espessa',
  'early-bird': 'Madrugador',
  'flame-body': 'Corpo em Chamas',
  'run-away': 'Fuga',
  'keen-eye': 'Olhar Aguçado',
  'hyper-cutter': 'Hipercortador',
  'pickup': 'Coleta',
  'truant': 'Preguiçoso',
  'hustle': 'Correria',
  'cute-charm': 'Charme Fofo',
  'plus': 'Mais',
  'minus': 'Menos',
  'forecast': 'Previsão do Tempo',
  'sticky-hold': 'Aderência',
  'shed-skin': 'Troca de Pele',
  'guts': 'Coragem',
  'marvel-scale': 'Escama Maravilhosa',
  'liquid-ooze': 'Gosma Líquida',
  'overgrow': 'Supercrescimento',
  'blaze': 'Labareda',
  'torrent': 'Torrente',
  'swarm': 'Enxame',
  'rock-head': 'Cabeça de Pedra',
  'drought': 'Seca',
  'arena-trap': 'Armadilha de Arena',
  'vital-spirit': 'Espírito Vital',
  'white-smoke': 'Fumaça Branca',
  'pure-power': 'Poder Puro',
  'shell-armor': 'Armadura de Casco',
  'air-lock': 'Trava de Ar',
  'tangled-feet': 'Pés Enrolados',
  'motor-drive': 'Motor Elétrico',
  'rivalry': 'Rivalidade',
  'steadfast': 'Firmeza',
  'snow-cloak': 'Manto de Neve',
  'gluttony': 'Gula',
  'anger-point': 'Ponto de Raiva',
  'unburden': 'Alívio de Peso',
  'heatproof': 'Resistente ao Calor',
  'simple': 'Simples',
  'dry-skin': 'Pele Seca',
  'download': 'Download',
  'iron-fist': 'Punho de Ferro',
  'poison-heal': 'Cura Venenosa',
  'adaptability': 'Adaptabilidade',
  'skill-link': 'Elo de Habilidade',
  'hydration': 'Hidratação',
  'solar-power': 'Energia Solar',
  'quick-feet': 'Pés Rápidos',
  'normalize': 'Normalizar',
  'sniper': 'Atirador de Elite',
  'magic-guard': 'Guarda Mágica',
  'no-guard': 'Sem Guarda',
  'stall': 'Retardar',
  'technician': 'Técnico',
  'leaf-guard': 'Guarda de Folhas',
  'klutz': 'Desajeitado',
  'mold-breaker': 'Quebra-Molde',
  'super-luck': 'Super Sorte',
  'aftermath': 'Rescaldo',
  'anticipation': 'Antecipação',
  'forewarn': 'Premonição',
  'unaware': 'Alheio',
  'tinted-lens': 'Lente Colorida',
  'filter': 'Filtro',
  'slow-start': 'Início Lento',
  'scrappy': 'Destemido',
  'storm-drain': 'Dreno de Tempestade',
  'ice-body': 'Corpo de Gelo',
  'solid-rock': 'Rocha Sólida',
  'snow-warning': 'Aviso de Neve',
  'honey-gather': 'Coleta de Mel',
  'frisk': 'Revista',
  'reckless': 'Imprudência',
  'multitype': 'Multitipo',
  'flower-gift': 'Presente de Flores',
  'bad-dreams': 'Pesadelos',
  'pickpocket': 'Batedor de Carteira',
  'sheer-force': 'Força Bruta',
  'contrary': 'Contrário',
  'unnerve': 'Desconcertar',
  'defiant': 'Desafiante',
  'defeatist': 'Derrotista',
  'cursed-body': 'Corpo Amaldiçoado',
  'healer': 'Curandeiro',
  'friend-guard': 'Guarda de Amigos',
  'weak-armor': 'Armadura Fraca',
  'heavy-metal': 'Metal Pesado',
  'light-metal': 'Metal Leve',
  'multiscale': 'Multiescamas',
  'toxic-boost': 'Impulso Tóxico',
  'flare-boost': 'Impulso de Chamas',
  'harvest': 'Colheita',
  'telepathy': 'Telepatia',
  'moody': 'Temperamental',
  'overcoat': 'Sobretudo',
  'poison-touch': 'Toque Venenoso',
  'regenerator': 'Regenerador',
  'big-pecks': 'Peitoral Forte',
  'sand-rush': 'Corrida de Areia',
  'wonder-skin': 'Pele Maravilhosa',
  'analytic': 'Analítico',
  'illusion': 'Ilusão',
  'imposter': 'Impostor',
  'infiltrator': 'Infiltrador',
  'mummy': 'Múmia',
  'moxie': 'Ousadia',
  'justified': 'Justiceiro',
  'rattled': 'Apavorado',
  'magic-bounce': 'Rebote Mágico',
  'sap-sipper': 'Sorvedor de Seiva',
  'prankster': 'Brincalhão',
  'sand-force': 'Força da Areia',
  'iron-barbs': 'Espinhos de Ferro',
  'zen-mode': 'Modo Zen',
  'victory-star': 'Estrela da Vitória',
  'turboblaze': 'Turbochama',
  'teravolt': 'Teravolt',
  'aroma-veil': 'Véu Aromático',
  'flower-veil': 'Véu de Flores',
  'cheek-pouch': 'Bolsa da Bochecha',
  'protean': 'Proteano',
  'fur-coat': 'Casaco de Pelos',
  'magician': 'Mágico',
  'bulletproof': 'À Prova de Balas',
  'competitive': 'Competitivo',
  'strong-jaw': 'Mandíbula Forte',
  'refrigerate': 'Refrigerar',
  'sweet-veil': 'Véu Doce',
  'stance-change': 'Mudança de Postura',
  'gale-wings': 'Asas de Vendaval',
  'mega-launcher': 'Mega Lançador',
  'grass-pelt': 'Pelagem de Grama',
  'symbiosis': 'Simbiose',
  'tough-claws': 'Garras Duras',
  'pixilate': 'Pixilar',
  'gooey': 'Viscoso',
  'aerilate': 'Aerilar',
  'parental-bond': 'Laço Parental',
  'dark-aura': 'Aura Sombria',
  'fairy-aura': 'Aura de Fada',
  'aura-break': 'Quebra de Aura',
  'primordial-sea': 'Mar Primordial',
  'desolate-land': 'Terra Desolada',
  'delta-stream': 'Corrente Delta',
  'stamina': 'Resistência',
  'wimp-out': 'Covardia',
  'emergency-exit': 'Saída de Emergência',
  'water-compaction': 'Compactação de Água',
  'merciless': 'Impiedoso',
  'shields-down': 'Escudos Abaixados',
  'stakeout': 'Tocaia',
  'water-bubble': 'Bolha de Água',
  'steelworker': 'Trabalhador do Aço',
  'berserk': 'Fúria',
  'slush-rush': 'Corrida na Neve',
  'long-reach': 'Longo Alcance',
  'liquid-voice': 'Voz Líquida',
  'triage': 'Triagem',
  'galvanize': 'Galvanizar',
  'surge-surfer': 'Surfista de Surto',
  'schooling': 'Cardume',
  'disguise': 'Disfarce',
  'battle-bond': 'Vínculo de Batalha',
  'power-construct': 'Construção de Poder',
  'corrosion': 'Corrosão',
  'comatose': 'Comatoso',
  'queenly-majesty': 'Majestade de Rainha',
  'innards-out': 'Entranhas para Fora',
  'dancer': 'Dançarino',
  'battery': 'Bateria',
  'fluffy': 'Fofura',
  'dazzling': 'Deslumbrante',
  'soul-heart': 'Coração de Alma',
  'tangling-hair': 'Cabelo Emaranhado',
  'receiver': 'Receptor',
  'power-of-alchemy': 'Poder da Alquimia',
  'beast-boost': 'Impulso Bestial',
  'rks-system': 'Sistema RKS',
  'electric-surge': 'Surto Elétrico',
  'psychic-surge': 'Surto Psíquico',
  'misty-surge': 'Surto Nebuloso',
  'grassy-surge': 'Surto de Grama',
  'full-metal-body': 'Corpo de Metal Total',
  'shadow-shield': 'Escudo Sombrio',
  'prism-armor': 'Armadura Prismática',
  'neuroforce': 'Neuroforça',
  'intrepid-sword': 'Espada Intrépida',
  'dauntless-shield': 'Escudo Destemido',
  'libero': 'Líbero',
  'ball-fetch': 'Buscar Bola',
  'cotton-down': 'Algodão',
  'propeller-tail': 'Cauda de Hélice',
  'mirror-armor': 'Armadura Espelhada',
  'gulp-missile': 'Míssil Engolido',
  'stalwart': 'Leal',
  'steam-engine': 'Máquina a Vapor',
  'punk-rock': 'Punk Rock',
  'sand-spit': 'Cuspe de Areia',
  'ice-scales': 'Escamas de Gelo',
  'ripen': 'Amadurecimento',
  'ice-face': 'Cara de Gelo',
  'power-spot': 'Ponto de Poder',
  'mimicry': 'Mimetismo',
  'screen-cleaner': 'Limpa-Telas',
  'steely-spirit': 'Espírito de Aço',
  'perish-body': 'Corpo da Perdição',
  'wandering-spirit': 'Espírito Errante',
  'gorilla-tactics': 'Tática de Gorila',
  'neutralizing-gas': 'Gás Neutralizante',
  'pastel-veil': 'Véu Pastel',
  'hunger-switch': 'Troca de Fome',
  'quick-draw': 'Saque Rápido',
  'unseen-fist': 'Punho Invisível',
  'curious-medicine': 'Remédio Curioso',
  'transistor': 'Transistor',
  'dragons-maw': 'Mandíbula do Dragão',
  'chilling-neigh': 'Relincho Gélido',
  'grim-neigh': 'Relincho Sombrio',
  'as-one-glastrier': 'Como Um (Glastrier)',
  'as-one-spectrier': 'Como Um (Spectrier)',
  'lingering-aroma': 'Aroma Persistente',
  'seed-sower': 'Semeador',
  'thermal-exchange': 'Troca Térmica',
  'anger-shell': 'Casco da Raiva',
  'purifying-salt': 'Sal Purificador',
  'well-baked-body': 'Corpo Bem Assado',
  'wind-rider': 'Cavaleiro do Vento',
  'guard-dog': 'Cão de Guarda',
  'rocky-payload': 'Carga Rochosa',
  'wind-power': 'Energia Eólica',
  'zero-to-hero': 'De Zero a Herói',
  'commander': 'Comandante',
  'electromorphosis': 'Eletromorfose',
  'protosynthesis': 'Protossíntese',
  'quark-drive': 'Impulso Quark',
  'good-as-gold': 'Bom como Ouro',
  'vessel-of-ruin': 'Vaso da Ruína',
  'sword-of-ruin': 'Espada da Ruína',
  'tablets-of-ruin': 'Tábuas da Ruína',
  'beads-of-ruin': 'Contas da Ruína',
  'orichalcum-pulse': 'Pulso de Oricalco',
  'hadron-engine': 'Motor de Hádrons',
  'opportunist': 'Oportunista',
  'cud-chew': 'Ruminação',
  'sharpness': 'Afiação',
  'supreme-overlord': 'Supremo Soberano',
  'costar': 'Co-estrela',
  'toxic-debris': 'Detritos Tóxicos',
  'armor-tail': 'Cauda Blindada',
  'earth-eater': 'Devorador de Terra',
  'mycelium-might': 'Poder do Micélio',
  'hospitality': 'Hospitalidade',
  'minds-eye': 'Olho da Mente',
  'mindseye': 'Olho da Mente',
  'embody-aspect-teal': 'Encarnar Aspecto (Turquesa)',
  'embody-aspect-wellspring': 'Encarnar Aspecto (Nascente)',
  'embody-aspect-hearthflame': 'Encarnar Aspecto (Lareira)',
  'embody-aspect-cornerstone': 'Encarnar Aspecto (Pedra Angular)',
  'toxic-chain': 'Corrente Tóxica',
  'supersweet-syrup': 'Xarope Supradoce',
  'tera-shift': 'Tera Mudança',
  'tera-shell': 'Tera Casco',
  'teraform-zero': 'Terraforma Zero',
  'poison-puppeteer': 'Titereiro Venenoso',
};

// Se a habilidade não estiver no dicionário, mostra o nome original com iniciais maiúsculas
const translateAbility = (name) => abilityNames[name] ||
  formatName(name).replace(/\b\w/g, (letter) => letter.toUpperCase());

const buildTypes = (data) => data.types
  .map((t) => `<span class="type type--${t.type.name}">${translateType(t.type.name)}</span>`)
  .join('');

const buildStats = (data) => data.stats
  .map((s) => `
    <li class="stat">
      <span class="stat__name">${translateStat(s.stat.name)}</span>
      <span class="stat__value">${s.base_stat}</span>
      <span class="stat__bar"><span style="width: ${Math.min(s.base_stat / 2, 100)}%"></span></span>
    </li>`)
  .join('');

const buildAbilities = (data) => data.abilities
  .map((a) => `<li>${translateAbility(a.ability.name)}${a.is_hidden ? ' <small>(oculta)</small>' : ''}</li>`)
  .join('');

const renderDetails = (data) => {
  details.style.display = 'block';
  details.innerHTML = `
    <div class="card__types">${buildTypes(data)}</div>
    <p class="card__info"><strong>Altura:</strong> ${data.height / 10} m</p>
    <p class="card__info"><strong>Peso:</strong> ${data.weight / 10} kg</p>
    <h4>Status</h4>
    <ul class="card__stats">${buildStats(data)}</ul>
    <h4>Habilidades</h4>
    <ul class="card__abilities">${buildAbilities(data)}</ul>
  `;
}

// ---------- LISTA DE TODOS OS POKÉMON ----------
const pokemonList = document.querySelector('.pokemon__list');
const listStatus = document.querySelector('.list__status');
const buttonMore = document.querySelector('.btn-more');
const typeFilter = document.querySelector('.type__filter');

const PAGE_SIZE = 24;
let totalPokemon = 0;
let listIds = [];      // ids dos pokémon que a lista deve mostrar (todos ou só de um tipo)
let listPosition = 0;  // quantos já foram carregados

const getIdFromUrl = (url) => Number(url.split('/').filter(Boolean).pop());

// Pega a quantidade total de pokémon da API
const fetchTotalPokemon = async () => {
  const APIResponse = await fetch('https://pokeapi.co/api/v2/pokemon-species?limit=1');

  if (APIResponse.status === 200) {
    const data = await APIResponse.json();
    return data.count;
  }
  return 0;
}

// Pega os nomes dos tipos e coloca no select
const loadTypes = async () => {
  const APIResponse = await fetch('https://pokeapi.co/api/v2/type');

  if (APIResponse.status === 200) {
    const data = await APIResponse.json();

    data.results
      .filter((t) => getIdFromUrl(t.url) < 10000 && t.name !== 'stellar')
      .forEach((t) => {
        const option = document.createElement('option');
        option.value = t.name;
        option.textContent = translateType(t.name);
        typeFilter.appendChild(option);
      });
  }
}

// Pega os ids de todos os pokémon de um tipo
const fetchIdsByType = async (type) => {
  const APIResponse = await fetch(`https://pokeapi.co/api/v2/type/${type}`);

  if (APIResponse.status === 200) {
    const data = await APIResponse.json();
    return data.pokemon
      .map((p) => getIdFromUrl(p.pokemon.url))
      .filter((id) => id <= totalPokemon) // ignora formas alternativas (ids acima de 10000)
      .sort((a, b) => a - b);
  }
  return [];
}

const createPokemonCard = (data) => {
  const image = data.sprites.other['official-artwork'].front_default || data.sprites.front_default;

  const card = document.createElement('article');
  card.classList.add('card');
  card.innerHTML = `
    <img class="card__image" src="${image}" alt="${data.name}" loading="lazy">
    <h3 class="card__title"><span>#${data.id}</span> ${data.name}</h3>
    <div class="card__types">${buildTypes(data)}</div>
    <p class="card__info"><strong>Altura:</strong> ${data.height / 10} m</p>
    <p class="card__info"><strong>Peso:</strong> ${data.weight / 10} kg</p>
    <h4>Status</h4>
    <ul class="card__stats">${buildStats(data)}</ul>
    <h4>Habilidades</h4>
    <ul class="card__abilities">${buildAbilities(data)}</ul>
  `;

  // Clicar no card mostra o pokémon na pokédex lá em cima
  card.addEventListener('click', () => {
    renderPokemon(data.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  return card;
}

const loadMorePokemon = async () => {
  buttonMore.disabled = true;
  typeFilter.disabled = true;
  listStatus.innerHTML = 'Carregando...';

  const ids = listIds.slice(listPosition, listPosition + PAGE_SIZE);
  const results = await Promise.all(ids.map((id) => fetchPokemon(id)));

  results.forEach((data) => {
    if (data) pokemonList.appendChild(createPokemonCard(data));
  });

  listPosition += ids.length;
  typeFilter.disabled = false;

  if (listIds.length === 0) {
    listStatus.innerHTML = 'Nenhum pokémon encontrado :c';
  } else {
    listStatus.innerHTML = `Exibindo ${pokemonList.children.length} de ${listIds.length}`;
  }

  if (listPosition >= listIds.length) {
    buttonMore.style.display = 'none';
  } else {
    buttonMore.style.display = '';
    buttonMore.disabled = false;
  }
}

// Monta a lista do zero (todos os pokémon ou só os do tipo escolhido)
const resetList = async () => {
  pokemonList.innerHTML = '';
  listPosition = 0;
  listStatus.innerHTML = 'Carregando...';
  buttonMore.style.display = 'none';
  typeFilter.disabled = true;

  if (!totalPokemon) {
    totalPokemon = await fetchTotalPokemon();
  }

  if (typeFilter.value) {
    listIds = await fetchIdsByType(typeFilter.value);
  } else {
    listIds = Array.from({ length: totalPokemon }, (_, i) => i + 1);
  }

  loadMorePokemon();
}

buttonMore.addEventListener('click', loadMorePokemon);
typeFilter.addEventListener('change', resetList);

renderPokemon(searchPokemon);
loadTypes();
resetList();
