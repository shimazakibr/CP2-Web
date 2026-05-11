function validarEntrada(mensagem, tipo = "texto") {
    let entrada;
    do {
        entrada = prompt(mensagem);
        if (tipo === "numero") {
            entrada = parseFloat(entrada);
            if (isNaN(entrada) || entrada < 0) {
                alert("Entrada inválida. Por favor, digite um número positivo.");
                entrada = null;
            }
        } else if (!entrada || entrada.trim() === "") {
            alert("Este campo é obrigatório.");
            entrada = null;
        }
    } while (entrada === null);
    return entrada;
}

// 2. Função para classificar o vinho
function classificarVinho(safra) {
    const anoAtual = new Date().getFullYear();
    const idade = anoAtual - safra;

    if (idade < 3) {
        return "Jovem";
    } else if (idade >= 3 && idade <= 7) {
        return "Amadurecido";
    } else {
        return "Antigo";
    }
}

// 3. Função para verificar estoque baixo
function verificarEstoqueBaixo(quantidade) {
    return quantidade < 5;
}

// 4. Função para formatar e exibir os dados
function exibirVinho(nome, safra, quantidade) {
    const classificacao = classificarVinho(safra);
    const baixoEstoque = verificarEstoqueBaixo(quantidade);
    
    let mensagem = `VINHO CADASTRADO:\nNome: ${nome}\nSafra: ${safra}\n` +
                   `Classificação: ${classificacao}\nQuantidade: ${quantidade}`;
    
    if (baixoEstoque) {
        mensagem += "\n⚠️ AVISO: Estoque Baixo!";
    }

    console.log(`Cadastro: ${nome} - Safra: ${safra} - Qtd: ${quantidade} - ${classificacao}`);
    alert(mensagem);
    
    return baixoEstoque; // Retorna true se estoque for baixo
}
// ==========================================
// FLUXO PRINCIPAL
// ==========================================

let cadastrarNovo = true;
let totalCadastros = 0;
let totalEstoqueBaixo = 0;
let safraMaisAntiga = 9999; // Inicializa com um ano alto
let nomeVinhoMaisAntigo = "";

while (cadastrarNovo) {
    alert("Cadastrando novo vinho...");
    
    // Cadastro com validação
    let nome = validarEntrada("Nome do vinho:");
    let safra = validarEntrada("Safra (ano):", "numero");
    let quantidade = validarEntrada("Quantidade em estoque:", "numero");

    // Processar e exibir
    let eBaixo = exibirVinho(nome, safra, quantidade);
    
    // Atualizar métricas
    totalCadastros++;
    if (eBaixo) {
        totalEstoqueBaixo++;
    }
    
    // Comparar safra manualmente
    if (safra < safraMaisAntiga) {
        safraMaisAntiga = safra;
        nomeVinhoMaisAntigo = nome;
    }

    // Perguntar se deseja continuar
    let resposta = prompt("Deseja cadastrar outro vinho? (s/n)");
    cadastrarNovo = (resposta && resposta.toLowerCase() === 's');
}
// ==========================================
// EXIBIÇÃO FINAL
// ==========================================
let resumoFinal = `--- RESUMO FINAL ---\n` +
                  `Total de cadastros: ${totalCadastros}\n` +
                  `Vinhos com estoque baixo: ${totalEstoqueBaixo}\n` +
                  `Vinho mais antigo: ${nomeVinhoMaisAntigo} (${safraMaisAntiga})`;

console.log(resumoFinal);
alert(resumoFinal);