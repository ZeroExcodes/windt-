console.log("Main.js loaded");
// Window management
let zIndexCounter = 100;
let draggedWindow = null;
let offsetX = 0;
let offsetY = 0;


        // Initialize
document.querySelectorAll('.desktop-icon, .menu-item').forEach(icon => {
            icon.addEventListener('click', () => {
                const windowId = icon.dataset.window + '-window';
                openWindow(windowId);
            });
        });

        function openWindow(windowId) {
            const window = document.getElementById(windowId);
            if (window) {
                window.classList.add('active');
                window.style.zIndex = ++zIndexCounter;
                updateTaskbar();
            }
        }

        // Window controls
        document.querySelectorAll('.window-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const action = btn.dataset.action;
                const window = btn.closest('.window');
                
                if (action === 'close') {
                    window.classList.remove('active');
                } else if (action === 'minimize') {
                    window.classList.remove('active');
                }
                updateTaskbar();
            });
        });

        // Drag functionality
        document.querySelectorAll('.window-header').forEach(header => {
            header.addEventListener('mousedown', (e) => {
                if (e.target.classList.contains('window-btn')) return;
                
                draggedWindow = header.closest('.window');
                draggedWindow.style.zIndex = ++zIndexCounter;
                
                const rect = draggedWindow.getBoundingClientRect();
                offsetX = e.clientX - rect.left;
                offsetY = e.clientY - rect.top;
            });
        });

        document.addEventListener('mousemove', (e) => {
            if (draggedWindow) {
                const x = e.clientX - offsetX;
                const y = e.clientY - offsetY;
                
                draggedWindow.style.left = Math.max(0, Math.min(x, window.innerWidth - draggedWindow.offsetWidth)) + 'px';
                draggedWindow.style.top = Math.max(0, Math.min(y, window.innerHeight - 60)) + 'px';
            }
        });

        document.addEventListener('mouseup', () => {
            draggedWindow = null;
        });

        // Taskbar
        document.querySelectorAll('.taskbar-app').forEach(app => {
            app.addEventListener('click', () => {
                const windowId = app.dataset.window + '-window';
                const window = document.getElementById(windowId);
                
                if (window.classList.contains('active')) {
                    window.classList.remove('active');
                } else {
                    openWindow(windowId);
                }
                updateTaskbar();
            });
        });

        function updateTaskbar() {
            document.querySelectorAll('.taskbar-app').forEach(app => {
                const windowId = app.dataset.window + '-window';
                const window = document.getElementById(windowId);
                
                if (window.classList.contains('active')) {
                    app.classList.add('active');
                } else {
                    app.classList.remove('active');
                }
            });
        }

        // Start menu
        const startBtn = document.getElementById('startBtn');
        const startMenu = document.getElementById('startMenu');

        startBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            startMenu.classList.toggle('active');
        });

        document.addEventListener('click', (e) => {
            if (!startMenu.contains(e.target) && e.target !== startBtn) {
                startMenu.classList.remove('active');
            }
        });

        // Clock
        function updateClock() {
            const now = new Date();
            const hours = String(now.getHours()).padStart(2, '0');
            const minutes = String(now.getMinutes()).padStart(2, '0');
            document.getElementById('clock').textContent = `${hours}:${minutes}`;
        }
        updateClock();
        setInterval(updateClock, 1000);

        // Form submission
        document.querySelector('.contact-form').addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Message sent! (This is a demo - connect to your backend)');
        });

        // Open About window on load
        setTimeout(() => openWindow('about-window'), 500);