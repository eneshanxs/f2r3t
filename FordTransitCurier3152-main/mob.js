document.addEventListener('DOMContentLoaded', function() {
    // Çıkış işlevselliği
    document.getElementById('logout-btn').addEventListener('click', function() {
        window.location.href = 'index.html';
    });
    
    // Yan menüyü açıp kapama (mobil uyumlu)
    document.getElementById('sidebar-toggle').addEventListener('click', function() {
        const sidebar = document.getElementById('sidebar');
        const isMobile = window.innerWidth < 768;
        
        if (isMobile) {
            sidebar.classList.toggle('active');
            
            // Mobil menü açıkken arkaplanı karartma
            if (sidebar.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
                const overlay = document.createElement('div');
                overlay.id = 'sidebar-overlay';
                overlay.style.position = 'fixed';
                overlay.style.top = '0';
                overlay.style.left = '0';
                overlay.style.width = '100%';
                overlay.style.height = '100%';
                overlay.style.backgroundColor = 'rgba(0,0,0,0.5)';
                overlay.style.zIndex = '999';
                overlay.addEventListener('click', function() {
                    sidebar.classList.remove('active');
                    document.body.removeChild(overlay);
                    document.body.style.overflow = 'auto';
                });
                document.body.appendChild(overlay);
            } else {
                const overlay = document.getElementById('sidebar-overlay');
                if (overlay) {
                    document.body.removeChild(overlay);
                }
                document.body.style.overflow = 'auto';
            }
        } else {
            // Masaüstü davranışı
            if (sidebar.style.display === 'none') {
                sidebar.style.display = 'block';
            } else {
                sidebar.style.display = 'none';
            }
        }
    });
    
    // Pencere boyutu değiştiğinde sidebar'ı sıfırla
    window.addEventListener('resize', function() {
        const sidebar = document.getElementById('sidebar');
        const overlay = document.getElementById('sidebar-overlay');
        
        if (window.innerWidth >= 768) {
            sidebar.style.display = 'block';
            sidebar.classList.remove('active');
            if (overlay) {
                document.body.removeChild(overlay);
            }
            document.body.style.overflow = 'auto';
        } else {
            sidebar.style.display = 'block';
        }
    });
});