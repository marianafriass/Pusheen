function cambiarPusheen(tipo) {
    const personaje = document.getElementById('personaje');
    
    switch(tipo) {
        case 'unicorn':
            personaje.src = 'unicornio.png';
            document.body.style.backgroundColor = "#E8D3FF";
            break;
        case 'chef':
            personaje.src = 'chef.png';
            document.body.style.backgroundColor = "#FFE5D9";
            break;
        case 'detective':
            personaje.src = 'detective.png';
            document.body.style.backgroundColor = "#D4F0F0";
            break;
        case 'gamer':
            personaje.src = 'gamer.png';
            document.body.style.backgroundColor = "#B5EAD7";
            break;
        default:
            personaje.src = 'default.png';
            document.body.style.backgroundColor = "#FFE2E2";
    }
}