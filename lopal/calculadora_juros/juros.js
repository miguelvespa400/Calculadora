function toggleCard(header) {
    const card = header.closest('.card');
    const content = card.querySelector('.card-content');
    const icon = header.querySelector('.card-icon');
    
    // Toggle a classe 'active' no card
    card.classList.toggle('active');
    
    // Animar o ícone
    if (card.classList.contains('active')) {
        icon.textContent = '−'; // Muda para menos quando aberto
        content.style.display = 'block';
    } else {
        icon.textContent = '+'; // Volta para mais quando fechado
        content.style.display = 'none';
    }
}

// Opcional: fechar todos os cards inicialmente
document.addEventListener('DOMContentLoaded', function() {
    const cardContents = document.querySelectorAll('.card-content');
    cardContents.forEach(content => {
        content.style.display = 'none';
    });
});
