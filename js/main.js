const btnSaludo = document.getElementById('btnSaludo');
const btnColorFondo = document.getElementById('btnColorFondo');

const mostrarSaludo = () => {
    alert('¡Hola! Bienvenido a BlogDeCafé');
};

const cambiarColorFondo = () => {
    const letras = '0123456789ABCDEF';
    let color = '#';

    for (let i = 0; i < 6; i++) {
        color += letras[Math.floor(Math.random() * 16)];
    }

    document.body.style.backgroundColor = color;
};

btnSaludo.addEventListener('click', mostrarSaludo);
btnColorFondo.addEventListener('click', cambiarColorFondo);