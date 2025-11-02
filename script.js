let resu =document.getElementById('resultado');

const soma = () => {
    const n1 = parseFloat(document.getElementById('valor1').value);
    const n2 = parseFloat(document.getElementById('valor2').value);
   resu.textContent = "Resultado: " + (n1+n2);
}

const subtracao= () => {
    const n1 = parseFloat(document.getElementById('valor1').value);
    const n2 = parseFloat(document.getElementById('valor2').value);
   resu.textContent = "Resultado: " + (n1-n2);
}

const multiplicacao= () => {
    const n1 = parseFloat(document.getElementById('valor1').value);
    const n2 = parseFloat(document.getElementById('valor2').value);
    resu.textContent = "Resultado: " + (n1*n2);
}

const divisao= () => {
    const n1 = parseFloat(document.getElementById('valor1').value);
    const n2 = parseFloat(document.getElementById('valor2').value);
    resu.textContent = "Resultado: " + (n1/n2);
}

const arrayOriginal = document.getElementById("arrayOriginal");
const resultadoFiltro = document.getElementById("resultadoFiltro");
const botaoFiltrar = document.getElementById("botaoFiltrar");
const botaoMedia=document.getElementById("botaoMedia")

let numeros= [1,2,3,4,5,6,7,8,9,10];

const filtrarPares = () => {
  const pares = numeros.filter(num => num % 2 === 0);
  resultadoFiltro.textContent = "Pares: " + pares.join(", ");
}

const CalcMedia = () => {
    const media = numeros.reduce((acumulador,atual) => acumulador+atual,0)
    resultadoFiltro.textContent = "A média dos valores do Array é " + media
}