function navigate(screenId) {
    
    const screens = document.querySelectorAll('.screen');
    
    screens.forEach(screen => {
        
        screen.classList.remove('active');
        
    });

    const targetScreen = document.getElementById(screenId);
    
    if (targetScreen) {
        
        targetScreen.classList.add('active');
        
        targetScreen.scrollTop = 0; 
        
    }
}

function filterByH3() {
    
    const input = document.getElementById('searchInput');
    
    const filtro = input.value.toLowerCase();
    
    const cards = document.querySelectorAll('.feed .card');
    
    cards.forEach(card => {
        
        const h3 = card.querySelector('h3');
        
        if (h3) {
            
            const titulo = h3.textContent || h3.innerText;
            
            if (titulo.toLowerCase().includes(filtro)) {
                
                card.style.display = ""; 
                
            } else {
                
                card.style.display = "none"; 
                
            }
        }
    });
}