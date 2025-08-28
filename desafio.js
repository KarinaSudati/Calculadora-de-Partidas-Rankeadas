// --- Definição da função ---
function CalcularPartidasRankeadas(vitorias, derrotas) {
    let saldoVitorias = vitorias - derrotas;
    let nivelRanking = "";

    // Sua estrutura de decisão vai aqui
    if (vitorias <= 10) {
        nivelRanking = "Ferro";
    } else if (vitorias >= 11 && vitorias <= 20) {
        nivelRanking = "Bronze";
    } else if (vitorias >= 21 && vitorias <= 50) {
        nivelRanking = "Prata";
    } else if (vitorias >= 51 && vitorias <= 80) {
        nivelRanking = "Ouro";
    } else if (vitorias >= 81 && vitorias <= 90) {
        nivelRanking = "Diamante";
    } else if (vitorias >= 91 && vitorias <= 100) {
        nivelRanking = "Lendário";
    } else if (vitorias > 100) {
        nivelRanking = "Imortal";
    }        
    
    // E o retorno no final
    return `O herói tem saldo de ${saldoVitorias} vitórias e está no nível ${nivelRanking}`;
}

// --- Chamada da função para testar a saída ---
// Você pode mudar os números aqui para testar diferentes níveis
let resultado = CalcularPartidasRankeadas(200, 100);

// --- Exibindo a saída no terminal ---
console.log(resultado);