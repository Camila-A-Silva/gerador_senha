const app = () => {
    // Criando os elementos via JavaScript para manter o código funcional
    const containerData = document.createElement('div');
    const containerHora = document.createElement('div');
    const containerDiaSemana = document.createElement('div');

    function criarElementos() {
        // Adicionando-os ao corpo da página
        document.body.appendChild(containerData);
        document.body.appendChild(containerHora);
        document.body.appendChild(containerDiaSemana);
    };

 
    function atualizarRelogio() {
        const agora = new Date();

        // Atualiza apenas o conteúdo de cada container
        containerData.textContent = agora.toLocaleDateString();
        containerHora.textContent = agora.toLocaleTimeString();
        containerDiaSemana.textContent = agora.toLocaleString('pt-br', {weekday: 'long'});
    };


    function aplicarEstilos() {
        document.body.style.display = 'flex';
        document.body.style.flexDirection = 'column';
        document.body.style.justifyContent = 'center';
        document.body.style.alignItems = 'center';
        document.body.style.height = '100vh';
        document.body.style.margin = '0'; // Centraliza na tela toda
        // Formatar a fonte
        document.body.style.fontSize = '80px'; // Um pouco menor para caber os dois
        document.body.style.color = 'red'; 
        document.body.style.fontFamily = 'sans-serif';
    };

    // Inicialixação
    criarElementos();
    aplicarEstilos();
    atualizarRelogio(); // Iniciar imediatamente, sem esperar 1 segundo
    setInterval(atualizarRelogio, 1000); // Atualizar relogio a cada 1 segundo
};


app()

// Contador de números
// let contador = 0;
// const atualizarContador = () =>{

//     contador++
//      if (contador === 6){
//         contador = 0;
//      }

//     document.body.textContent = contador;

// };

// setInterval(atualizarContador, 1000);