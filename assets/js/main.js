/**
 * Descubra SC — Portal de Turismo de Santa Catarina
 * Interatividade dos modais, validação de formulário e dados dos destinos.
 */

const DESTINOS_DATA = {
  "praia-do-rosa": {
    nome: "Praia do Rosa",
    cidade: "Imbituba",
    tipo: "Praia",
    nota: "9,5",
    imagem: "assets/img/praia-do-rosa.jpg",
    imagemAlt: "Praia do Rosa com restinga verde e ondas do mar em Imbituba",
    historia:
      "Originalmente uma pacata vila de pescadores artesanais descoberta por surfistas na década de 1970, a Praia do Rosa consolidou-se internacionalmente pelo equilíbrio entre preservação ambiental e charme rústico. A baía em formato de meia-lua integra a lista das Baías Mais Belas do Mundo.",
    melhorEpoca:
      "Entre dezembro e março para aproveitar o verão e o banho de mar; entre julho e novembro para observar as baleias-francas que buscam as águas calmas da enseada.",
    atracoes: [
      "Observação de baleias-francas na costa",
      "Trilha ecológica para a Praia Vermelha e Praia do Luz",
      "Surf no Canto Norte e stand-up paddle na Lagoa do Meio",
      "Gastronomia autoral e centrinho com pousadas boutique"
    ],
    valorEntrada: "Acesso gratuito às praias; trilhas e passeios guiados variam de R$ 40 a R$ 150."
  },
  "beto-carrero": {
    nome: "Beto Carrero World",
    cidade: "Penha",
    tipo: "Parque Temático",
    nota: "9,6",
    imagem: "assets/img/beto-carrero.jpg",
    imagemAlt: "Castelo das Nações na entrada do Beto Carrero World em Penha",
    historia:
      "Inaugurado em 1991 pelo empresário e artista João Batista Sérgio Murad, o parque nasceu com a proposta de unir entretenimento familiar, espetáculos ao vivo e atrações radicais no litoral norte catarinense, tornando-se o maior parque temático da América Latina.",
    melhorEpoca:
      "De março a junho e de agosto a novembro, quando o clima é ameno e as filas são menores; dezembro a fevereiro e julho oferecem programação ampliada de férias.",
    atracoes: [
      "Montanhas-russas radicais como FireWhip e Star Mountain",
      "Área temática Nerf Mania e Hot Wheels Epic Show",
      "Espetáculos teatrais e shows acrobáticos diários",
      "Ilha dos Piratas e áreas infantis temáticas"
    ],
    valorEntrada: "Passaporte diário médio entre R$ 130 e R$ 260 (varia conforme temporada e compra antecipada)."
  },
  "serra-rio-do-rastro": {
    nome: "Serra do Rio do Rastro",
    cidade: "Lauro Müller / Bom Jardim da Serra",
    tipo: "Serra / Mirante",
    nota: "9,7",
    imagem: "assets/img/serra-rio-do-rastro.jpg",
    imagemAlt: "Curvas sinuosas da Serra do Rio do Rastro entre montanhas verdes e neblina",
    historia:
      "A rodovia SC-390 atravessa um dos trechos mais impressionantes da Serra Geral, ligando o litoral sul ao planalto serrano. Ao longo de cerca de 12 quilômetros e mais de 280 curvas fechadas, a antiga rota de tropeiros transformou-se em um ícone do ecoturismo e do mototurismo brasileiro.",
    melhorEpoca:
      "Entre maio e agosto para vivenciar o frio intenso, geadas e eventual neve; entre setembro e novembro para dias mais limpos e excelente visibilidade no mirante.",
    atracoes: [
      "Mirante da Serra do Rio do Rastro a 1.421 metros de altitude",
      "Subida panorâmica pela rodovia SC-390",
      "Cânion da Ronda e Parque Eólico de Bom Jardim da Serra",
      "Café colonial e gastronomia típica serrana"
    ],
    valorEntrada: "Trânsito pela rodovia e acesso ao mirante principal gratuitos; parques privados próximos cobram de R$ 30 a R$ 80."
  },
  "balneario-camboriu": {
    nome: "Balneário Camboriú",
    cidade: "Balneário Camboriú",
    tipo: "Praia / Urbano",
    nota: "9,4",
    imagem: "assets/img/balneario-camboriu.jpg",
    imagemAlt: "Vista panorâmica de Balneário Camboriú a partir do Morro do Careca",
    historia:
      "Emancipada em 1964, a antiga área de pescadores passou por rápido desenvolvimento urbano e turístico, recebendo o apelido de 'Dubai Brasileira'. Hoje combina orla alargada, infraestrutura moderna de lazer, vida noturna intensa e praias preservadas na Rodovia Interpraias.",
    melhorEpoca:
      "De novembro a abril para curtir o verão e os passeios marítimos; fora da alta temporada oferece ótima rede hoteleira com tarifas mais acessíveis.",
    atracoes: [
      "Parque Unipraias com bondinhos aéreos até Laranjeiras",
      "Roda-gigante FG Big Wheel no Pontal Norte",
      "Passeio pela orla da Praia Central e Molhe da Barra Sul",
      "Roteiro pela Rodovia Interpraias (Estaleiro, Estaleirinho e Taquaras)"
    ],
    valorEntrada: "Praias gratuitas; bondinhos do Parque Unipraias a partir de R$ 70 e Big Wheel em torno de R$ 68."
  },
  "ilha-do-campeche": {
    nome: "Ilha do Campeche",
    cidade: "Florianópolis",
    tipo: "Praia / Ilha",
    nota: "9,6",
    imagem: "assets/img/ilha-campeche.jpg",
    imagemAlt: "Águas cristalinas e areia clara da Ilha do Campeche em Florianópolis",
    historia:
      "Tombada pelo IPHAN como Patrimônio Arqueológico e Paisagístico Nacional, a Ilha do Campeche guarda a maior concentração de inscrições rupestres do litoral catarinense, além de vestígios de antigos povos sambaquieiros que habitaram a região há milhares de anos.",
    melhorEpoca:
      "De dezembro a abril, quando a água do mar está mais aquecida e translúcida, favorecendo a visibilidade para mergulho de superfície.",
    atracoes: [
      "Praia da Enseada com águas calmas em tom azul-turquesa",
      "Trilhas guiadas aos sítios arqueológicos com gravuras rupestres",
      "Flutuação com snorkel para observação de peixes costeiros",
      "Mirantes naturais voltados para o oceano Atlântico"
    ],
    valorEntrada: "Travessia de barco entre R$ 150 e R$ 250 (conforme ponto de embarque); trilhas monitoradas de R$ 35 a R$ 50."
  },
  "morro-da-igreja": {
    nome: "Morro da Igreja e Pedra Furada",
    cidade: "Urubici",
    tipo: "Serra / Ecoturismo",
    nota: "9,4",
    imagem: "assets/img/urubici-morro-igreja.jpg",
    imagemAlt: "Formação rochosa da Pedra Furada vista do Morro da Igreja em Urubici",
    historia:
      "Localizado dentro do Parque Nacional de São Joaquim, a 1.822 metros de altitude, o Morro da Igreja é o ponto habitado mais alto da Região Sul do Brasil, onde foi registrada a menor temperatura oficial do país (-17,8 °C em 1996). Sua paisagem abriga a emblemática Pedra Furada.",
    melhorEpoca:
      "De maio a agosto para quem busca temperaturas negativas e paisagens de inverno; de setembro a março para trilhas com menor incidência de neblina densa.",
    atracoes: [
      "Mirante panorâmico da Pedra Furada",
      "Cascata Véu de Noiva e Serra do Corvo Branco nas proximidades",
      "Observação de campos de altitude e floresta de araucárias",
      "Trilhas ecológicas dentro do Parque Nacional de São Joaquim"
    ],
    valorEntrada: "Acesso ao mirante gratuito mediante agendamento prévio gratuito no sistema do ICMBio."
  },
  "vila-germanica": {
    nome: "Parque Vila Germânica",
    cidade: "Blumenau",
    tipo: "Cultura / Gastronomia",
    nota: "9,2",
    imagem: "assets/img/blumenau-vila-germanica.jpg",
    imagemAlt: "Arquitetura enxaimel florida no Parque Vila Germânica em Blumenau",
    historia:
      "Inspirado nas vilas tradicionais da Alemanha, o complexo foi criado para preservar a herança dos imigrantes europeus que fundaram Blumenau em 1850. Seus pavilhões em estilo enxaimel recebem anualmente a maior festa germânica das Américas: a Oktoberfest Blumenau.",
    melhorEpoca:
      "Outubro durante a Oktoberfest, novembro e dezembro para o Natal em Blumenau, ou ao longo de todo o ano para turismo cultural e gastronômico.",
    atracoes: [
      "Arquitetura enxaimel no Empório Vila Germânica",
      "Cervejarias artesanais e gastronomia típica (marreco recheado e eisbein)",
      "Programação cultural da Oktoberfest e Sommerfest",
      "Feiras temáticas, lojas de artesanato e museus da região"
    ],
    valorEntrada: "Entrada gratuita no Empório Vila Germânica durante o ano; ingressos na Oktoberfest variam de R$ 24 a R$ 70."
  },
  "bombinhas-sepultura": {
    nome: "Bombinhas (Praia da Sepultura)",
    cidade: "Bombinhas",
    tipo: "Praia / Mergulho",
    nota: "9,5",
    imagem: "assets/img/bombinhas-sepultura.jpg",
    imagemAlt: "Vista panorâmica da península de Bombinhas a partir do Morro do Macaco",
    historia:
      "Conhecida como a Capital do Mergulho Ecológico no Brasil, Bombinhas preserva enseadas protegidas por costões rochosos de Mata Atlântica. A Praia da Sepultura recebeu esse nome no século XIX devido a relatos históricos locais e hoje encanta pela tranquilidade de suas águas.",
    melhorEpoca:
      "De novembro a abril, período em que o mar apresenta excelente visibilidade para mergulho livre e temperaturas agradáveis.",
    atracoes: [
      "Snorkeling em águas cristalinas junto aos costões rochosos",
      "Trilha ecológica pela Ponta da Sepultura e Piscina Natural",
      "Mirante Eco 360° no Morro do Macaco",
      "Passeios de mergulho autônomo rumo à Reserva do Arvoredo"
    ],
    valorEntrada: "Acesso gratuito à praia; cobrança da Taxa de Preservação Ambiental (TPA) municipal entre novembro e abril (média R$ 38 para carros)."
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.querySelector(".navbar-sc");
  const destinoModalEl = document.getElementById("destinoModal");
  const contatoModalEl = document.getElementById("contatoModal");
  const contatoForm = document.getElementById("contatoForm");
  const toastEl = document.getElementById("contatoToast");
  const toastDestinoSpan = document.getElementById("toastDestino");

  // Efeito sutil de sombra na navbar ao rolar a página
  const toggleNavbarShadow = () => {
    if (!navbar) return;
    navbar.classList.toggle("scrolled", window.scrollY > 24);
  };
  toggleNavbarShadow();
  window.addEventListener("scroll", toggleNavbarShadow, { passive: true });

  // Destaca o link ativo da navbar conforme a seção visível na tela
  const navLinks = document.querySelectorAll(".navbar-sc .nav-link[href^='#']");
  const observedSections = Array.from(navLinks)
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && observedSections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const activeId = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === activeId);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    observedSections.forEach((sec) => sectionObserver.observe(sec));
  }

  // Fecha o menu mobile automaticamente ao clicar em um link de navegação
  const navCollapseEl = document.getElementById("navbarPortal");
  if (navCollapseEl) {
    navCollapseEl.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        if (window.innerWidth < 992) {
          const bsCollapse = bootstrap.Collapse.getInstance(navCollapseEl);
          if (bsCollapse) bsCollapse.hide();
        }
      });
    });
  }

  // Preenchimento dinâmico do Modal de Informações ("Saiba Mais")
  if (destinoModalEl) {
    destinoModalEl.addEventListener("show.bs.modal", (event) => {
      const triggerButton = event.relatedTarget;
      if (!triggerButton) return;

      const destinoId = triggerButton.getAttribute("data-destino-id");
      const info = DESTINOS_DATA[destinoId];
      if (!info) return;

      document.getElementById("destinoModalLabel").textContent = info.nome;
      document.getElementById("modalDestinoCidade").textContent = `${info.cidade} • ${info.tipo}`;
      document.getElementById("modalDestinoNota").textContent = info.nota;

      const modalImg = document.getElementById("modalDestinoImg");
      modalImg.src = info.imagem;
      modalImg.alt = info.imagemAlt;

      document.getElementById("modalDestinoHistoria").textContent = info.historia;
      document.getElementById("modalDestinoEpoca").textContent = info.melhorEpoca;
      document.getElementById("modalDestinoEntrada").textContent = info.valorEntrada;

      const atracoesList = document.getElementById("modalDestinoAtracoes");
      atracoesList.innerHTML = "";
      info.atracoes.forEach((item) => {
        const li = document.createElement("li");
        li.className = "mb-1";
        li.textContent = item;
        atracoesList.appendChild(li);
      });

      // Atualiza o botão de solicitar informações dentro do modal para pré-selecionar o destino
      const modalSolicitarBtn = document.getElementById("modalSolicitarDestinoBtn");
      if (modalSolicitarBtn) {
        modalSolicitarBtn.setAttribute("data-destino-nome", info.nome);
      }
    });
  }

  // Pré-seleciona o destino no Modal de Contato quando aberto a partir do Modal de Detalhes
  if (contatoModalEl) {
    contatoModalEl.addEventListener("show.bs.modal", (event) => {
      const triggerButton = event.relatedTarget;
      const selectDestino = document.getElementById("contatoDestino");
      if (!triggerButton || !selectDestino) return;

      const destinoNome = triggerButton.getAttribute("data-destino-nome");
      if (destinoNome) {
        const matchOption = Array.from(selectDestino.options).find(
          (opt) => opt.value === destinoNome
        );
        if (matchOption) {
          selectDestino.value = destinoNome;
        }
      }
    });

    contatoModalEl.addEventListener("hidden.bs.modal", () => {
      if (contatoForm) {
        contatoForm.classList.remove("was-validated");
      }
    });
  }

  // Máscara simples para telefone brasileiro
  const telefoneInput = document.getElementById("contatoTelefone");
  if (telefoneInput) {
    telefoneInput.addEventListener("input", (e) => {
      const digits = e.target.value.replace(/\D/g, "").slice(0, 11);
      if (digits.length <= 2) {
        e.target.value = digits;
      } else if (digits.length <= 7) {
        e.target.value = `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
      } else if (digits.length <= 10) {
        e.target.value = `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
      } else {
        e.target.value = `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
      }
    });
  }

  // Validação Bootstrap e feedback do formulário de contato
  if (contatoForm) {
    contatoForm.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (!contatoForm.checkValidity()) {
        contatoForm.classList.add("was-validated");
        return;
      }

      const destinoEscolhido =
        document.getElementById("contatoDestino").value || "Santa Catarina";

      const modalInstance = bootstrap.Modal.getInstance(contatoModalEl);
      if (modalInstance) modalInstance.hide();

      contatoForm.reset();
      contatoForm.classList.remove("was-validated");

      if (toastDestinoSpan) {
        toastDestinoSpan.textContent = destinoEscolhido;
      }
      if (toastEl) {
        const toast = new bootstrap.Toast(toastEl, { delay: 5000 });
        toast.show();
      }
    });
  }
});
