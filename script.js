// AMW Dashboard - JavaScript Principal
class AMWDashboard {
    constructor() {
        this.init();
        this.loadSavedData();
        this.bindEvents();
        this.updateStats();
    }

    init() {
        // Configuração inicial
        console.log('AMW Dashboard inicializado');
        
        // Carregar dados salvos do localStorage
        this.savedData = this.loadSavedData();
        
        // Configurar estado inicial dos checkboxes
        this.initializeCheckboxes();
        
        // Definir qual aba fica expandida por padrão (prioridades atuais)
        this.expandPriorities();
    }

    bindEvents() {
        // Event listeners para toggle dos cards
        document.querySelectorAll('.aba-header').forEach(header => {
            header.addEventListener('click', (e) => {
                if (!e.target.classList.contains('toggle-btn')) {
                    this.toggleCard(e.currentTarget.closest('.aba-card'));
                }
            });
        });

        // Event listener para botão toggle
        document.querySelectorAll('.toggle-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const card = e.target.closest('.aba-card');
                this.toggleCard(card);
            });
        });

        // Event listeners para filtros
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.setActiveFilter(e.target);
                this.applyFilter(e.target.dataset.filter);
            });
        });

        // Event listeners para checkboxes
        document.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
            checkbox.addEventListener('change', (e) => {
                this.saveTaskState(e.target);
                this.updateStats();
                this.updateTaskCount(e.target.closest('.aba-card'));
            });
        });

        // Event listeners para priority cards
        document.querySelectorAll('.priority-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const priorityText = card.querySelector('span').textContent;
                this.scrollToPriority(priorityText);
            });
        });
    }

    toggleCard(card) {
        const content = card.querySelector('.aba-content');
        const toggleBtn = card.querySelector('.toggle-btn');
        
        if (content.classList.contains('show')) {
            content.classList.remove('show');
            toggleBtn.classList.remove('rotated');
        } else {
            content.classList.add('show');
            toggleBtn.classList.add('rotated');
        }
    }

    setActiveFilter(activeBtn) {
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        activeBtn.classList.add('active');
    }

    applyFilter(filter) {
        const abaCards = document.querySelectorAll('.aba-card');
        const taskItems = document.querySelectorAll('.task-item');
        
        abaCards.forEach(card => {
            if (filter === 'all') {
                card.classList.remove('hidden');
            } else {
                const hasMatchingTasks = card.querySelectorAll(`[data-priority="${filter}"]`).length > 0;
                if (hasMatchingTasks) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            }
        });

        // Também filtrar tasks individuais
        taskItems.forEach(task => {
            if (filter === 'all') {
                task.classList.remove('hidden');
            } else {
                if (task.dataset.priority === filter) {
                    task.classList.remove('hidden');
                } else {
                    task.classList.add('hidden');
                }
            }
        });
    }

    updateStats() {
        const totalTasks = document.querySelectorAll('input[type="checkbox"]').length;
        const completedTasks = document.querySelectorAll('input[type="checkbox"]:checked').length;
        const progressPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

        // Atualizar DOM
        document.getElementById('totalTasks').textContent = totalTasks;
        document.getElementById('completedTasks').textContent = completedTasks;
        document.getElementById('progressPercent').textContent = `${progressPercent}%`;
        
        // Atualizar barra de progresso
        const progressFill = document.getElementById('progressFill');
        progressFill.style.width = `${progressPercent}%`;

        // Salvar progresso no localStorage
        this.saveProgress(progressPercent);
    }

    updateTaskCount(abaCard) {
        const totalTasks = abaCard.querySelectorAll('input[type="checkbox"]').length;
        const completedTasks = abaCard.querySelectorAll('input[type="checkbox"]:checked').length;
        const taskCountElement = abaCard.querySelector('.task-count');
        
        taskCountElement.textContent = `${completedTasks}/${totalTasks} tarefas`;
        
        // Adicionar classe visual se todas as tarefas estiverem completas
        if (completedTasks === totalTasks && totalTasks > 0) {
            abaCard.classList.add('completed');
        } else {
            abaCard.classList.remove('completed');
        }
    }

    initializeCheckboxes() {
        // Inicializar todos os contadores de tarefas
        document.querySelectorAll('.aba-card').forEach(card => {
            this.updateTaskCount(card);
        });

        // Restaurar estado salvo dos checkboxes
        Object.keys(this.savedData).forEach(taskId => {
            const checkbox = document.getElementById(taskId);
            if (checkbox) {
                checkbox.checked = this.savedData[taskId];
            }
        });
    }

    saveTaskState(checkbox) {
        const taskId = checkbox.id;
        const isChecked = checkbox.checked;
        
        // Salvar no localStorage
        localStorage.setItem(`amw_task_${taskId}`, JSON.stringify(isChecked));
        
        // Também salvar em um objeto para facilitar acesso
        if (!this.savedData) this.savedData = {};
        this.savedData[taskId] = isChecked;
    }

    saveProgress(progressPercent) {
        localStorage.setItem('amw_progress', JSON.stringify(progressPercent));
    }

    loadSavedData() {
        // Carregar estado das tarefas
        const savedTasks = {};
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key.startsWith('amw_task_')) {
                const taskId = key.replace('amw_task_', '');
                try {
                    savedTasks[taskId] = JSON.parse(localStorage.getItem(key));
                } catch (e) {
                    console.warn('Erro ao carregar dados salvos para', taskId);
                }
            }
        }
        return savedTasks;
    }

    expandPriorities() {
        // Expandir automaticamente a seção de prioridades atuais
        const prioritySection = document.querySelector('.priority-section');
        if (prioritySection) {
            prioritySection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    scrollToPriority(priorityText) {
        // Mapear textos das prioridades para as abas correspondentes
        const priorityMap = {
            'Aplicativo & Devocional': '1',
            'Linha Editorial': '2',
            'Viagem Israel': '17',
            'Media Kits': '11',
            'Estrutura Espiritual': '12',
            'Contador (Quinta)': '7',
            'Site - Follow-up Jalen': '10'
        };

        const abaNumber = priorityMap[priorityText];
        if (abaNumber) {
            const abaCard = document.querySelector(`[data-aba="${abaNumber}"]`);
            if (abaCard) {
                abaCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
                
                // Expandir o card se estiver colapsado
                const content = abaCard.querySelector('.aba-content');
                const toggleBtn = abaCard.querySelector('.toggle-btn');
                if (!content.classList.contains('show')) {
                    content.classList.add('show');
                    toggleBtn.classList.add('rotated');
                }
                
                // Highlight temporário
                abaCard.style.transform = 'scale(1.02)';
                setTimeout(() => {
                    abaCard.style.transform = '';
                }, 1000);
            }
        }
    }

    // Método para exportar dados
    exportData() {
        const data = {
            tasks: this.savedData,
            progress: localStorage.getItem('amw_progress'),
            exportDate: new Date().toISOString()
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `amw-dashboard-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
    }

    // Método para limpar dados
    clearAllData() {
        if (confirm('Tem certeza que deseja limpar todos os dados salvos? Esta ação não pode ser desfeita.')) {
            const keysToRemove = [];
            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i);
                if (key.startsWith('amw_')) {
                    keysToRemove.push(key);
                }
            }
            
            keysToRemove.forEach(key => localStorage.removeItem(key));
            
            // Resetar checkboxes
            document.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
                checkbox.checked = false;
            });
            
            // Recalcular estatísticas
            this.updateStats();
            document.querySelectorAll('.aba-card').forEach(card => {
                this.updateTaskCount(card);
            });
            
            alert('Todos os dados foram limpos com sucesso!');
        }
    }
}

// Funcionalidades adicionais e utilitários
class AMWUtils {
    static formatDate(date) {
        return new Intl.DateTimeFormat('pt-BR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        }).format(date);
    }

    static showNotification(message, type = 'info') {
        // Criar elemento de notificação
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        // Estilos inline para a notificação
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            padding: '15px 20px',
            borderRadius: '10px',
            color: 'white',
            fontWeight: '500',
            zIndex: '10000',
            transform: 'translateX(100%)',
            transition: 'transform 0.3s ease',
            maxWidth: '300px'
        });

        // Cores baseadas no tipo
        const colors = {
            info: '#3b82f6',
            success: '#10b981',
            warning: '#f59e0b',
            error: '#ef4444'
        };
        notification.style.backgroundColor = colors[type] || colors.info;

        document.body.appendChild(notification);

        // Animar entrada
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);

        // Remover após 3 segundos
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }

    static addKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Ctrl/Cmd + E para exportar dados
            if ((e.ctrlKey || e.metaKey) && e.key === 'e') {
                e.preventDefault();
                dashboard.exportData();
                AMWUtils.showNotification('Dados exportados com sucesso!', 'success');
            }
            
            // Ctrl/Cmd + R para limpar dados
            if ((e.ctrlKey || e.metaKey) && e.key === 'r') {
                e.preventDefault();
                dashboard.clearAllData();
            }
            
            // ESC para colapsar todas as abas
            if (e.key === 'Escape') {
                document.querySelectorAll('.aba-content.show').forEach(content => {
                    content.classList.remove('show');
                    content.closest('.aba-card').querySelector('.toggle-btn').classList.remove('rotated');
                });
            }
        });
    }
}

// Inicialização quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
    window.dashboard = new AMWDashboard();
    AMWUtils.addKeyboardShortcuts();
    
    // Mostrar notificação de boas-vindas
    setTimeout(() => {
        AMWUtils.showNotification('Dashboard AMW carregado com sucesso!', 'success');
    }, 500);
    
    console.log('🎯 AMW Dashboard totalmente carregado!');
    console.log('⌨️  Atalhos: Ctrl+E (exportar), Ctrl+R (limpar), ESC (colapsar)');
});

// Service Worker para cache (opcional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registrado com sucesso:', registration);
            })
            .catch(error => {
                console.log('Falha ao registrar SW:', error);
            });
    });
}

