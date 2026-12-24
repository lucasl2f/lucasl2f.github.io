import type { Dictionary } from "./en";

// Copy about Lucas avoids gendered words, and job titles stay in English
export const ptBr: Dictionary = {
    language: { code: "PT", switchTo: "Ler em português" },
    meta: {
        siteName: "Portfólio de Lucas Fonseca",
        description: "Boas-vindas ao portfólio de Lucas Fonseca",
        imageAlt: "Imagem padrão do portfólio",
        ogLocale: "pt_BR",
        homeDescription: "Desenvolvimento de jogos e software",
    },
    profileAlt: "Foto de Lucas Fonseca",
    skipToContent: "Pular para o conteúdo",
    header: {
        label: "Navegação principal",
        openMenu: "Abrir menu",
        closeMenu: "Fechar menu",
        toggleTheme: "Alternar modo escuro",
    },
    nav: {
        label: "Navegação principal",
        socialLinks: "Redes sociais",
        home: "Início",
        experience: "Experiência",
        projects: "Projetos",
        about: "Sobre mim",
        blog: "Blog",
    },
    footer: {
        label: "Rodapé do site",
        nav: "Navegação do rodapé",
        socialLinks: "Redes sociais",
        email: "Enviar e-mail",
        github: "Ver Lucas Fonseca no GitHub",
        linkedin: "Ver Lucas Fonseca no LinkedIn",
    },
    hero: {
        label: "Perfil profissional e apresentação",
        role: "Game & Software Developer",
        with: "com",
        years: "mais de 10 anos de experiência",
        passion: " e paixão por jogos, código e arte.",
        aboutLinkLabel: "Ver a página sobre mim",
        contact: "Fale comigo",
        aboutMe: "Sobre mim",
        beyondTheCode: "Além do código",
        techStack: { text: "", highlight: "Tecnologias" },
        hobbies: [
            "Parkour",
            "Bateria",
            "Café",
            "Música",
            "Filmes",
            "Jogos de tabuleiro",
        ],
    },
    about: {
        passion: " e paixão por código e arte.",
        heading: { text: "Sobre", highlight: "mim" },
    },
    experience: {
        heading: { text: "Experiência", highlight: "profissional" },
        label: "Experiência profissional",
        items: [
            {
                date: "Junho de 2026 - Atual",
                title: "Backend Developer",
                company: "Draiven",
                description:
                    "Desenvolvendo uma plataforma de negócios de ponta, movida por IA.",
            },
            {
                date: "Novembro de 2025",
                title: "Lançamento de Crafting Back Home",
                company: "Solo - Indie",
                description:
                    "Crafting Back Home é um pequeno jogo de criação de itens com viagem no tempo, em que você explora, coleta materiais e os combina até construir a peça final.",
            },
            {
                date: "Agosto de 2025",
                title: "Lançamento de Rocket Lander",
                company: "Solo - Indie",
                description:
                    "Rocket Lander foi meu primeiro projeto solo e o primeiro com Godot. É um desafio de habilidade em que você pilota um foguete tentando fazer o pouso perfeito.",
            },
            {
                date: "2022 - 2025",
                title: "Game Developer",
                company: "Bunch Inc.",
                description:
                    "Desenvolvimento em Unity com foco em jogos multiplayer usando Quantum. Lançamos várias experiências e jogos para jogar dentro do app Bunch.",
            },
            {
                date: "2021 - 2022",
                title: "UX Designer",
                company: "LuizaLabs",
                description:
                    "Prototipei experiências para melhorar softwares internos existentes e criar novos produtos.",
            },
            {
                date: "2018 - 2021",
                title: "Full Stack Engineer",
                company: "Stoq",
                description:
                    "Atuei em várias frentes para desenvolver novas soluções para o varejo, usando principalmente React, Python e Postgres, entre outras tecnologias.",
            },
            {
                date: "2015 - 2018",
                title: "Game Developer",
                company: "Grumpy Panda Studios",
                description:
                    "Programação de jogos em Grand Shooter, um shooter on-rails para dispositivos móveis que passou de 1,1 milhão de downloads no Google Play. Desenvolvi os principais sistemas de gameplay e criei ferramentas internas para agilizar a produção e melhorar a eficiência da equipe.",
            },
            {
                date: "2013 - 2015",
                title: "Estágio em Desenvolvimento de Jogos",
                company: "SEaD UFSCar",
                description:
                    "No estágio, desenvolvi e programei jogos sérios em Unity, com foco em experiências educativas e de treinamento.",
            },
        ],
    },
    projects: {
        heading: "Projetos",
        more: "Mais projetos",
        games: "Jogos",
        softwares: "Software",
        movies: "Filmes",
        kinds: {
            short: "Curta-metragem",
            videoclip: "Videoclipe",
            teaser: "Teaser",
        },
    },
    contact: {
        title: "Tem uma ideia de jogo?",
        subtitle: "Vamos tirar do papel.",
        button: "Fale comigo",
    },
    blog: {
        title: "Blog de jogos e projetos",
        description: "Um espaço para compartilhar meus projetos e ideias.",
        readMore: "Ler mais",
        viewAll: "Ver todos os posts...",
        previous: "Post anterior",
        next: "Próximo post",
        share: "Compartilhar",
        shareGroup: "Compartilhar nas redes sociais",
        shareOn: "Compartilhar no",
        by: "por",
        copied: "Copiado",
    },
    toc: "Índice",
    links: {
        itch: "Jogar no Itch.io",
        steam: "Ver na Steam",
        appStore: "Baixar no iOS",
        browser: "Jogar no navegador",
        windows: "Jogar no Windows",
        dailymotion: "Assistir no Dailymotion",
        genero: "Assistir no Genero",
        website: "Visitar o site",
    },
    playVideo: "Assistir",
    notFound: {
        heading: { text: "Página não", highlight: "encontrada" },
        message: "A página que você procura não existe.",
        back: "Voltar ao início",
    },
};
