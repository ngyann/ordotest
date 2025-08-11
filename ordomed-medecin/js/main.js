// OrdoMed - Système de gestion des prescriptions médicales
// JavaScript principal pour l'interface utilisateur

// Namespace global pour OrdoMed
window.OrdoMed = {
    // Configuration
    config: {
        apiUrl: '/api',
        version: '1.0.0',
        debug: true
    },
    
    // Modules
    sidebar: {},
    toast: {},
    modal: {},
    utils: {},
    search: {},
    forms: {},
    charts: {},
    ai: {}
};

// Module Sidebar
OrdoMed.sidebar = {
    isOpen: false,
    
    toggle: function() {
        const sidebar = document.querySelector('.sidebar');
        const overlay = document.querySelector('.mobile-overlay');
        
        if (this.isOpen) {
            this.close();
        } else {
            this.open();
        }
    },
    
    open: function() {
        const sidebar = document.querySelector('.sidebar');
        const overlay = document.querySelector('.mobile-overlay');
        
        sidebar.classList.add('open');
        overlay.classList.add('active');
        this.isOpen = true;
        
        // Fermer en cliquant sur l'overlay
        overlay.addEventListener('click', () => this.close());
    },
    
    close: function() {
        const sidebar = document.querySelector('.sidebar');
        const overlay = document.querySelector('.mobile-overlay');
        
        sidebar.classList.remove('open');
        overlay.classList.remove('active');
        this.isOpen = false;
    }
};

// Module Toast (notifications)
OrdoMed.toast = {
    container: null,
    
    init: function() {
        // Créer le conteneur de toasts s'il n'existe pas
        if (!this.container) {
            this.container = document.createElement('div');
            this.container.className = 'toast-container';
            this.container.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                z-index: 10000;
                display: flex;
                flex-direction: column;
                gap: 10px;
                pointer-events: none;
            `;
            document.body.appendChild(this.container);
        }
    },
    
    show: function(message, type = 'info', duration = 3000) {
        this.init();
        
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.style.cssText = `
            background: var(--pure-white);
            border-radius: var(--border-radius);
            padding: var(--spacing-md);
            box-shadow: var(--shadow-medium);
            border-left: 4px solid var(--primary-blue);
            max-width: 300px;
            pointer-events: auto;
            transform: translateX(100%);
            transition: transform 0.3s ease;
            display: flex;
            align-items: center;
            gap: var(--spacing-sm);
        `;
        
        // Couleurs selon le type
        const colors = {
            success: 'var(--mint-green)',
            error: 'var(--soft-red)',
            warning: 'var(--warning)',
            info: 'var(--primary-blue)'
        };
        
        toast.style.borderLeftColor = colors[type] || colors.info;
        
        // Icônes selon le type
        const icons = {
            success: '✅',
            error: '❌',
            warning: '⚠️',
            info: 'ℹ️'
        };
        
        toast.innerHTML = `
            <span style="font-size: 16px;">${icons[type] || icons.info}</span>
            <span style="flex: 1; color: var(--dark-gray);">${message}</span>
            <button onclick="this.parentElement.remove()" style="
                background: none;
                border: none;
                color: var(--text-gray);
                cursor: pointer;
                font-size: 18px;
                padding: 0;
                width: 20px;
                height: 20px;
                display: flex;
                align-items: center;
                justify-content: center;
            ">×</button>
        `;
        
        this.container.appendChild(toast);
        
        // Animation d'entrée
        setTimeout(() => {
            toast.style.transform = 'translateX(0)';
        }, 10);
        
        // Suppression automatique
        setTimeout(() => {
            toast.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (toast.parentElement) {
                    toast.remove();
                }
            }, 300);
        }, duration);
    }
};

// Module Modal
OrdoMed.modal = {
    create: function(title, content, options = {}) {
        const modal = document.createElement('div');
        modal.className = 'modal-overlay';
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;
        
        const modalContent = document.createElement('div');
        modalContent.className = 'modal-content';
        modalContent.style.cssText = `
            background: var(--pure-white);
            border-radius: var(--border-radius);
            padding: var(--spacing-lg);
            max-width: ${options.maxWidth || '500px'};
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
            transform: scale(0.9);
            transition: transform 0.3s ease;
        `;
        
        modalContent.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--spacing-md);">
                <h3 style="margin: 0; color: var(--dark-gray);">${title}</h3>
                <button onclick="this.closest('.modal-overlay').remove()" style="
                    background: none;
                    border: none;
                    font-size: 24px;
                    cursor: pointer;
                    color: var(--text-gray);
                ">×</button>
            </div>
            <div>${content}</div>
        `;
        
        modal.appendChild(modalContent);
        document.body.appendChild(modal);
        
        // Animation d'ouverture
        setTimeout(() => {
            modal.style.opacity = '1';
            modalContent.style.transform = 'scale(1)';
        }, 10);
        
        // Fermer en cliquant sur l'overlay
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });
        
        return modal;
    },
    
    confirm: function(message, onConfirm, onCancel) {
        const content = `
            <p style="margin-bottom: var(--spacing-lg); color: var(--dark-gray);">${message}</p>
            <div style="display: flex; gap: var(--spacing-sm); justify-content: flex-end;">
                <button class="btn btn-ghost" onclick="this.closest('.modal-overlay').remove(); ${onCancel ? 'onCancel()' : ''}">
                    Annuler
                </button>
                <button class="btn btn-primary" onclick="this.closest('.modal-overlay').remove(); ${onConfirm}">
                    Confirmer
                </button>
            </div>
        `;
        
        return this.create('Confirmation', content);
    }
};

// Module Recherche
OrdoMed.search = {
    init: function() {
        const searchInputs = document.querySelectorAll('.header-search input');
        searchInputs.forEach(input => {
            input.addEventListener('input', this.debounce((e) => {
                this.performSearch(e.target.value);
            }, 300));
        });
    },
    
    performSearch: function(query) {
        if (query.length < 2) return;
        
        // Simulation de recherche
        console.log('Recherche:', query);
        
        // Ici on pourrait implémenter une vraie recherche
        const results = this.mockSearch(query);
        this.displayResults(results);
    },
    
    mockSearch: function(query) {
        const mockData = [
            { type: 'patient', name: 'Marie Dupont', id: '001' },
            { type: 'patient', name: 'Pierre Martin', id: '002' },
            { type: 'medication', name: 'Paracétamol', id: 'med001' },
            { type: 'medication', name: 'Ibuprofène', id: 'med002' }
        ];
        
        return mockData.filter(item => 
            item.name.toLowerCase().includes(query.toLowerCase())
        );
    },
    
    displayResults: function(results) {
        // Afficher les résultats dans une dropdown
        console.log('Résultats:', results);
    },
    
    debounce: function(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
};

// Module Formulaires
OrdoMed.forms = {
    validate: function(form) {
        const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!input.value.trim()) {
                this.showFieldError(input, 'Ce champ est requis');
                isValid = false;
            } else {
                this.clearFieldError(input);
            }
        });
        
        return isValid;
    },
    
    showFieldError: function(field, message) {
        this.clearFieldError(field);
        
        const error = document.createElement('div');
        error.className = 'field-error';
        error.style.cssText = `
            color: var(--soft-red);
            font-size: var(--font-size-small);
            margin-top: var(--spacing-xs);
        `;
        error.textContent = message;
        
        field.style.borderColor = 'var(--soft-red)';
        field.parentNode.appendChild(error);
    },
    
    clearFieldError: function(field) {
        const error = field.parentNode.querySelector('.field-error');
        if (error) {
            error.remove();
        }
        field.style.borderColor = '';
    },
    
    serialize: function(form) {
        const formData = new FormData(form);
        const data = {};
        
        for (let [key, value] of formData.entries()) {
            data[key] = value;
        }
        
        return data;
    }
};

// Module Graphiques
OrdoMed.charts = {
    createLineChart: function(canvas, data, options = {}) {
        const ctx = canvas.getContext('2d');
        const width = canvas.width;
        const height = canvas.height;
        
        // Effacer le canvas
        ctx.clearRect(0, 0, width, height);
        
        // Configuration par défaut
        const config = {
            padding: 40,
            gridColor: '#e0e0e0',
            lineColor: '#1abc9c',
            pointColor: '#0052cc',
            ...options
        };
        
        // Calculer les dimensions du graphique
        const chartWidth = width - config.padding * 2;
        const chartHeight = height - config.padding * 2;
        
        // Trouver les valeurs min/max
        const values = data.map(d => d.value);
        const minValue = Math.min(...values);
        const maxValue = Math.max(...values);
        const valueRange = maxValue - minValue;
        
        // Dessiner la grille
        ctx.strokeStyle = config.gridColor;
        ctx.lineWidth = 1;
        
        // Lignes horizontales
        for (let i = 0; i <= 5; i++) {
            const y = config.padding + (chartHeight / 5) * i;
            ctx.beginPath();
            ctx.moveTo(config.padding, y);
            ctx.lineTo(width - config.padding, y);
            ctx.stroke();
        }
        
        // Lignes verticales
        for (let i = 0; i <= data.length - 1; i++) {
            const x = config.padding + (chartWidth / (data.length - 1)) * i;
            ctx.beginPath();
            ctx.moveTo(x, config.padding);
            ctx.lineTo(x, height - config.padding);
            ctx.stroke();
        }
        
        // Dessiner la ligne
        ctx.strokeStyle = config.lineColor;
        ctx.lineWidth = 2;
        ctx.beginPath();
        
        data.forEach((point, index) => {
            const x = config.padding + (chartWidth / (data.length - 1)) * index;
            const y = height - config.padding - ((point.value - minValue) / valueRange) * chartHeight;
            
            if (index === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        });
        
        ctx.stroke();
        
        // Dessiner les points
        ctx.fillStyle = config.pointColor;
        data.forEach((point, index) => {
            const x = config.padding + (chartWidth / (data.length - 1)) * index;
            const y = height - config.padding - ((point.value - minValue) / valueRange) * chartHeight;
            
            ctx.beginPath();
            ctx.arc(x, y, 4, 0, 2 * Math.PI);
            ctx.fill();
        });
    },
    
    createBarChart: function(canvas, data, options = {}) {
        const ctx = canvas.getContext('2d');
        const width = canvas.width;
        const height = canvas.height;
        
        // Effacer le canvas
        ctx.clearRect(0, 0, width, height);
        
        // Configuration par défaut
        const config = {
            padding: 40,
            barColor: '#1abc9c',
            ...options
        };
        
        // Calculer les dimensions
        const chartWidth = width - config.padding * 2;
        const chartHeight = height - config.padding * 2;
        const barWidth = chartWidth / data.length * 0.8;
        const barSpacing = chartWidth / data.length * 0.2;
        
        // Trouver la valeur max
        const maxValue = Math.max(...data.map(d => d.value));
        
        // Dessiner les barres
        ctx.fillStyle = config.barColor;
        data.forEach((item, index) => {
            const barHeight = (item.value / maxValue) * chartHeight;
            const x = config.padding + index * (barWidth + barSpacing) + barSpacing / 2;
            const y = height - config.padding - barHeight;
            
            ctx.fillRect(x, y, barWidth, barHeight);
        });
    }
};

// Module IA
OrdoMed.ai = {
    analyzeInteractions: function(medications) {
        // Simulation d'analyse IA
        return new Promise((resolve) => {
            setTimeout(() => {
                const interactions = [];
                
                // Logique simplifiée de détection d'interactions
                if (medications.includes('warfarine') && medications.includes('aspirine')) {
                    interactions.push({
                        severity: 'critical',
                        drugs: ['warfarine', 'aspirine'],
                        description: 'Risque hémorragique majeur'
                    });
                }
                
                resolve(interactions);
            }, 1000);
        });
    },
    
    generateRecommendations: function(patientData) {
        // Simulation de génération de recommandations
        return new Promise((resolve) => {
            setTimeout(() => {
                const recommendations = [
                    {
                        type: 'dosage',
                        confidence: 0.85,
                        description: 'Réduction de posologie recommandée'
                    }
                ];
                
                resolve(recommendations);
            }, 1500);
        });
    },
    
    predictOutcome: function(treatment, patientProfile) {
        // Simulation de prédiction d'efficacité
        return new Promise((resolve) => {
            setTimeout(() => {
                const prediction = {
                    efficacy: Math.random() * 0.3 + 0.7, // 70-100%
                    sideEffects: Math.random() * 0.2, // 0-20%
                    confidence: Math.random() * 0.2 + 0.8 // 80-100%
                };
                
                resolve(prediction);
            }, 800);
        });
    }
};

// Module Utilitaires
OrdoMed.utils = {
    formatDate: function(date) {
        return new Intl.DateTimeFormat('fr-FR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        }).format(new Date(date));
    },
    
    formatTime: function(date) {
        return new Intl.DateTimeFormat('fr-FR', {
            hour: '2-digit',
            minute: '2-digit'
        }).format(new Date(date));
    },
    
    formatDateTime: function(date) {
        return this.formatDate(date) + ' ' + this.formatTime(date);
    },
    
    debounce: function(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },
    
    throttle: function(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },
    
    generateId: function() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    },
    
    sanitizeHtml: function(str) {
        const temp = document.createElement('div');
        temp.textContent = str;
        return temp.innerHTML;
    },
    
    copyToClipboard: function(text) {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(text).then(() => {
                OrdoMed.toast.show('Copié dans le presse-papiers', 'success');
            });
        } else {
            // Fallback pour les navigateurs plus anciens
            const textArea = document.createElement('textarea');
            textArea.value = text;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            OrdoMed.toast.show('Copié dans le presse-papiers', 'success');
        }
    },
    
    downloadFile: function(content, filename, contentType = 'text/plain') {
        const blob = new Blob([content], { type: contentType });
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
    }
};

// Fonctions globales utiles
window.showPatientDetails = function(patientId) {
    const content = `
        <div style="text-align: center; padding: var(--spacing-lg);">
            <div style="font-size: 48px; margin-bottom: var(--spacing-md);">👤</div>
            <h4>Détails du patient #${patientId}</h4>
            <p>Fonctionnalité en cours de développement...</p>
        </div>
    `;
    OrdoMed.modal.create('Patient', content, { maxWidth: '600px' });
};

window.editPatient = function(patientId) {
    OrdoMed.toast.show(`Édition du patient #${patientId}`, 'info');
};

window.deletePatient = function(patientId) {
    OrdoMed.modal.confirm(
        `Êtes-vous sûr de vouloir supprimer le patient #${patientId} ?`,
        `OrdoMed.toast.show('Patient supprimé', 'success')`,
        `OrdoMed.toast.show('Suppression annulée', 'info')`
    );
};

window.createPrescription = function(patientId) {
    OrdoMed.toast.show(`Nouvelle prescription pour le patient #${patientId}`, 'info');
    // Rediriger vers la page de prescription
    setTimeout(() => {
        window.location.href = 'prescriptions.html';
    }, 1000);
};

// Initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', function() {
    // Initialiser les modules
    OrdoMed.toast.init();
    OrdoMed.search.init();
    
    // Gestion responsive du sidebar
    function handleResize() {
        if (window.innerWidth > 768 && OrdoMed.sidebar.isOpen) {
            OrdoMed.sidebar.close();
        }
    }
    
    window.addEventListener('resize', OrdoMed.utils.debounce(handleResize, 250));
    
    // Gestion des liens de navigation
    const navLinks = document.querySelectorAll('.nav-item');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            // Fermer le sidebar sur mobile après clic
            if (window.innerWidth <= 768) {
                setTimeout(() => OrdoMed.sidebar.close(), 100);
            }
        });
    });
    
    // Initialiser les graphiques si présents
    const charts = document.querySelectorAll('canvas[data-chart]');
    charts.forEach(canvas => {
        const chartType = canvas.dataset.chart;
        const chartData = JSON.parse(canvas.dataset.data || '[]');
        
        if (chartType === 'line') {
            OrdoMed.charts.createLineChart(canvas, chartData);
        } else if (chartType === 'bar') {
            OrdoMed.charts.createBarChart(canvas, chartData);
        }
    });
    
    // Gestion des formulaires
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (OrdoMed.forms.validate(form)) {
                const data = OrdoMed.forms.serialize(form);
                console.log('Données du formulaire:', data);
                OrdoMed.toast.show('Formulaire soumis avec succès', 'success');
            } else {
                OrdoMed.toast.show('Veuillez corriger les erreurs', 'error');
            }
        });
    });
    
    // Animation d'entrée pour les éléments
    const animatedElements = document.querySelectorAll('.stat-card, .card, .panel');
    animatedElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'all 0.3s ease';
        
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 100);
    });
    
    // Message de bienvenue
    setTimeout(() => {
        OrdoMed.toast.show('Bienvenue dans OrdoMed !', 'success');
    }, 1000);
    
    // Simulation de données en temps réel
    setInterval(() => {
        // Mettre à jour les métriques en temps réel
        const metrics = document.querySelectorAll('.metric-value');
        metrics.forEach(metric => {
            const currentValue = parseInt(metric.textContent);
            if (!isNaN(currentValue)) {
                const variation = Math.floor(Math.random() * 10) - 5;
                const newValue = Math.max(0, currentValue + variation);
                metric.textContent = newValue;
            }
        });
    }, 30000); // Toutes les 30 secondes
});

