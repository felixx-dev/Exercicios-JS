// Exercícios de JavaScript
// Professor: Gabriel Sena
// Aluna: Letícia Felix de Oliveira


// função auxiliar

// Mostra o texto na tela e também no console
function mostrar(texto) {
  console.log(texto);
  const saida = document.getElementById("saida");
  if (saida) {
    saida.textContent += texto + "\n";
  }
  const usarAlert = document.getElementById("usarAlert");
  if (usarAlert && usarAlert.checked) {
    alert(texto);
  }
}

// Limpa a tela antes de rodar um exercício
function limparSaida() {
  const saida = document.getElementById("saida");
  if (saida) {
    saida.textContent = "";
  }
}

// Lê um número. Repete se o valor for inválido.
function lerNumero(mensagem) {
  while (true) {
    const texto = prompt(mensagem);
    if (texto === null) {
      return 0;
    }
    const numero = Number(texto.replace(",", "."));
    if (texto.trim() !== "" && !isNaN(numero)) {
      return numero;
    }
    alert("Valor inválido. Digite um número.");
  }
}

// Lê um número inteiro. Repete se não for inteiro.
function lerInteiro(mensagem) {
  while (true) {
    const numero = lerNumero(mensagem);
    if (Number.isInteger(numero)) {
      return numero;
    }
    alert("Digite um número inteiro.");
  }
}

// Lê um texto 
function lerTexto(mensagem) {
  const texto = prompt(mensagem);
  if (texto === null) {
    return "";
  }
  return texto.trim();
}

// Retorna null se o usuário cancelar o prompt
function lerNumero(mensagem, permitirCancelar = false) {
  while (true) {
    const texto = prompt(mensagem);
    if (texto === null) {
      return permitirCancelar ? null : 0;
    }
    const numero = Number(texto.replace(",", "."));
    if (texto.trim() !== "" && !isNaN(numero)) {
      return numero;
    }
    alert("Valor inválido. Digite um número.");
  }
}

// bloco 1

// 1 - Leia dois números inteiros e mostre a soma.
function exercicio01() {
  const a = lerInteiro("Digite o primeiro número inteiro:");
  const b = lerInteiro("Digite o segundo número inteiro:");
  mostrar("Soma: " + (a + b));
}

// 2 - Leia dois números reais e mostre a subtração do primeiro pelo segundo.
function exercicio02() {
  const a = lerNumero("Digite o primeiro número:");
  const b = lerNumero("Digite o segundo número:");
  mostrar("Subtração: " + (a - b));
}

// 3 - Leia dois números e exiba produto, quociente e resto da divisão inteira.
function exercicio03() {
  const a = lerInteiro("Digite o primeiro número inteiro:");
  const b = lerInteiro("Digite o segundo número inteiro:");
  mostrar("Produto: " + (a * b));
  if (b === 0) {
    mostrar("Não existe divisão por zero");
  } else {
    mostrar("Quociente: " + Math.trunc(a / b));   // parte inteira da divisão
    mostrar("Resto: " + (a % b));
  }
}

// 4 - Leia a idade e mostre quantos meses completos a pessoa já viveu.
function exercicio04() {
  const idade = lerInteiro("Digite a idade (em anos):");
  mostrar("Meses vividos: " + (idade * 12));
}

// 5 - Leia largura e comprimento de um retângulo e informe área e perímetro.
function exercicio05() {
  const largura = lerNumero("Digite a largura:");
  const comprimento = lerNumero("Digite o comprimento:");
  mostrar("Área: " + (largura * comprimento));
  mostrar("Perímetro: " + (2 * (largura + comprimento)));
}

// 6 - Leia a temperatura em Celsius e converta para Fahrenheit.
function exercicio06() {
  const celsius = lerNumero("Digite a temperatura em Celsius:");
  const fahrenheit = celsius * 9 / 5 + 32;
  mostrar(celsius + " °C = " + fahrenheit.toFixed(1) + " °F");
}


// bloco 2

// 7 - Leia três notas e calcule a média aritmética.
function exercicio07() {
  const n1 = lerNumero("Digite a nota 1:");
  const n2 = lerNumero("Digite a nota 2:");
  const n3 = lerNumero("Digite a nota 3:");
  const media = (n1 + n2 + n3) / 3;
  mostrar("Média aritmética: " + media.toFixed(2));
}

// 8 - Leia três notas com pesos 2, 3 e 5 e calcule a média ponderada.
function exercicio08() {
  const n1 = lerNumero("Digite a nota 1 (peso 2):");
  const n2 = lerNumero("Digite a nota 2 (peso 3):");
  const n3 = lerNumero("Digite a nota 3 (peso 5):");
  const media = (n1 * 2 + n2 * 3 + n3 * 5) / (2 + 3 + 5);
  mostrar("Média ponderada: " + media.toFixed(2));
}

// 9 - Leia o valor de um produto e o percentual de desconto.
function exercicio09() {
  const valor = lerNumero("Digite o valor do produto:");
  const percentual = lerNumero("Digite o percentual de desconto:");
  const desconto = valor * percentual / 100;
  const precoFinal = valor - desconto;
  mostrar("Desconto: R$ " + desconto.toFixed(2));
  mostrar("Preço final: R$ " + precoFinal.toFixed(2));
}

// 10 - Leia o salário e o percentual de reajuste. Mostre o novo salário.
function exercicio10() {
  const salario = lerNumero("Digite o salário:");
  const percentual = lerNumero("Digite o percentual de reajuste:");
  const novoSalario = salario + salario * percentual / 100;
  mostrar("Novo salário: R$ " + novoSalario.toFixed(2));
}

// 11 - Leia a distância percorrida e o combustível gasto. Calcule km por litro.
function exercicio11() {
  const distancia = lerNumero("Digite a distância percorrida (km):");
  const combustivel = lerNumero("Digite o combustível gasto (litros):");
  if (combustivel <= 0) {
    mostrar("O combustível gasto precisa ser maior que zero");
  } else {
    mostrar("Consumo médio: " + (distancia / combustivel).toFixed(2) + " km/l");
  }
}

// 12 - Leia a quantidade de dias e mostre semanas inteiras e dias restantes.
function exercicio12() {
  const dias = lerInteiro("Digite a quantidade de dias:");
  mostrar("Semanas inteiras: " + Math.floor(dias / 7));
  mostrar("Dias restantes: " + (dias % 7));
}


// bloco 3

// 13 - Leia um número inteiro e informe se ele é par ou ímpar.
function exercicio13() {
  const n = lerInteiro("Digite um número inteiro:");
  if (n % 2 === 0) {
    mostrar(n + " é par");
  } else {
    mostrar(n + " é ímpar");
  }
}

// 14 - Leia um número e informe se é positivo, negativo ou zero.
function exercicio14() {
  const n = lerNumero("Digite um número:");
  if (n > 0) {
    mostrar("Positivo");
  } else if (n < 0) {
    mostrar("Negativo");
  } else {
    mostrar("Zero");
  }
}

// 15 - Leia duas notas. Aprovado se a média for pelo menos 6; senão, Recuperação.
function exercicio15() {
  const n1 = lerNumero("Digite a nota 1:");
  const n2 = lerNumero("Digite a nota 2:");
  const media = (n1 + n2) / 2;
  mostrar("Média: " + media.toFixed(2));
  if (media >= 6) {
    mostrar("Aprovado");
  } else {
    mostrar("Recuperação");
  }
}

// 16 - Leia a idade e informe se a pessoa pode votar.
function exercicio16() {
  const idade = lerInteiro("Digite a idade:");
  if (idade < 0) {
    mostrar("Idade inválida");
  } else if (idade < 16) {
    mostrar("Não pode votar");
  } else if (idade <= 17) {
    mostrar("Pode votar (voto facultativo, de 16 a 17 anos)");
  } else {
    mostrar("Pode votar (voto obrigatório, a partir de 18 anos)");
  }
}

// 17 - Leia dois números e mostre o maior. Se forem iguais, informe.
function exercicio17() {
  const a = lerNumero("Digite o primeiro número:");
  const b = lerNumero("Digite o segundo número:");
  if (a > b) {
    mostrar("O maior é " + a);
  } else if (b > a) {
    mostrar("O maior é " + b);
  } else {
    mostrar("Os números são iguais");
  }
}

// 18 - Leia a senha numérica. Se for 1234, Acesso permitido; senão, Acesso negado.
function exercicio18() {
  const senha = lerInteiro("Digite a senha numérica:");
  if (senha === 1234) {
    mostrar("Acesso permitido");
  } else {
    mostrar("Acesso negado");
  }
}


// bloco 4

// 19 - Leia três números diferentes e mostre o maior.
function exercicio19() {
  const a = lerNumero("Digite o primeiro número:");
  const b = lerNumero("Digite o segundo número:");
  const c = lerNumero("Digite o terceiro número:");
  let maior = a;
  if (b > maior) {
    maior = b;
  }
  if (c > maior) {
    maior = c;
  }
  mostrar("O maior é " + maior);
}

// 20 - Leia uma nota de 0 a 10 e classifique.
function exercicio20() {
  const nota = lerNumero("Digite uma nota de 0 a 10:");
  if (nota < 0 || nota > 10) {
    mostrar("Nota inválida");
  } else if (nota < 5) {
    mostrar("Insuficiente");
  } else if (nota < 7) {
    mostrar("Regular");
  } else if (nota < 9) {
    mostrar("Bom");
  } else {
    mostrar("Excelente");
  }
}

// 21 - Leia o ano de nascimento e o ano atual. Informe a categoria.
function exercicio21() {
  const nascimento = lerInteiro("Digite o ano de nascimento:");
  const anoAtual = lerInteiro("Digite o ano atual:");
  const idade = anoAtual - nascimento;
  if (idade < 0) {
    mostrar("Ano de nascimento inválido");
  } else {
    mostrar("Idade: " + idade + " anos");
    if (idade <= 10) {
      mostrar("Categoria: infantil");
    } else if (idade <= 17) {
      mostrar("Categoria: juvenil");
    } else {
      mostrar("Categoria: adulto");
    }
  }
}

// 22 - Leia três lados e verifique se formam um triângulo. Classifique.
function exercicio22() {
  const a = lerNumero("Digite o lado A:");
  const b = lerNumero("Digite o lado B:");
  const c = lerNumero("Digite o lado C:");
  if (a <= 0 || b <= 0 || c <= 0) {
    mostrar("Os lados precisam ser maiores que zero");
  } else if (a < b + c && b < a + c && c < a + b) {
    mostrar("Os lados formam um triângulo");
    if (a === b && b === c) {
      mostrar("Classificação: equilátero");
    } else if (a === b || a === c || b === c) {
      mostrar("Classificação: isósceles");
    } else {
      mostrar("Classificação: escaleno");
    }
  } else {
    mostrar("Os lados NÃO formam um triângulo");
  }
}

// 23 - Leia peso e altura, calcule o IMC e classifique.
function exercicio23() {
  const peso = lerNumero("Digite o peso (kg):");
  const altura = lerNumero("Digite a altura (m):");
  if (peso <= 0 || altura <= 0) {
    mostrar("Peso e altura precisam ser maiores que zero");
  } else {
    const imc = peso / (altura * altura);
    mostrar("IMC: " + imc.toFixed(2));
    if (imc < 18.5) {
      mostrar("Classificação: abaixo do peso");
    } else if (imc < 25) {
      mostrar("Classificação: normal");
    } else if (imc < 30) {
      mostrar("Classificação: sobrepeso");
    } else {
      mostrar("Classificação: obesidade");
    }
  }
}

// 24 - Leia um código de 1 a 7 e informe o dia da semana.
function exercicio24() {
  const codigo = lerInteiro("Digite um código de 1 a 7:");
  switch (codigo) {
    case 1:
      mostrar("Domingo");
      break;
    case 2:
      mostrar("Segunda-feira");
      break;
    case 3:
      mostrar("Terça-feira");
      break;
    case 4:
      mostrar("Quarta-feira");
      break;
    case 5:
      mostrar("Quinta-feira");
      break;
    case 6:
      mostrar("Sexta-feira");
      break;
    case 7:
      mostrar("Sábado");
      break;
    default:
      mostrar("Código inválido");
  }
}


// bloco 5

// 25 - Mostre os números de 1 a 10 usando para (for).
function exercicio25() {
  for (let i = 1; i <= 10; i++) {
    mostrar(i);
  }
}

// 26 - Leia um número N e mostre a tabuada de N de 1 a 10.
function exercicio26() {
  const n = lerNumero("Tabuada de qual número?");
  for (let i = 1; i <= 10; i++) {
    mostrar(n + " x " + i + " = " + (n * i));
  }
}

// 27 - Leia 10 números e mostre a soma deles.
function exercicio27() {
  let soma = 0;
  for (let i = 1; i <= 10; i++) {
    soma += lerNumero("Digite o número " + i + " de 10:");
  }
  mostrar("Soma: " + soma);
}

// 28 - Leia 10 números e informe quantos são positivos.
function exercicio28() {
  let positivos = 0;
  for (let i = 1; i <= 10; i++) {
    const n = lerNumero("Digite o número " + i + " de 10:");
    if (n > 0) {
      positivos++;
    }
  }
  mostrar("Quantidade de números positivos: " + positivos);
}

// 29 - Leia 5 notas e calcule a média da turma.
function exercicio29() {
  let soma = 0;
  for (let i = 1; i <= 5; i++) {
    soma += lerNumero("Digite a nota " + i + " de 5:");
  }
  mostrar("Média da turma: " + (soma / 5).toFixed(2));
}

// 30 - Leia números até que seja digitado 0. Informe a soma dos valores.
function exercicio30() {
  let soma = 0;
  let n = lerNumero("Digite um número (0 para encerrar):", true);
  while (n !== null && n !== 0) {
    soma += n;
    n = lerNumero("Digite um número (0 para encerrar):", true);
  }
  mostrar("Soma dos valores digitados: " + soma);
}

// 31 - Leia números até que seja digitado um valor negativo.
//      Informe quantos valores não negativos foram lidos.
function exercicio31() {
  let quantidade = 0;
  let n = lerNumero("Digite um número (negativo para encerrar):", true);
  while (n !== null && n >= 0) {
    quantidade++;
    n = lerNumero("Digite um número (negativo para encerrar):", true);
  }
  mostrar("Valores não negativos lidos: " + quantidade);
}

// 32 - Leia idade e sexo de várias pessoas. Encerre quando a idade for 0.
//      Informe a quantidade de maiores de idade.
function exercicio32() {
  let maiores = 0;
  let total = 0;
  let idade = lerInteiro("Digite a idade (0 para encerrar):");
  while (idade !== 0) {
    const sexo = lerTexto("Digite o sexo (M ou F):");   
    total++;
    if (idade >= 18) {
      maiores++;
    }
    idade = lerInteiro("Digite a idade (0 para encerrar):");
  }
  mostrar("Pessoas cadastradas: " + total);
  mostrar("Maiores de idade: " + maiores);
}


// bloco 6 

// 33 - Leia uma nota e repita a leitura enquanto estiver fora de 0 a 10.
function exercicio33() {
  let nota;
  do {
    nota = lerNumero("Digite uma nota de 0 a 10:");
    if (nota < 0 || nota > 10) {
      alert("Nota fora do intervalo. Digite de 0 a 10.");
    }
  } while (nota < 0 || nota > 10);
  mostrar("Nota válida: " + nota);
}

// 34 - Leia uma senha e permita no máximo três tentativas (senha 2026).
function exercicio34() {
  let acertou = false;
  for (let tentativa = 1; tentativa <= 3; tentativa++) {
    const senha = lerTexto("Tentativa " + tentativa + " de 3. Digite a senha:");
    if (senha === "2026") {
      acertou = true;
      break;
    }
  }
  if (acertou) {
    mostrar("Acesso permitido");
  } else {
    mostrar("Acesso negado. Tentativas esgotadas");
  }
}

// 35 - Leia um número inteiro positivo e calcule seu fatorial.
function exercicio35() {
  const n = lerInteiro("Digite um número inteiro positivo:");
  if (n < 0) {
    mostrar("O número precisa ser positivo");
  } else {
    let fatorial = 1n;  
    for (let i = 2n; i <= BigInt(n); i++) {
      fatorial *= i;
    }
    mostrar(n + "! = " + fatorial);
  }
}

// 36 - Leia um número N e mostre todos os números pares de 0 até N.
function exercicio36() {
  const n = lerInteiro("Digite um número N:");
  if (n < 0) {
    mostrar("Digite um número maior ou igual a zero");
  } else {
    for (let i = 0; i <= n; i += 2) {
      mostrar(i);
    }
  }
}

// 37 - Leia um número N e some todos os múltiplos de 3 entre 1 e N.
function exercicio37() {
  const n = lerInteiro("Digite um número N:");
  if (n < 0) {
    mostrar("Digite um número maior ou igual a zero");
    return;
  }
  let soma = 0;
  for (let i = 3; i <= n; i += 3) {
    soma += i;
  }
  mostrar("Soma dos múltiplos de 3 entre 1 e " + n + ": " + soma);
}

// 38 - Leia um número inteiro e diga se ele é primo.
function exercicio38() {
  const n = lerInteiro("Digite um número inteiro:");
  if (n < 2) {
    mostrar(n + " não é primo");
    return;
  }
  let primo = true;
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) {
      primo = false;
      break;
    }
  }
  mostrar(primo ? (n + " é primo") : (n + " não é primo"));
}

// bloco 7

// 39 - Leia 8 números em um vetor e mostre todos na mesma ordem de leitura.
function exercicio39() {
  const numeros = [];
  for (let i = 0; i < 8; i++) {
    numeros.push(lerNumero("Digite o número " + (i + 1) + " de 8:"));
  }
  mostrar("Números na ordem de leitura:");
  for (let i = 0; i < numeros.length; i++) {
    mostrar(numeros[i]);
  }
}

// 40 - Leia 10 números em um vetor e informe o maior e sua posição.
function exercicio40() {
  const numeros = [];
  for (let i = 0; i < 10; i++) {
    numeros.push(lerNumero("Digite o número " + (i + 1) + " de 10:"));
  }
  let maior = numeros[0];
  let posicao = 0;
  for (let i = 1; i < numeros.length; i++) {
    if (numeros[i] > maior) {
      maior = numeros[i];
      posicao = i;
    }
  }
  mostrar("Maior número: " + maior);
  mostrar("Posição: " + (posicao + 1));  
}

// 41 - Leia 8 notas em um vetor e informe a média e quantas são maiores ou iguais a média.
function exercicio41() {
  const notas = [];
  let soma = 0;
  for (let i = 0; i < 8; i++) {
    const nota = lerNumero("Digite a nota " + (i + 1) + " de 8:");
    notas.push(nota);
    soma += nota;
  }
  const media = soma / notas.length;
  let quantidade = 0;
  for (let i = 0; i < notas.length; i++) {
    if (notas[i] >= media) {
      quantidade++;
    }
  }
  mostrar("Média: " + media.toFixed(2));
  mostrar("Notas maiores ou iguais à média: " + quantidade);
}

// 42 - Leia 10 números em um vetor e mostre-os na ordem inversa. 
function exercicio42() {
  const numeros = [];
  for (let i = 0; i < 10; i++) {
    numeros.push(lerNumero("Digite o número " + (i + 1) + " de 10:"));
  }
  mostrar("Números na ordem inversa:");
  for (let i = numeros.length - 1; i >= 0; i--) {
    mostrar(numeros[i]);
  }
}

// 43 - Leia dois vetores de 5 posições e gere um terceiro vetor com a soma das posições correspondentes.
function exercicio43() {
  const vetorA = [];
  const vetorB = [];
  const soma = [];
  for (let i = 0; i < 5; i++) {
    vetorA.push(lerNumero("Vetor A, posição " + (i + 1) + " de 5:"));
  }
  for (let i = 0; i < 5; i++) {
    vetorB.push(lerNumero("Vetor B, posição " + (i + 1) + " de 5:"));
  }
  for (let i = 0; i < 5; i++) {
    soma.push(vetorA[i] + vetorB[i]);
  }
  mostrar("Vetor A: " + vetorA.join(", "));
  mostrar("Vetor B: " + vetorB.join(", "));
  mostrar("Soma:    " + soma.join(", "));
}

// 44 - Leia uma matriz 3 por 3 e mostre a soma dos elementos da diagonal principal.
function exercicio44() {
  const matriz = [];
  for (let i = 0; i < 3; i++) {
    matriz.push([]);
    for (let j = 0; j < 3; j++) {
      matriz[i].push(lerNumero("Elemento da linha " + (i + 1) + ", coluna " + (j + 1) + ":"));
    }
  }
  mostrar("Matriz:");
  let somaDiagonal = 0;
  for (let i = 0; i < 3; i++) {
    mostrar(matriz[i].join("  "));
    somaDiagonal += matriz[i][i];   // diagonal principal: linha = coluna
  }
  mostrar("Soma da diagonal principal: " + somaDiagonal);
}

// bloco 8

// 45 - Crie uma função que receba dois números e retorne o maior deles. Use-a no programa principal.
function maiorDeDois(a, b) {
  if (a > b) {
    return a;
  }
  return b;
}

function exercicio45() {
  const x = lerNumero("Digite o primeiro número:");
  const y = lerNumero("Digite o segundo número:");
  mostrar("O maior é " + maiorDeDois(x, y));
}

// 46 - Crie uma função que receba um número inteiro e retorne verdadeiro se ele for par e falso caso contrário.
function ehPar(n) {
  return n % 2 === 0;
}

function exercicio46() {
  const n = lerInteiro("Digite um número inteiro:");
  if (ehPar(n)) {
    mostrar("Verdadeiro: " + n + " é par");
  } else {
    mostrar("Falso: " + n + " não é par");
  }
}

// 47 - Crie um procedimento para mostrar uma linha de 30 caracteres. 
// Use-o para organizar as saídas de um programa de notas.
function linha() {
  mostrar("-".repeat(30));
}

function exercicio47() {
  const nome = lerTexto("Digite o nome do aluno:");
  const n1 = lerNumero("Digite a nota 1:");
  const n2 = lerNumero("Digite a nota 2:");
  const n3 = lerNumero("Digite a nota 3:");
  const media = (n1 + n2 + n3) / 3;

  linha();
  mostrar("BOLETIM");
  linha();
  mostrar("Aluno: " + nome);
  mostrar("Notas: " + n1 + " | " + n2 + " | " + n3);
  mostrar("Média: " + media.toFixed(2));
  linha();
}

// 48 - Desafio: cadastre nome e três notas de 5 alunos em vetores. 
//  Mostre cada média, o maior resultado da turma e a quantidade de aprovados com média maior ou igual a 6.
function exercicio48() {
  const nomes = [];
  const notas1 = [];
  const notas2 = [];
  const notas3 = [];
  const medias = [];

  // Cadastro dos 5 alunos
  for (let i = 0; i < 5; i++) {
    nomes.push(lerTexto("Aluno " + (i + 1) + " de 5. Digite o nome:"));
    notas1.push(lerNumero("Nota 1 de " + nomes[i] + ":"));
    notas2.push(lerNumero("Nota 2 de " + nomes[i] + ":"));
    notas3.push(lerNumero("Nota 3 de " + nomes[i] + ":"));
    medias.push((notas1[i] + notas2[i] + notas3[i]) / 3);
  }

  // Resultados
  linha();
  mostrar("MÉDIAS DA TURMA");
  linha();
  let posicaoMaior = 0;
  let aprovados = 0;
  for (let i = 0; i < 5; i++) {
    mostrar(nomes[i] + ": " + medias[i].toFixed(2));
    if (medias[i] > medias[posicaoMaior]) {
      posicaoMaior = i;
    }
    if (medias[i] >= 6) {
      aprovados++;
    }
  }
  linha();
  mostrar("Maior resultado: " + nomes[posicaoMaior] + " (" + medias[posicaoMaior].toFixed(2) + ")");
  mostrar("Aprovados (média >= 6): " + aprovados);
  linha();
}

// menu: escolhe qual exercício executar

const exercicios = [
  exercicio01, exercicio02, exercicio03, exercicio04, exercicio05, exercicio06,
  exercicio07, exercicio08, exercicio09, exercicio10, exercicio11, exercicio12,
  exercicio13, exercicio14, exercicio15, exercicio16, exercicio17, exercicio18,
  exercicio19, exercicio20, exercicio21, exercicio22, exercicio23, exercicio24,
  exercicio25, exercicio26, exercicio27, exercicio28, exercicio29, exercicio30,
  exercicio31, exercicio32, exercicio33, exercicio34, exercicio35, exercicio36,
  exercicio37, exercicio38, exercicio39, exercicio40, exercicio41, exercicio42,
  exercicio43, exercicio44, exercicio45, exercicio46, exercicio47, exercicio48
];

function menu() {
  const numero = lerInteiro("Qual exercício deseja executar? (1 a 48)");
  limparSaida();
  if (numero >= 1 && numero <= 48) {
    mostrar("=== Exercício " + numero + " ===");
    exercicios[numero - 1]();
  } else {
    mostrar("Exercício inválido. Escolha de 1 a 48.");
  }
}