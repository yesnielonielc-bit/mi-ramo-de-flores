const flowers = document.querySelectorAll('.flower-container');
const message = document.querySelector('.big-message');

flowers.forEach((flower, index) => {
    // Hace que cada flor empiece a crecer con un retraso
    setTimeout(() => {
        flower.classList.add('grow');
        
        // Después de que crezca el tallo, florece
        setTimeout(() => {
            flower.classList.add('bloom');
        }, 1000);

    }, index * 1000); // Aparece una nueva flor cada segundo
});

// Al final sale el mensaje
setTimeout(() => {
    message.classList.add('show');
}, (flowers.length * 1000) + 2500);