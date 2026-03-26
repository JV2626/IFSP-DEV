let chartInstancia = null;
let pomoTempoRestante = 25 * 60; 
let pomoIntervalo = null;
let pomoRodando = false;

// ==========================================
// BANCO DE DADOS: MAPA DO CURSO IFSP
// ==========================================
const dbSemestres = {
    "1": [ 
        { dia: "Matemática", class: "default", label: "Exatas", title: "Fundamentos de Matemática Elementar", desc: "Bases essenciais para desenvolver raciocínio lógico avançado." },
        { dia: "Marketing", class: "simulation", label: "Negócios", title: "Marketing Digital", desc: "Estratégias de presença online, métricas e vendas na internet." },
        { dia: "Português", class: "default", label: "Linguagens", title: "Português Instrumental", desc: "Comunicação assertiva e interpretação de textos técnicos." },
        { dia: "Inglês", class: "default", label: "Linguagens", title: "Inglês Instrumental", desc: "Foco total na leitura de documentações e jargões da área de TI." },
        { dia: "Tecnologia", class: "default", label: "Humanas", title: "Tecnologia e Sociedade", desc: "Impactos éticos e sociais do desenvolvimento tecnológico moderno." },
        { dia: "Lógica", class: "highlight", label: "Programação", title: "Lógica e Algoritmos", desc: "Base da programação. Teste de mesa e Portugol com Guanabara.", 
          links: [
            {name: "Curso Algoritmos (Guanabara)", url: "https://www.youtube.com/playlist?list=PLHz_AreHm4dmSj0MHol_aoNYCSGFqvfXV", color: "bg-js"},
            {name: "Abrir VisuAlg Web", url: "https://portugol.dev/", color: "bg-red"}, // Botão direto para o VisuAlg!
            {name: "Abrir FlowAlgoritm Web", url: "https://portugol.dev/", color: "bg-red"} // Botão direto para o VisuAlg!

          ] 
        },
        { dia: "Hardware", class: "default", label: "Arq. Comp", title: "Arquitetura de Computadores", desc: "Como a máquina processa os dados físicos e lógicos." }
    ],
    "2": [ 
        { dia: "JavaScript", class: "highlight", label: "Web 1 Prática", title: "Interatividade DOM", desc: "Manipulação de tela e eventos em Vanilla JS.", links: [{name: "Curso JavaScript (Guanabara)", url: "https://www.youtube.com/playlist?list=PLHz_AreHm4dlsK3Nr9GVvXCbpQyHQl1o1", color: "bg-js"}] }, 
        { dia: "SQL", class: "simulation", label: "BD 1", title: "Banco de Dados", desc: "Modelagem Relacional, SELECT, JOINs.", links: [{name: "Curso MySQL (Guanabara)", url: "https://www.youtube.com/playlist?list=PLHz_AreHm4dkBs-795Dsgvau_ekxg8g1r", color: "bg-blue"}] }, 
        { dia: "Linux", class: "default", label: "SO", title: "Sistemas Operacionais", desc: "Comandos de terminal e gestão de processos." },
        { dia: "Python", class: "highlight", label: "Back-End", title: "Linguagem de Programação I", desc: "Hora de aplicar a lógica no Python 3. Essencial!", links: [{name: "Curso Python 3 (Guanabara)", url: "https://www.youtube.com/playlist?list=PLHz_AreHm4dlKP6QQCekuIPky1C1tcGj4", color: "bg-blue"}] } 
    ],
    "3": [ 
        { dia: "Java/C#", class: "highlight", label: "POO", title: "Orientação a Objetos", desc: "Classes, Herança, Polimorfismo." }, 
        { dia: "Node/PHP", class: "simulation", label: "Web 2", title: "Back-End Inicial", desc: "Criação do servidor, rotas e conexão com BD." }, 
        { dia: "Lógica Avançada", class: "default", label: "Estruturas", title: "Estrutura de Dados", desc: "Pilhas, filas, listas e árvores." },
        { dia: "Servidores", class: "default", label: "Infra", title: "Admin. Redes", desc: "Configuração de ambiente para deploy." } 
    ],
    "4": [ 
        { dia: "React/Vue", class: "highlight", label: "Web 3", title: "Frameworks Front", desc: "Componentização e estados (SPA)." }, 
        { dia: "MongoDB", class: "simulation", label: "BD 2", title: "Bancos NoSQL", desc: "Armazenamento orientado a documentos." }, 
        { dia: "Scrum", class: "default", label: "Engenharia", title: "Eng. Software 1", desc: "Metodologias Ágeis e Requisitos." },
        { dia: "UI/UX", class: "default", label: "Design", title: "Interação Humano-Comp", desc: "Prototipagem no Figma e usabilidade." } 
    ],
    "5": [ 
        { dia: "React Native", class: "highlight", label: "Mobile", title: "Sistemas Móveis", desc: "Desenvolvimento de Apps para Android/iOS." }, 
        { dia: "Python AI", class: "simulation", label: "IA", title: "Machine Learning", desc: "Treinamento de padrões e IA básica." }, 
        { dia: "AWS/GCP", class: "default", label: "Nuvem", title: "Computação em Nuvem", desc: "Hospedagem elástica, Docker e escalabilidade." },
        { dia: "Padrões", class: "default", label: "Engenharia", title: "Eng. Software 2", desc: "Design Patterns e arquitetura limpa." } 
    ],
    "6": [ 
        { dia: "C/C++", class: "highlight", label: "IoT", title: "Internet das Coisas", desc: "Integração de hardware (placas) com a internet." }, 
        { dia: "Criptografia", class: "simulation", label: "Segurança", title: "Segurança de Redes", desc: "Proteção de APIs, Tokens JWT, SSL." }, 
        { dia: "TCC", class: "highlight", label: "Projeto Web", title: "Desenvolvimento Final", desc: "Integração Full-Stack do teu TCC." } 
    ]
};

// ==========================================
// BANCO DE DADOS: ACADEMIA DEV (CANAIS YOUTUBE)
// ==========================================
const dbCanais = [
    { nome: "Playlist de JavaScript", tech: "Aprofundando no JS", link: "https://tinyurl.com/playlist-js", desc: "Playlist complementar focada exclusivamente em JavaScript." },
    { nome: "Curso em Vídeo (Guanabara)", tech: "A Base Absoluta (HTML, CSS, JS, Python)", link: "https://www.youtube.com/c/CursoemV%C3%ADdeo", desc: "A melhor didática para quem está a começar. Se não entenderes a base na faculdade, o Guanabara salva-te." },
    { nome: "Filipe Deschamps", tech: "Mindset Dev & Arquitetura", link: "https://www.youtube.com/c/FilipeDeschamps", desc: "Não ensina a digitar código, mas ensina a PENSAR como um programador e entender o mercado." },
    { nome: "Rocketseat", tech: "Web Avançado (React, Node)", link: "https://www.youtube.com/c/RocketSeat", desc: "Perfeito para os semestres 3 e 4. Foco direto nas tecnologias que o mercado mais contrata." },
    { nome: "Brincando com Ideias", tech: "IoT (Arduino & ESP32)", link: "https://www.youtube.com/c/BrincandocomIdeias", desc: "Canal obrigatório para o semestre 6! Ensina passo a passo a criar automações e usar sensores." }
];

// ==========================================
// BANCO DE DADOS: COFRE DE SNIPPETS + RAIO X
// ==========================================
const dbSnippets = [
    {
        id: "js_fetch",
        lang: "JavaScript API",
        icon: "ph-file-js",
        title: "Consumo de API com Fetch (Async/Await)",
        desc: "A forma mais moderna de fazer o teu site conversar com o Back-End ou bases de dados externas.",
        codigo: `async function buscarDadosDaAPI() {\n    try {\n        const resposta = await fetch('https://api.exemplo.com/dados');\n        \n        if (!resposta.ok) {\n            throw new Error('Erro na requisição: ' + resposta.status);\n        }\n        \n        const dados = await resposta.json();\n        console.log("Dados recebidos:", dados);\n        \n    } catch (erro) {\n        console.error("Falha ao buscar:", erro);\n    }\n}\n\nbuscarDadosDaAPI();`,
        xray: `
            <ul class="xray-list">
                <li><strong>async / await:</strong> Na programação, algumas coisas demoram (como pedir dados a um servidor). Estas palavras fazem o código "esperar" pela resposta antes de continuar, evitando bugs de dados vazios.</li>
                <li><strong>fetch('url'):</strong> É o comando nativo do JS que viaja até à morada web que indicaste e traz o que estiver lá.</li>
                <li><strong>try / catch:</strong> É o teu colete salva-vidas. Tenta executar o bloco <code>try</code>. Se o servidor estiver em baixo ou a internet cair, em vez do site crachar de vez, ele foge para o <code>catch</code> e exibe o erro em segurança.</li>
                <li><strong>resposta.json():</strong> O servidor não fala em Javascript puro. Ele manda dados em texto (JSON). Esta linha traduz esse texto novamente para objetos manipuláveis.</li>
            </ul>
        `
    },
    {
        id: "python_flask",
        lang: "Python Flask",
        icon: "ph-snake",
        title: "Criar uma API de Chatbot Básica",
        desc: "Uma estrutura muito leve em Python para criares uma API capaz de receber e enviar mensagens (útil para atendimento automatizado).",
        codigo: `from flask import Flask, jsonify, request\n\napp = Flask(__name__)\n\n@app.route('/atendimento', methods=['POST'])\ndef chatbot_responder():\n    dados = request.get_json()\n    mensagem_cliente = dados.get('mensagem', '')\n    \n    # Aqui entras com a lógica de palavras-chave\n    if 'preço' in mensagem_cliente.lower():\n        resposta = "Os nossos painéis custam a partir de 100€."\n    else:\n        resposta = "Olá! Como posso ajudar?"\n    \n    return jsonify({"status": "ok", "resposta": resposta})\n\nif __name__ == '__main__':\n    app.run(debug=True, port=5000)`,
        xray: `
            <ul class="xray-list">
                <li><strong>Flask:</strong> É um micro-framework. Transforma o teu ficheiro Python num servidor web instantâneo que consegue ouvir a internet.</li>
                <li><strong>@app.route('/atendimento', methods=['POST']):</strong> Cria a morada onde o teu bot vai ficar à escuta. O método <code>POST</code> significa que esta rota foi feita para <i>receber</i> pacotes de dados de fora, e não apenas para ser lida.</li>
                <li><strong>request.get_json():</strong> Quando um cliente (um site, o WhatsApp, etc.) manda uma mensagem para o teu bot, esta linha captura esse texto.</li>
                <li><strong>jsonify(...):</strong> Empacota a resposta do teu bot de volta para o formato universal JSON, enviando-a diretamente para o ecrã do cliente.</li>
            </ul>
        `
    },
    {
        id: "cpp_iot",
        lang: "C++ (IoT ESP32)",
        icon: "ph-cpu",
        title: "Acionamento Remoto de Portão / Relé",
        desc: "O código base que vai na placa física (ESP32/ESP8266) para abrir e fechar um portão (ou acionar algo) através da internet.",
        codigo: `#include <WiFi.h>\n\nconst char* ssid = "NOME_DO_TEU_WIFI";\nconst char* password = "SENHA_DO_TEU_WIFI";\n\n// O pino onde vais ligar o cabo do relé do portão\nconst int pinoRele = 23; \n\nWiFiServer server(80); // Servidor na porta padrão web\n\nvoid setup() {\n    pinMode(pinoRele, OUTPUT);\n    digitalWrite(pinoRele, LOW); // Garante que começa desligado\n    \n    WiFi.begin(ssid, password);\n    while (WiFi.status() != WL_CONNECTED) {\n        delay(500);\n    }\n    server.begin();\n}\n\n// No loop, ele fica à escuta dos cliques no site\nvoid loop() {\n    WiFiClient client = server.available();\n    if (client) {\n        String req = client.readStringUntil('\\r');\n        \n        if (req.indexOf("/ABRIR") != -1) {\n            digitalWrite(pinoRele, HIGH); // Ativa o relé\n            delay(1000); // Segura 1 segundo\n            digitalWrite(pinoRele, LOW); // Solta o relé (como num botão)\n        }\n    }\n}`,
        xray: `
            <ul class="xray-list">
                <li><strong>#include &lt;WiFi.h&gt;:</strong> É a biblioteca mágica que permite que o chip físico converse com o router da tua casa.</li>
                <li><strong>pinMode(pinoRele, OUTPUT):</strong> Avisa o cérebro da placa que o pino 23 não é para ler um sensor, mas sim para enviar eletricidade para fora (Output), ativando o relé.</li>
                <li><strong>digitalWrite(..., HIGH/LOW):</strong> A essência do controlo físico. <code>HIGH</code> envia os 3.3V, ligando o relé que fecha o circuito do motor do portão. <code>LOW</code> corta a energia.</li>
                <li><strong>delay(1000):</strong> Pausa de 1 segundo. Isto simula o "pressionar e largar" do botão do comando de um portão, evitando que o motor queime por receber ordem contínua.</li>
            </ul>
        `
    },
    {
        id: "sql_crud",
        lang: "SQL DB",
        icon: "ph-database",
        title: "O Cuidado Máximo com UPDATE / DELETE",
        desc: "Comandos básicos de base de dados relacional. O pesadelo dos estagiários.",
        codigo: `-- SELECIONAR (Ler dados)\nSELECT id, nome FROM clientes WHERE status = 'ativo';\n\n-- INSERIR (Criar dado novo)\nINSERT INTO clientes (nome, email) VALUES ('João', 'joao@email.com');\n\n-- ATUALIZAR (Muito cuidado!)\nUPDATE clientes SET senha = '123' WHERE id = 1;\n\n-- APAGAR (Perigo extremo)\nDELETE FROM clientes WHERE id = 15;`,
        xray: `
            <ul class="xray-list">
                <li><strong>SELECT:</strong> O comando inofensivo. Traz a informação para a tela. O <code>WHERE</code> funciona como um filtro para não trazer a base inteira e rebentar a memória.</li>
                <li><strong>INSERT INTO:</strong> Diz exatamente em quais colunas vais escrever (nome, email) e logo a seguir os valores que lá vão entrar.</li>
                <li><strong>WHERE id = X:</strong> ⚠️ A REGRA DE OURO! Se fizeres um <code>UPDATE</code> ou <code>DELETE</code> sem colocar o <code>WHERE</code>, tu vais alterar ou apagar TODOS os clientes do sistema da empresa de uma vez só. Cuidado.</li>
            </ul>
        `
    }
];

// ==========================================
// INICIALIZAÇÃO
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    Chart.defaults.color = '#94a3b8';
    Chart.defaults.font.family = "'Poppins', sans-serif";

    iniciarContagemRegressiva();
    atualizarDisplayPomodoro();
    
    carregarSemestre();
    renderizarCanais();
    carregarListaSnippets();
    carregarKanban();
    renderizarBugs();
    renderizarGraficoAlgoritmos();
    
    // Inicia a nova funcionalidade de códigos
    renderizarMeusCodigos();
});

function openTab(evt, tabName) {
    let i, tabcontent, navitems;
    tabcontent = document.getElementsByClassName("tab-content");
    for (i = 0; i < tabcontent.length; i++) tabcontent[i].classList.remove("active");
    navitems = document.getElementsByClassName("nav-item");
    for (i = 0; i < navitems.length; i++) navitems[i].classList.remove("active");
    document.getElementById(tabName).classList.add("active");
    evt.currentTarget.classList.add("active");
}

// ==========================================
// MÓDULO 1 & 2: MAPA E ACADEMIA DEV
// ==========================================
function carregarSemestre() {
    const semAtual = localStorage.getItem('ifsp_semestre') || "1";
    document.getElementById('semestre-select').value = semAtual;
    renderizarSemestre(semAtual);
}

function mudarSemestre() {
    const sem = document.getElementById('semestre-select').value;
    localStorage.setItem('ifsp_semestre', sem);
    renderizarSemestre(sem);
}

function renderizarSemestre(semestre) {
    const container = document.getElementById('semestre-container');
    container.innerHTML = ""; 
    const dados = dbSemestres[semestre];
    
    dados.forEach(dia => {
        let linksHtml = '';
        if (dia.links) {
            dia.links.forEach(link => {
               // Renderizando botões com base nas cores definidas no JSON (bg-js, bg-blue, bg-red)
               linksHtml += `<a href="${link.url}" target="_blank" class="btn-micro" style="margin-top: 15px; background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.3);"><i class="ph ph-play-circle" style="font-size: 1.1rem;"></i> ${link.name}</a> `;
            });
        }
        
        const cardHTML = `
            <div class="day-card ${dia.class}">
                <div class="day-label">${dia.dia} - ${dia.label}</div>
                <div class="day-content">
                    <h4>${dia.title}</h4>
                    <p style="color: var(--text-main); font-size: 0.95rem;">${dia.desc}</p>
                    ${linksHtml}
                </div>
            </div>
        `;
        container.innerHTML += cardHTML;
    });
}

function renderizarCanais() {
    const container = document.getElementById('canais-container');
    container.innerHTML = ""; 
    dbCanais.forEach(canal => {
        container.innerHTML += `
            <div class="day-card youtube">
                <div class="day-label"><i class="ph ph-youtube-logo"></i> ${canal.tech}</div>
                <div class="day-content">
                    <h4>${canal.nome}</h4>
                    <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 15px;">${canal.desc}</p>
                    <a href="${canal.link}" target="_blank" class="btn-secondary" style="justify-content: center;">Aceder ao Canal</a>
                </div>
            </div>
        `;
    });
}

// ==========================================
// MÓDULO NOVO: O MEU COFRE DE CÓDIGOS
// ==========================================
function adicionarMeuCodigo() {
    const titulo = document.getElementById('mycode-title').value;
    const linguagem = document.getElementById('mycode-lang').value;
    const desc = document.getElementById('mycode-desc').value;
    const snippet = document.getElementById('mycode-snippet').value;

    if (!titulo || !snippet) {
        alert("Preenche pelo menos o título e o código para guardar.");
        return;
    }

    const codigos = JSON.parse(localStorage.getItem('ifsp_meus_codigos')) || [];
    
    // Função para tratar caracteres HTML e não quebrar a página
    const codeEscaped = snippet.replace(/[&<>'"]/g, tag => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
    }[tag] || tag));

    codigos.push({ id: Date.now(), titulo, linguagem, desc, snippet: codeEscaped, data: new Date().toLocaleDateString() });
    localStorage.setItem('ifsp_meus_codigos', JSON.stringify(codigos));

    document.getElementById('mycode-title').value = "";
    document.getElementById('mycode-desc').value = "";
    document.getElementById('mycode-snippet').value = "";
    
    renderizarMeusCodigos();
}

function renderizarMeusCodigos() {
    const codigos = JSON.parse(localStorage.getItem('ifsp_meus_codigos')) || [];
    const listaHtml = document.getElementById('lista-meus-codigos');
    listaHtml.innerHTML = "";

    if(codigos.length === 0) {
        listaHtml.innerHTML = "<p class='text-muted'>Ainda não tens códigos guardados no cofre. Começa a testar a tua lógica!</p>";
        return;
    }

    codigos.forEach(cod => {
        const div = document.createElement('div');
        div.className = 'glass-panel my-code-card';
        div.innerHTML = `
            <div class="my-code-header">
                <div>
                    <h3>${cod.titulo}</h3>
                    <span class="my-code-badge">${cod.linguagem}</span>
                    <small style="margin-left: 10px; color: var(--text-muted);">${cod.data}</small>
                </div>
            </div>
            <p class="my-code-desc">${cod.desc}</p>
            <div class="my-code-box">
                <code id="code-content-${cod.id}">${cod.snippet}</code>
            </div>
            <div class="code-actions">
                <button class="btn-secondary" style="padding: 6px 12px; font-size: 0.85rem;" onclick="copiarOmeuCodigo('${cod.id}')"><i class="ph ph-copy"></i> Copiar</button>
                <button class="btn-secondary" style="padding: 6px 12px; font-size: 0.85rem; color: var(--wrong); border-color: rgba(239, 68, 68, 0.3);" onclick="apagarMeuCodigo(${cod.id})"><i class="ph ph-trash"></i> Apagar</button>
            </div>
        `;
        listaHtml.prepend(div);
    });
}

function copiarOmeuCodigo(id) {
    const elemento = document.getElementById(`code-content-${id}`);
    const texto = elemento.innerText || elemento.textContent; // Pega o texto limpo
    navigator.clipboard.writeText(texto).then(() => {
        alert("O teu código foi copiado com sucesso!");
    });
}

function apagarMeuCodigo(id) {
    if(confirm("Tens a certeza que queres apagar este código do teu cofre?")) {
        let codigos = JSON.parse(localStorage.getItem('ifsp_meus_codigos')) || [];
        codigos = codigos.filter(c => c.id !== id);
        localStorage.setItem('ifsp_meus_codigos', JSON.stringify(codigos));
        renderizarMeusCodigos();
    }
}

// ==========================================
// MÓDULO 3: COFRE DE SNIPPETS COM RAIO-X
// ==========================================
function carregarListaSnippets() {
    const lista = document.getElementById('lista-linguagens');
    lista.innerHTML = "";
    
    dbSnippets.forEach((snip, index) => {
        const li = document.createElement('li');
        li.className = `lang-item ${index === 0 ? 'active' : ''}`;
        li.innerHTML = `<i class="ph ${snip.icon}"></i> ${snip.lang}`;
        li.onclick = () => selecionarSnippet(snip.id, li);
        lista.appendChild(li);
        
        if(index === 0) renderizarCodigoSnippet(snip);
    });
}

function selecionarSnippet(id, element) {
    document.querySelectorAll('.lang-item').forEach(el => el.classList.remove('active'));
    element.classList.add('active');
    
    const snip = dbSnippets.find(s => s.id === id);
    if(snip) renderizarCodigoSnippet(snip);
}

function renderizarCodigoSnippet(snip) {
    document.getElementById('snippet-title').innerText = snip.title;
    document.getElementById('snippet-desc').innerText = snip.desc;
    document.getElementById('snippet-code').innerText = snip.codigo;
    document.getElementById('xray-content').innerHTML = snip.xray;
}

function copiarCodigo(idElemento) {
    const codigo = document.getElementById(idElemento || 'snippet-code').innerText;
    navigator.clipboard.writeText(codigo).then(() => {
        alert("Código Mestre copiado para a área de transferência!");
    });
}

// ==========================================
// MÓDULO 4: KANBAN ÁGIL
// ==========================================
let kanbanData = { todo: [], doing: [], done: [] };

function carregarKanban() {
    const salvo = localStorage.getItem('ifsp_kanban');
    if (salvo) {
        kanbanData = JSON.parse(salvo);
    } else {
        kanbanData.todo = [
            { id: 1, title: "Estudar Teste de Mesa", desc: "Anotar variáveis no papel enquanto assiste o Guanabara.", tag: "Faculdade" },
            { id: 2, title: "Pesquisar API ESP32", desc: "Ver como a placa recebe o sinal web.", tag: "IoT" }
        ];
        kanbanData.doing = [
            { id: 3, title: "Fluxograma do Bot", desc: "Criar o fluxo de atendimento automatizado.", tag: "HyperZ" }
        ];
    }
    renderizarKanban();
}

function salvarKanban() {
    localStorage.setItem('ifsp_kanban', JSON.stringify(kanbanData));
    renderizarKanban();
}

function renderizarKanban() {
    const cols = ['todo', 'doing', 'done'];
    
    cols.forEach(col => {
        const lista = document.getElementById(`list-${col}`);
        document.getElementById(`count-${col}`).innerText = kanbanData[col].length;
        lista.innerHTML = "";
        
        kanbanData[col].forEach((task, index) => {
            let tagColor = "rgba(255,255,255,0.1)";
            if(task.tag === 'HyperZ') tagColor = "var(--warning)";
            if(task.tag === 'TCC') tagColor = "var(--accent)";
            if(task.tag === 'IoT') tagColor = "var(--correct)";

            const btnLeft = col === 'doing' ? `<button class="k-btn move-left" onclick="moverTarefa('${col}', 'todo', ${index})"><i class="ph ph-arrow-left"></i></button>` : 
                            col === 'done' ? `<button class="k-btn move-left" onclick="moverTarefa('${col}', 'doing', ${index})"><i class="ph ph-arrow-left"></i></button>` : `<div></div>`;
            
            const btnRight = col === 'todo' ? `<button class="k-btn move-right" onclick="moverTarefa('${col}', 'doing', ${index})"><i class="ph ph-arrow-right"></i></button>` : 
                             col === 'doing' ? `<button class="k-btn move-right" onclick="moverTarefa('${col}', 'done', ${index})"><i class="ph ph-arrow-right"></i></button>` : `<div></div>`;

            lista.innerHTML += `
                <div class="kanban-card">
                    <span class="k-tag" style="background: ${tagColor}; color: #fff;">${task.tag}</span>
                    <h4 class="k-title">${task.title}</h4>
                    <p class="k-desc">${task.desc}</p>
                    <div class="k-actions">
                        ${btnLeft}
                        <button class="k-btn delete" onclick="apagarTarefa('${col}', ${index})"><i class="ph ph-trash"></i></button>
                        ${btnRight}
                    </div>
                </div>
            `;
        });
    });
}

function moverTarefa(deColuna, paraColuna, index) {
    const tarefa = kanbanData[deColuna][index];
    kanbanData[deColuna].splice(index, 1);
    kanbanData[paraColuna].push(tarefa);
    salvarKanban();
}

function apagarTarefa(coluna, index) {
    if(confirm("Desejas apagar esta tarefa do sistema?")) {
        kanbanData[coluna].splice(index, 1);
        salvarKanban();
    }
}

function abrirModalKanban() { document.getElementById('modal-kanban').classList.remove('hidden'); }
function fecharModalKanban() { document.getElementById('modal-kanban').classList.add('hidden'); }

function adicionarTarefa() {
    const title = document.getElementById('task-title').value;
    const desc = document.getElementById('task-desc').value;
    const tag = document.getElementById('task-tag').value;
    if(!title) { alert("A tarefa precisa de um título."); return; }
    
    kanbanData.todo.push({ id: Date.now(), title, desc, tag });
    salvarKanban();
    
    document.getElementById('task-title').value = "";
    document.getElementById('task-desc').value = "";
    fecharModalKanban();
}

// ==========================================
// MÓDULO 5: DIÁRIO DE BUGS
// ==========================================
function adicionarBug() {
    const titulo = document.getElementById('bug-title').value;
    const tech = document.getElementById('bug-tech').value;
    const solucao = document.getElementById('bug-solution').value;
    
    if (!titulo || !solucao) { alert("Preenche o erro e a solução para guardares o registo."); return; }
    
    const bugs = JSON.parse(localStorage.getItem('ifsp_bugs')) || [];
    bugs.push({ titulo, tech, solucao, data: new Date().toLocaleDateString() });
    localStorage.setItem('ifsp_bugs', JSON.stringify(bugs));
    
    document.getElementById('bug-title').value = "";
    document.getElementById('bug-solution').value = "";
    renderizarBugs();
}

function renderizarBugs() {
    const bugs = JSON.parse(localStorage.getItem('ifsp_bugs')) || [];
    const listaHtml = document.getElementById('lista-bugs');
    listaHtml.innerHTML = "";
    
    bugs.forEach(bug => {
        const div = document.createElement('div');
        div.className = 'history-item';
        div.innerHTML = `
            <div class="bug-header">
                <span class="bug-title">${bug.titulo}</span>
                <span class="tech-badge">${bug.tech}</span>
            </div>
            <p class="bug-solution-text"><strong>Solução:</strong> ${bug.solucao}</p>
            <small style="color: var(--text-muted);">${bug.data}</small>
        `;
        listaHtml.prepend(div);
    });
}

// ==========================================
// MÓDULO 6: ESTATÍSTICAS
// ==========================================
function registarAlgoritmo() {
    const qtd = parseInt(document.getElementById('algo-qtd').value);
    if(isNaN(qtd) || qtd <= 0) return alert("Insere uma quantidade válida.");
    
    const historico = JSON.parse(localStorage.getItem('ifsp_algos')) || [];
    historico.push({ qtd, data: new Date().toLocaleDateString() });
    localStorage.setItem('ifsp_algos', JSON.stringify(historico));
    
    document.getElementById('algo-qtd').value = "";
    renderizarGraficoAlgoritmos();
}

function renderizarGraficoAlgoritmos() {
    const historico = JSON.parse(localStorage.getItem('ifsp_algos')) || [];
    const labels = historico.map(h => h.data);
    const dados = historico.map(h => h.qtd);

    const ctx = document.getElementById('graficoAlgoritmos').getContext('2d');
    if (chartInstancia) chartInstancia.destroy(); 
    
    chartInstancia = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{ 
                label: 'Desafios Lógicos Resolvidos', 
                data: dados, 
                backgroundColor: 'rgba(59, 130, 246, 0.6)', 
                borderColor: '#3b82f6', 
                borderWidth: 1, 
                borderRadius: 5
            }]
        },
        options: { 
            responsive: true, 
            scales: { 
                y: { beginAtZero: true, ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.05)' } },
                x: { ticks: { color: '#94a3b8' }, grid: { display: false } }
            },
            plugins: { legend: { display: false } }
        }
    });
}

// ==========================================
// MÓDULO 7: POMODORO & RELÓGIO
// ==========================================
function atualizarDisplayPomodoro() {
    const minutos = Math.floor(pomoTempoRestante / 60);
    const segundos = pomoTempoRestante % 60;
    document.getElementById("pomo-timer").innerText = `${minutos.toString().padStart(2, '0')}:${segundos.toString().padStart(2, '0')}`;
}
function iniciarPomodoro() {
    if (pomoRodando) return;
    pomoRodando = true;
    pomoIntervalo = setInterval(() => {
        if (pomoTempoRestante > 0) {
            pomoTempoRestante--;
            atualizarDisplayPomodoro();
        } else {
            clearInterval(pomoIntervalo);
            pomoRodando = false;
            alert("⏰ Foco concluído! Levanta-te e bebe água.");
            pomoTempoRestante = 25 * 60;
            atualizarDisplayPomodoro();
        }
    }, 1000);
}
function pausarPomodoro() { clearInterval(pomoIntervalo); pomoRodando = false; }
function resetarPomodoro() { clearInterval(pomoIntervalo); pomoRodando = false; pomoTempoRestante = 25 * 60; atualizarDisplayPomodoro(); }

function iniciarContagemRegressiva() {
    const dataFormatura = new Date("Dec 15, 2028 19:00:00").getTime();
    setInterval(function() {
        const agora = new Date().getTime();
        const distancia = dataFormatura - agora;
        const dias = Math.floor(distancia / (1000 * 60 * 60 * 24));
        const horas = Math.floor((distancia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const relogio = document.getElementById("relogio");
        if (distancia < 0) relogio.innerHTML = "Diplomado! 🎓";
        else relogio.innerHTML = `${dias}d e ${horas}h`;
    }, 1000);
}