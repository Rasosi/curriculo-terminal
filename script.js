//* 1. Conectando o JavaScript aos elementos do HTML (DOM) *//
const saida = document.getElementById("saida");
const btnPular = document.getElementById("btn-pular");

let pularAnimacao = false;

// 2. Desenhos vetoriais (SVG) e função construtora de ícones
const CAMINHOS_ICONE = {
    linkedin: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
    github: "M12 0.297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
};

function criarIconeSVG(nome) {
    const ns= "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");

    const path = document.createElementNS(ns, "path");
    path.setAttribute("d", CAMINHOS_ICONE[nome]);

    svg.appendChild(path);
    return svg;
}

// 3. Estrutura de dados do currículo (Lista de objetos)
const linhasCurriculo = [
     { tipo: "texto", conteudo: "\nroot@dev:~$ ", velocidade: 25, semQuebra: true },
    { tipo: "texto", conteudo: "INICIALIZANDO CV_OS v1.0...", velocidade: 35, pausa: 300 },
    { tipo: "texto", conteudo: "CARREGANDO PERFIL... [OK]\n", velocidade: 25, pausa: 300 },
    { tipo: "texto", conteudo: "=============================================", velocidade: 10 },
    { tipo: "texto", conteudo: "NOME: Rafael Souza da Silva", velocidade: 25 },
    { tipo: "texto", conteudo: "ÁREA: Engenharia da Computação", velocidade: 25 },
    { tipo: "texto", conteudo: "LOCAL: Guarulhos, São Paulo, Brasil", velocidade: 25 },
    { tipo: "texto", conteudo: "=============================================", velocidade: 10, pausa: 250 },
    { tipo: "texto", conteudo: "OBJETIVO PROFISSIONAL: Estudante de Engenharia da Computação com formação técnica pelo SENAI e experiência profissional nas áreas administrativa, produtiva e técnica. Busco oportunidade em Análise de Dados para aplicar conhecimentos em SQL, Python, Power BI e Excel, desenvolvendo soluções orientadas por dados e construindo uma carreira em tecnologia." },
    { tipo: "texto", conteudo: "EXPERIÊNCIA PROFISSIONAL: Jovem Aprendiz Auxiliar Administrativo \nCasas André Luiz \n2018 a 2020. \nAuxiliar de Produção \nAços Macom \n2023 a 2023." },
    { tipo: "texto", conteudo: "=============================================", velocidade: 10, pausa: 250 },
    { tipo: "texto", conteudo: "FORMAÇÃO ACADÊMICA: Engenharia da Computação - Universidade Virtual do Estado de São Paulo (UNIVESP) \nConclusão prevista: 2030.\nEletricista de Manutenção Eletroeletrônica \nSENAI Hermenegildo Campos de Almeida \nConcluído: 2021.", velocidade: 25 },
    { tipo: "texto", conteudo: "CURSOS EXTRACURRICULARES: Inteligência Artificial Conceitos e Práticas \nSENAC: Concluído em 2026; \nExcel Planilhas Interativas e Dashboards \nSENAC: Concluído em 2026."},
     { tipo: "texto", conteudo: "=============================================", velocidade: 10, pausa: 250 },
    { tipo: "texto", conteudo: "PROJETOS: Currículo Terminal CRT // Bot no Telegram venda de roupas // Banco de Dados para Bar e Restaurante."},
    { tipo: "texto", conteudo: "FERRAMENTAS: [HTML5] [CSS3] [JavaScript] [Python] [SQL] [Power BI] [Excel] [GitHub] [Artificial Intelligence] [Machine Learning] [Data Analysis] [Data Visualization] [Data Science] [Business Intelligence] [Cloud Computing]" },
    { tipo: "texto", conteudo: "==============================================", velocidade: 10, pausa: 250 },
    { tipo: "texto", conteudo: "CONTATOS", velocidade: 25, pausa: 250 },
    { tipo: "link", prefixo : " * E-MAIL: ", texto: "rafael.opdev@gmail.com", url:"mailto:rafael.opdev@gmail.com" },
    {
        tipo: "icones",
        itens: [
         { icone: "github", nome: "GitHub", url: "https://github.com/Rasosi"},
         { icone: "linkedin", nome: "LinkedIn", url: "https://www.linkedin.com/in/rafael-souza-9510251a6"},
        ],
        pausa: 200
    },
    { tipo: "texto", conteudo: "\nroot@dev:~$ ", velocidade: 25, semQuebra: true },
];
// 4. Funções auxiliares (espera e digitação)
function esperar(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

async function digitarTexto(elementoDestino, texto, velocidade = 25) {
    const bloco = document.createElement("span");
    elementoDestino.appendChild(bloco);

    for(const letra of texto) {
        bloco.textContent += letra;

        if (!pularAnimacao) {
            await esperar(velocidade);
        }
    }
}
// 5. Motor principal e evento do botão
async function iniciarTerminal() {
    for (const linha of linhasCurriculo) {
        if (linha.tipo === "texto") {
            await digitarTexto(saida, linha.conteudo, linha.velocidade);
        
        } else if (linha.tipo === "link") {
            await digitarTexto(saida, linha.prefixo, 20);

            const link = document.createElement("a");
            link.href = linha.url;

            if(linha.url.startsWith("http")) {
                link.target = "_blank";
                link.rel = "noopener noreferrer";
            }

            saida.appendChild(link);
            await digitarTexto(link, linha.texto, 20);

        } else if (linha.tipo === "icones") {
            const barra = document.createElement("span");
            barra.className = "barra-icones";
            saida.appendChild(barra);

            for(const item of linha.itens) {
                const link = document.createElement("a");
                link.href = item.url;
                link.target = "_blank";
                link.rel = "noopener noreferrer";
                link.className = "link-icone";
                link.title = item.nome;
                link.setAttribute("aria-label", item.nome);

                const svg = criarIconeSVG(item.icone);
                link.appendChild(svg);
                barra.appendChild(link);

                if(!pularAnimacao) {
                    await esperar(150);
                }
            }
        }

        if(!linha.semQuebra) {
            saida.append("\n");
        }

        if (!pularAnimacao) {
            window.scrollTo(0, document.body.scrollHeight);

            if(linha.pausa) {
                await esperar(linha.pausa);
                }
            }
        }

        btnPular.style.display = "none";
    }
    
    btnPular.addEventListener("click", () => {
        pularAnimacao = true;
        btnPular.style.display = "none";
    });

    iniciarTerminal();
