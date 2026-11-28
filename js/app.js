/* =========================================================
   VIRALIZOU ANGOLA - CAMADA DE DADOS E SEGURANÇA ANTI-XSS
   ========================================================= */

const STORAGE_KEY = 'viralizou_angola_posts_v5';

const DEFAULT_POSTS = [
  {
    id: 'post-1',
    title: 'Reality Shows em Alta: O Momento que Dividiu Opiniões nas Redes Sociais Lusófonas',
    category: 'Reality Shows',
    highRpm: false,
    date: 'Hoje • 18:30',
    readTime: '3 min de leitura',
    image: 'assets/banner.png',
    excerpt: 'A discussão ao vivo gerou milhares de comentários em Angola, Brasil e Portugal. Entende tudo o que aconteceu nos bastidores.',
    content: `O episódio desta semana deixou os espectadores colados ao ecrã e dominou os assuntos mais comentados em Luanda, Lisboa e Rio de Janeiro. Durante a dinâmica ao vivo, declarações inesperadas mudaram completamente o rumo do jogo.\n\nNas redes sociais, os fãs dividiram-se entre apoiar a postura frontal dos participantes e criticar a estratégia adotada pela produção.[CONTINUA]\n\nNa segunda parte do programa, a produção revelou imagens inéditas que esclareceram o mal-entendido e provocaram pedidos de desculpas em direto. Acompanhe os próximos cortes oficiais no nosso canal do YouTube @ViralizouAngolaA para não perder nenhum detalhe.`,
    youtubeUrl: 'https://www.youtube.com/@ViralizouAngolaA'
  },
  {
    id: 'post-2',
    title: '5 Aplicativos Gratuitos para Editar Vídeos Virais no Telemóvel com Qualidade Profissional',
    category: 'Tecnologia & Apps',
    highRpm: true,
    date: 'Ontem • 16:00',
    readTime: '4 min de leitura',
    image: 'assets/logo.png',
    excerpt: 'Descobre as ferramentas mais usadas por criadores de conteúdo em língua portuguesa para cortar, legendar e viralizar vídeos.',
    content: `Criar conteúdo dinâmico para o YouTube, TikTok e Facebook já não exige um computador caro. Hoje, com apenas um smartphone, é possível aplicar cortes rápidos, legendas automáticas e efeitos sonoros de alto impacto.\n\nEntre os destaques estão editores móveis com suporte a camadas (Picture-in-Picture), remoção de fundo e exportação em 60fps sem perda de nitidez.[CONTINUA]\n\nDica extra para aumentar a retenção: utiliza legendas grandes nos primeiros 3 segundos e publica nos horários de maior audiência entre Angola, Brasil e Portugal (das 15h00 às 22h00, horário de Luanda).`,
    youtubeUrl: 'https://www.youtube.com/@ViralizouAngolaA'
  },
  {
    id: 'post-3',
    title: 'Trabalho Remoto em Português: Plataformas Internacionais que Contratam Profissionais Lusófonos',
    category: 'Trabalho Remoto & Finanças',
    highRpm: true,
    date: '26 Nov • 19:15',
    readTime: '5 min de leitura',
    image: 'assets/banner.png',
    excerpt: 'Empresas globais procuram talentos que falam português para suporte digital, edição de vídeo, gestão de redes e programação.',
    content: `O mercado de trabalho digital expandiu-se fortemente nos países de língua portuguesa. Empresas europeias e americanas procuram profissionais capazes de atender clientes em português com flexibilidade de horário.\n\nÁreas como atendimento ao cliente, moderação de comunidades, design de miniaturas e desenvolvimento web lideram as vagas remotas.[CONTINUA]\n\nPara te destacares, prepara um portfólio digital simples, mantém o teu perfil profissional atualizado e candidata-te diretamente nos portais oficiais das empresas.`,
    youtubeUrl: ''
  },
  {
    id: 'post-4',
    title: 'Entrevista Exclusiva: Bastidores da Música Urbana e do Entretenimento Digital',
    category: 'Entrevistas',
    highRpm: false,
    date: '25 Nov • 20:00',
    readTime: '3 min de leitura',
    image: 'assets/logo.png',
    excerpt: 'Uma conversa aberta sobre carreira, superação e como as plataformas digitais impulsionam novos talentos para o mundo.',
    content: `Numa conversa descontraída, os convidados revelaram como começaram a gravar de forma independente e como o apoio do público nas redes sociais transformou as suas carreiras.\n\nO impacto das plataformas de vídeo curto permitiu que artistas e comunicadores chegassem rapidamente a audiências em vários continentes.[CONTINUA]\n\nVê a entrevista completa e os melhores momentos comentados no canal oficial Viralizou Angola.`,
    youtubeUrl: 'https://www.youtube.com/@ViralizouAngolaA'
  },
  {
    id: 'post-5',
    title: 'Polémica da Semana: Comunicado Oficial Esclarece Rumores nas Redes Sociais',
    category: 'Polémicas',
    highRpm: false,
    date: '24 Nov • 17:40',
    readTime: '3 min de leitura',
    image: 'assets/banner.png',
    excerpt: 'Após dias de especulação e vídeos fora de contexto, a assessoria divulgou uma nota oficial esclarecendo todos os factos.',
    content: `Depois de vários trechos editados circularem sem contexto pelas redes sociais, a equipa envolvida decidiu pronunciar-se oficialmente para pôr fim aos boatos.\n\nNo comunicado, foram apresentados os esclarecimentos cronológicos sobre o ocorrido.[CONTINUA]\n\nA reação do público foi imediata, gerando debates construtivos sobre a importância de verificar informações antes de partilhar.`,
    youtubeUrl: ''
  },
  {
    id: 'post-6',
    title: 'Como Proteger as Tuas Contas Digitais e Evitar Golpes no WhatsApp e Redes Sociais',
    category: 'Tutoriais Digitais',
    highRpm: true,
    date: '23 Nov • 15:30',
    readTime: '4 min de leitura',
    image: 'assets/logo.png',
    excerpt: 'Guia prático passo a passo para ativar a verificação em duas etapas e blindar os teus perfis contra invasões.',
    content: `A segurança digital tornou-se indispensável para criadores de conteúdo, empreendedores e utilizadores comuns. Ativar a autenticação em dois fatores (2FA) bloqueia mais de 99% das tentativas de acesso não autorizado.\n\nNunca partilhes códigos recebidos por SMS ou e-mail, mesmo que o pedido pareça vir de um contacto conhecido.[CONTINUA]\n\nRevê também os dispositivos conectados nas definições de segurança do teu e-mail, YouTube e Facebook regularmente.`,
    youtubeUrl: ''
  }
];

function escapeHtml(str) {
  if (typeof str !== 'string') return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeImageUrl(url) {
  if (typeof url !== 'string' || !url.trim()) return 'assets/banner.png';
  const clean = url.trim();
  if (clean.startsWith('assets/')) return clean;
  if (/^https?:\/\//i.test(clean)) return clean;
  if (/^data:image\/(png|jpeg|jpg|webp|gif);base64,[a-z0-9+/=]+$/i.test(clean)) return clean;
  return 'assets/banner.png';
}

function sanitizeExternalUrl(url) {
  if (typeof url !== 'string' || !url.trim()) return '';
  const clean = url.trim();
  return /^https:\/\//i.test(clean) ? clean : '';
}

function isFirebaseActive() {
  return Boolean(window.VA_BACKEND_CONFIG && window.VA_BACKEND_CONFIG.enabled && window.firebase);
}

function initFirebaseIfNeeded() {
  if (isFirebaseActive() && !firebase.apps.length) {
    firebase.initializeApp(window.VA_BACKEND_CONFIG.firebaseConfig);
  }
}

async function fetchPostsAsync() {
  if (isFirebaseActive()) {
    initFirebaseIfNeeded();
    try {
      const db = firebase.firestore();
      const snap = await db.collection('noticias').orderBy('createdAt', 'desc').get();
      if (!snap.empty) {
        return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      }
    } catch (e) {
      console.warn('Erro ao ler Firestore, a usar fallback local:', e);
    }
  }
  return getPosts();
}

function getPosts() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_POSTS));
    return DEFAULT_POSTS;
  }
  try {
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : DEFAULT_POSTS;
  } catch (e) {
    return DEFAULT_POSTS;
  }
}

function savePosts(posts) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
}

async function renderNewsGrid(containerId, options = {}) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const {
    category = 'Todas',
    search = '',
    limit = null
  } = options;

  let posts = await fetchPostsAsync();

  if (category && category !== 'Todas') {
    posts = posts.filter(p => p.category.toLowerCase() === category.toLowerCase());
  }

  if (search && search.trim() !== '') {
    const q = search.toLowerCase();
    posts = posts.filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.excerpt.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  }

  if (limit) {
    posts = posts.slice(0, limit);
  }

  if (posts.length === 0) {
    container.innerHTML = `<p style="color: var(--text-muted); grid-column: 1/-1; text-align: center; padding: 32px;">Nenhuma notícia encontrada para este filtro.</p>`;
    return;
  }

  container.innerHTML = posts.map(post => {
    const safeImg = sanitizeImageUrl(post.image);
    return `
      <article class="news-card">
        <a href="artigo.html?id=${encodeURIComponent(post.id)}" class="card-thumb">
          <img src="${escapeHtml(safeImg)}" alt="${escapeHtml(post.title)}" loading="lazy" onerror="this.src='assets/banner.png'">
          <span class="card-badge ${post.highRpm ? 'high-rpm' : ''}">${escapeHtml(post.category)}</span>
        </a>
        <div class="card-body">
          <div class="card-meta">
            <span>${escapeHtml(post.date)}</span>
            <span>${escapeHtml(post.readTime || '3 min')}</span>
          </div>
          <h3 class="card-title">
            <a href="artigo.html?id=${encodeURIComponent(post.id)}">${escapeHtml(post.title)}</a>
          </h3>
          <p class="card-excerpt">${escapeHtml(post.excerpt)}</p>
          <div class="card-footer">
            <a href="artigo.html?id=${encodeURIComponent(post.id)}" class="read-more">Ler notícia completa →</a>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }
});
