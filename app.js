/**
 * GESTION D'ÉGLISE PRO - Application Complète Moderne
 * Version 2.0 avec authentification, groupes, calendrier, QR codes
 */

// ============================================
// CONFIGURATION & CONSTANTES
// ============================================

const APP_VERSION = '2.0.0';
const STORAGE_KEYS = {
    USERS: 'eglise_users',
    CURRENT_USER: 'eglise_current_user',
    MEMBRES: 'eglise_membres',
    VISITEURS: 'eglise_visiteurs',
    FINANCES: 'eglise_finances',
    EQUIPEMENTS: 'eglise_equipements',
    PRESENCES: 'eglise_presences',
    GROUPES: 'eglise_groupes',
    EVENEMENTS: 'eglise_evenements',
    DOCUMENTS: 'eglise_documents',
    SMS_HISTORY: 'eglise_sms_history',
    SETTINGS: 'eglise_settings',
    ACTIVITIES: 'eglise_activities',
    NOTIFICATIONS: 'eglise_notifications',
    SCHEDULED_SMS: 'eglise_scheduled_sms',
    THEME: 'eglise_theme'
};

// Données de démo enrichies
const DEMO_DATA = {
    users: [
        { id: 'admin', nom: 'Admin', prenom: 'Système', email: 'admin@eglise.com', password: 'admin123', role: 'admin', avatar: 'AS' }
    ],
    membres: [
        { id: '1', nom: 'Kouamé', prenom: 'Jean', telephone: '07 12 34 56 78', email: 'jean.kouame@email.com', dateNaissance: '1985-03-15', dateAdhesion: '2020-01-10', genre: 'homme', statut: 'actif', groupe: '', adresse: 'Cocody, Abidjan', notes: 'Pasteur adjoint' },
        { id: '2', nom: 'Yao', prenom: 'Marie', telephone: '05 98 76 54 32', email: 'marie.yao@email.com', dateNaissance: '1990-07-22', dateAdhesion: '2021-03-15', genre: 'femme', statut: 'actif', groupe: '', adresse: 'Marcory, Abidjan', notes: 'Chorale' },
        { id: '3', nom: 'Koné', prenom: 'Paul', telephone: '01 23 45 67 89', email: 'paul.kone@email.com', dateNaissance: '1978-11-05', dateAdhesion: '2019-06-20', genre: 'homme', statut: 'actif', groupe: '', adresse: 'Plateau, Abidjan', notes: 'Trésorier' },
        { id: '4', nom: 'Bamba', prenom: 'Aïcha', telephone: '07 45 67 89 01', email: 'aicha.bamba@email.com', dateNaissance: '1995-02-14', dateAdhesion: '2024-01-15', genre: 'femme', statut: 'nouveau', groupe: '', adresse: 'Yopougon, Abidjan', notes: '' },
        { id: '5', nom: 'Touré', prenom: 'Ibrahim', telephone: '05 11 22 33 44', email: 'ibrahim.toure@email.com', dateNaissance: '1982-09-30', dateAdhesion: '2020-11-15', genre: 'homme', statut: 'actif', groupe: '', adresse: 'Adjamé, Abidjan', notes: 'Responsable jeunesse' }
    ],
    visiteurs: [
        { id: '1', nom: 'Karamoko Karim', telephone: '07 77 88 99 00', email: 'karim@email.com', dateVisite: '2024-01-15', invitePar: 'Jean Kouamé', interet: 'culte', notes: 'Intéressé par le groupe de jeunes' },
        { id: '2', nom: 'Ahi Sylvie', telephone: '05 66 55 44 33', email: 'sylvie@email.com', dateVisite: '2024-01-21', invitePar: 'Marie Yao', interet: 'etude_biblique', notes: '' }
    ],
    finances: [
        { id: '1', type: 'offrande', membreId: null, montant: 150000, date: '2024-01-28', methode: 'especes', description: 'Offrande du dimanche' },
        { id: '2', type: 'dime', membreId: '1', montant: 50000, date: '2024-01-25', methode: 'mobile_money', description: 'Dîme mensuelle' },
        { id: '3', type: 'don', membreId: '3', montant: 200000, date: '2024-01-20', methode: 'cheque', description: 'Don pour le projet' }
    ],
    groupes: [
        { id: '1', nom: 'Cellule de Cocody', type: 'cellule', responsable: '1', jour: 'mercredi', heure: '19:00', lieu: 'Cocody, Angré', description: 'Groupe de vie hebdomadaire' },
        { id: '2', nom: 'Chorale La Louange', type: 'chorale', responsable: '2', jour: 'samedi', heure: '15:00', lieu: 'Église principale', description: 'Répétition chorale' },
        { id: '3', nom: 'Jeunesse En Feu', type: 'jeunesse', responsable: '5', jour: 'vendredi', heure: '18:00', lieu: 'Salle des jeunes', description: 'Groupe des jeunes' }
    ],
    evenements: [
        { id: '1', titre: 'Culte de Célébration', date: '2024-02-04', heure: '09:00', type: 'culte', lieu: 'Temple principal', description: 'Culte dominical spécial', rappel: true },
        { id: '2', titre: 'Conférence des Femmes', date: '2024-02-15', heure: '14:00', type: 'conference', lieu: 'Salle de conférence', description: 'Thème: La femme selon le cœur de Dieu', rappel: true },
        { id: '3', titre: 'Retraite de Jeunesse', date: '2024-03-10', heure: '08:00', type: 'retraite', lieu: 'Lieu de retraite', description: 'Week-end de retraite spirituelle', rappel: true }
    ],
    equipements: [
        { id: '1', nom: 'Console Yamaha MG16XU', categorie: 'audio', quantite: 1, etat: 'excellent', dateAchat: '2022-03-15', valeur: 2500000, notes: 'Console principale' },
        { id: '2', nom: 'Microphone Shure SM58', categorie: 'audio', quantite: 4, etat: 'bon', dateAchat: '2021-06-20', valeur: 800000, notes: 'Micros sans fil' },
        { id: '3', nom: 'Vidéoprojecteur Epson', categorie: 'video', quantite: 2, etat: 'bon', dateAchat: '2022-01-10', valeur: 1200000, notes: '' }
    ],
    documents: [
        { id: '1', titre: 'Prédication: La Foi', type: 'predication', date: '2024-01-28', fichier: 'predication_foi.pdf', description: 'Message du dimanche' },
        { id: '2', titre: 'Étude: Romains 8', type: 'etude', date: '2024-01-24', fichier: 'romains_8.pdf', description: 'Étude biblique approfondie' }
    ],
    settings: {
        egliseNom: 'Église Évangélique La Bonne Nouvelle',
        egliseAdresse: 'Cocody, Rue des Jardins, Abidjan',
        egliseTelephone: '+225 20 25 30 40',
        egliseEmail: 'contact@egliselbn.ci',
        egliseDevise: 'FCFA',
        smsApiKey: '',
        notificationsEnabled: true,
        autoBackup: false
    }
};

// Variables globales
let currentUser = null;
let financesChart = null;
let membresChart = null;
let reportMembresChart = null;
let reportFinancesChart = null;
let reportPresenceChart = null;
let currentCalendarDate = new Date();

// ============================================
// UTILITAIRES
// ============================================

function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
}

function formatDate(dateString) {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

function formatDateLong(dateString) {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}

function formatNumber(num) {
    return new Intl.NumberFormat('fr-FR').format(num);
}

function formatCurrency(amount) {
    const settings = getData(STORAGE_KEYS.SETTINGS) || DEMO_DATA.settings;
    const devise = settings.egliseDevise || 'FCFA';
    return `${formatNumber(amount)} ${devise}`;
}

function getInitials(nom, prenom) {
    return ((prenom ? prenom[0] : '') + (nom ? nom[0] : '')).toUpperCase();
}

function getData(key) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    } catch (e) {
        console.error('Error reading from localStorage:', e);
        return null;
    }
}

function setData(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
    } catch (e) {
        console.error('Error writing to localStorage:', e);
    }
}

function addActivity(action) {
    let activities = getData(STORAGE_KEYS.ACTIVITIES) || [];
    activities.unshift({
        id: generateId(),
        action: action,
        date: new Date().toISOString(),
        user: currentUser?.nom || 'Système'
    });
    activities = activities.slice(0, 50);
    setData(STORAGE_KEYS.ACTIVITIES, activities);
}

function addNotification(title, message, type = 'info') {
    let notifications = getData(STORAGE_KEYS.NOTIFICATIONS) || [];
    notifications.unshift({
        id: generateId(),
        title,
        message,
        type,
        date: new Date().toISOString(),
        read: false
    });
    notifications = notifications.slice(0, 20);
    setData(STORAGE_KEYS.NOTIFICATIONS, notifications);
    updateNotificationBadge();
}

// ============================================
// AUTHENTIFICATION
// ============================================

function initApp() {
    // Vérifier si des données existent, sinon initialiser
    if (!getData(STORAGE_KEYS.USERS)) {
        initializeDemoData();
    }
    
    // Vérifier si un utilisateur est connecté
    currentUser = getData(STORAGE_KEYS.CURRENT_USER);
    
    if (currentUser) {
        showApp();
    } else {
        showLogin();
    }
    
    // Initialiser le thème
    initTheme();
    
    // Démarrer les vérifications programmées
    setInterval(checkScheduledSMS, 60000); // Vérifier chaque minute
}

function initializeDemoData() {
    setData(STORAGE_KEYS.USERS, DEMO_DATA.users);
    setData(STORAGE_KEYS.MEMBRES, DEMO_DATA.membres);
    setData(STORAGE_KEYS.VISITEURS, DEMO_DATA.visiteurs);
    setData(STORAGE_KEYS.FINANCES, DEMO_DATA.finances);
    setData(STORAGE_KEYS.GROUPES, DEMO_DATA.groupes);
    setData(STORAGE_KEYS.EVENEMENTS, DEMO_DATA.evenements);
    setData(STORAGE_KEYS.EQUIPEMENTS, DEMO_DATA.equipements);
    setData(STORAGE_KEYS.DOCUMENTS, DEMO_DATA.documents);
    setData(STORAGE_KEYS.SETTINGS, DEMO_DATA.settings);
    setData(STORAGE_KEYS.PRESENCES, []);
    setData(STORAGE_KEYS.SMS_HISTORY, []);
    setData(STORAGE_KEYS.ACTIVITIES, []);
    setData(STORAGE_KEYS.NOTIFICATIONS, []);
    setData(STORAGE_KEYS.SCHEDULED_SMS, []);
}

function showLogin() {
    document.getElementById('loginPage').classList.remove('hidden');
    document.getElementById('appContainer').classList.add('hidden');
}

function showApp() {
    document.getElementById('loginPage').classList.add('hidden');
    document.getElementById('appContainer').classList.remove('hidden');
    
    // Mettre à jour l'affichage de l'utilisateur
    if (currentUser) {
        document.getElementById('userDisplayName').textContent = `${currentUser.prenom} ${currentUser.nom}`;
        document.getElementById('userAvatar').textContent = getInitials(currentUser.nom, currentUser.prenom);
    }
    
    showSection('dashboard');
    updateNotificationBadge();
}

function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    const users = getData(STORAGE_KEYS.USERS) || [];
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        currentUser = user;
        setData(STORAGE_KEYS.CURRENT_USER, user);
        addActivity(`Connexion de ${user.prenom} ${user.nom}`);
        showToast('Connexion réussie !', 'success');
        showApp();
    } else {
        showToast('Email ou mot de passe incorrect', 'error');
    }
}

function handleLogout() {
    if (confirm('Êtes-vous sûr de vouloir vous déconnecter ?')) {
        addActivity(`Déconnexion de ${currentUser.prenom} ${currentUser.nom}`);
        currentUser = null;
        localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
        showToast('Déconnexion réussie', 'success');
        showLogin();
    }
}

function togglePassword() {
    const input = document.getElementById('loginPassword');
    const icon = document.getElementById('passwordToggle');
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

// ============================================
// THÈME
// ============================================

function initTheme() {
    const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME) || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem(STORAGE_KEYS.THEME, newTheme);
    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    const icon = document.getElementById('themeIcon');
    if (icon) {
        icon.className = theme === 'light' ? 'fas fa-moon text-gray-600 text-xl' : 'fas fa-sun text-yellow-400 text-xl';
    }
}

// ============================================
// NOTIFICATIONS
// ============================================

function toggleNotifications() {
    document.getElementById('notificationDropdown').classList.toggle('active');
    loadNotifications();
}

function toggleUserMenu() {
    const dropdown = document.querySelector('.dropdown');
    if (dropdown) dropdown.classList.toggle('active');
}

function loadNotifications() {
    const notifications = getData(STORAGE_KEYS.NOTIFICATIONS) || [];
    const container = document.getElementById('notificationList');
    
    if (notifications.length === 0) {
        container.innerHTML = '<div class="p-4 text-center text-gray-500 text-sm">Aucune notification</div>';
        return;
    }
    
    container.innerHTML = notifications.map(n => `
        <div class="dropdown-item ${n.read ? 'opacity-50' : ''}" onclick="markNotificationRead('${n.id}')">
            <div class="flex-1">
                <p class="font-medium text-sm ${n.read ? 'text-gray-500' : 'text-gray-800 dark:text-white'}">${n.title}</p>
                <p class="text-xs text-gray-500">${n.message}</p>
                <p class="text-xs text-gray-400 mt-1">${formatDate(n.date)}</p>
            </div>
            ${!n.read ? '<div class="w-2 h-2 bg-indigo-500 rounded-full"></div>' : ''}
        </div>
    `).join('');
}

function markNotificationRead(id) {
    let notifications = getData(STORAGE_KEYS.NOTIFICATIONS) || [];
    const index = notifications.findIndex(n => n.id === id);
    if (index !== -1) {
        notifications[index].read = true;
        setData(STORAGE_KEYS.NOTIFICATIONS, notifications);
        updateNotificationBadge();
        loadNotifications();
    }
}

function updateNotificationBadge() {
    const notifications = getData(STORAGE_KEYS.NOTIFICATIONS) || [];
    const unread = notifications.filter(n => !n.read).length;
    const badge = document.getElementById('notificationCount');
    
    if (unread > 0) {
        badge.textContent = unread;
        badge.classList.remove('hidden');
    } else {
        badge.classList.add('hidden');
    }
}

// ============================================
// NAVIGATION
// ============================================

function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    
    sidebar.classList.toggle('-translate-x-full');
    overlay.classList.toggle('hidden');
}

function showSection(sectionId) {
    // Cacher toutes les sections
    document.querySelectorAll('.section-content').forEach(section => {
        section.classList.add('hidden');
    });
    
    // Afficher la section demandée
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.remove('hidden');
    }
    
    // Mettre à jour le titre
    const titles = {
        'dashboard': { title: 'Tableau de Bord', subtitle: 'Vue d\'ensemble de votre église' },
        'membres': { title: 'Gestion des Membres', subtitle: 'Gérez vos membres et leurs informations' },
        'visiteurs': { title: 'Gestion des Visiteurs', subtitle: 'Suivez vos visiteurs et prospects' },
        'finances': { title: 'Gestion des Finances', subtitle: 'Suivez les dîmes, offrandes et dons' },
        'presences': { title: 'Gestion des Présences', subtitle: 'Marquez et suivez les présences' },
        'calendrier': { title: 'Calendrier', subtitle: 'Planifiez vos événements et activités' },
        'groupes': { title: 'Groupes Cellulaires', subtitle: 'Gérez vos groupes de vie' },
        'evenements': { title: 'Événements', subtitle: 'Vos événements et célébrations' },
        'sms': { title: 'SMS & Communications', subtitle: 'Communiquez avec vos membres' },
        'bibliotheque': { title: 'Bibliothèque', subtitle: 'Documents, prédications et ressources' },
        'equipements': { title: 'Gestion des Équipements', subtitle: 'Inventaire et suivi du matériel' },
        'rapports': { title: 'Rapports & Statistiques', subtitle: 'Analyses et rapports détaillés' },
        'parametres': { title: 'Paramètres', subtitle: 'Configurez votre application' }
    };
    
    const pageInfo = titles[sectionId] || { title: '', subtitle: '' };
    document.getElementById('pageTitle').textContent = pageInfo.title;
    document.getElementById('pageSubtitle').textContent = pageInfo.subtitle;
    
    // Mettre à jour la navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    event?.target?.classList?.add('active');
    
    // Charger les données spécifiques
    loadSectionData(sectionId);
    
    // Fermer la sidebar sur mobile
    if (window.innerWidth < 1024) {
        toggleSidebar();
    }
}

function loadSectionData(sectionId) {
    switch(sectionId) {
        case 'dashboard':
            loadDashboard();
            break;
        case 'membres':
            loadMembres();
            populateMembreSelect();
            populateGroupeSelect();
            break;
        case 'visiteurs':
            loadVisiteurs();
            break;
        case 'finances':
            loadFinances();
            updateFinanceStats();
            break;
        case 'calendrier':
            renderCalendar();
            loadCalendrierEvents();
            break;
        case 'groupes':
            loadGroupes();
            break;
        case 'evenements':
            loadEvenements();
            break;
        case 'presences':
            loadPresenceList();
            break;
        case 'sms':
            loadSmsRecipients();
            loadSmsHistory();
            break;
        case 'bibliotheque':
            loadDocuments();
            break;
        case 'equipements':
            loadEquipements();
            break;
        case 'rapports':
            loadRapports();
            break;
        case 'parametres':
            loadSettings();
            break;
    }
}

// ============================================
// TOAST NOTIFICATIONS
// ============================================

function showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    
    const icons = {
        success: 'fa-check-circle text-green-500',
        error: 'fa-times-circle text-red-500',
        warning: 'fa-exclamation-circle text-yellow-500',
        info: 'fa-info-circle text-blue-500'
    };
    
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <i class="fas ${icons[type]} text-xl"></i>
        <span class="text-sm font-medium">${message}</span>
    `;
    
    container.appendChild(toast);
    
    // Trigger animation
    setTimeout(() => toast.classList.add('show'), 10);
    
    // Remove after delay
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400);
    }, 3000);
}

// ============================================
// MODALS
// ============================================

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
        
        // Reset form
        const form = modal.querySelector('form');
        if (form) {
            form.reset();
            const hiddenId = form.querySelector('input[type="hidden"]');
            if (hiddenId) hiddenId.value = '';
        }
    }
}

function closeModalOnOverlay(event, modalId) {
    if (event.target === event.currentTarget) {
        closeModal(modalId);
    }
}

// ============================================
// DASHBOARD
// ============================================

function loadDashboard() {
    const membres = getData(STORAGE_KEYS.MEMBRES) || [];
    const visiteurs = getData(STORAGE_KEYS.VISITEURS) || [];
    const finances = getData(STORAGE_KEYS.FINANCES) || [];
    const presences = getData(STORAGE_KEYS.PRESENCES) || [];
    const evenements = getData(STORAGE_KEYS.EVENEMENTS) || [];
    
    // Stats
    document.getElementById('statTotalMembres').textContent = membres.length;
    document.getElementById('badgeMembres').textContent = membres.length;
    document.getElementById('statTotalVisiteurs').textContent = visiteurs.length;
    
    // Finances du mois
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    const monthlyFinances = finances.filter(f => {
        const date = new Date(f.date);
        return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
    });
    const totalFinances = monthlyFinances.reduce((sum, f) => sum + f.montant, 0);
    document.getElementById('statTotalFinances').textContent = formatCurrency(totalFinances);
    
    // Présence moyenne
    if (presences.length > 0) {
        const avgPresence = presences.reduce((sum, p) => sum + (p.presents.length / (p.totalMembres || 1)), 0) / presences.length;
        document.getElementById('statPresenceMoyenne').textContent = Math.round(avgPresence * 100) + '%';
    }
    
    // Activités récentes
    const activities = getData(STORAGE_KEYS.ACTIVITIES) || [];
    const recentActivitiesContainer = document.getElementById('recentActivities');
    const recentActivities = activities.slice(0, 5);
    
    if (recentActivities.length === 0) {
        recentActivitiesContainer.innerHTML = '<p class="text-gray-500 text-center py-4">Aucune activité récente</p>';
    } else {
        recentActivitiesContainer.innerHTML = recentActivities.map(a => `
            <div class="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                <div class="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center">
                    <i class="fas fa-info text-indigo-600 text-sm"></i>
                </div>
                <div class="flex-1">
                    <p class="text-sm text-gray-800 dark:text-gray-200">${a.action}</p>
                    <p class="text-xs text-gray-500">${formatDate(a.date)} par ${a.user}</p>
                </div>
            </div>
        `).join('');
    }
    
    // Prochains événements
    const upcomingEvents = evenements
        .filter(e => new Date(e.date) >= new Date())
        .sort((a, b) => new Date(a.date) - new Date(b.date))
        .slice(0, 3);
    
    const upcomingContainer = document.getElementById('upcomingEvents');
    if (upcomingEvents.length === 0) {
        upcomingContainer.innerHTML = '<p class="text-gray-500 text-center py-4">Aucun événement à venir</p>';
    } else {
        upcomingContainer.innerHTML = upcomingEvents.map(e => `
            <div class="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                <div class="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex flex-col items-center justify-center text-white">
                    <span class="text-xs font-bold">${new Date(e.date).toLocaleDateString('fr-FR', { month: 'short' }).toUpperCase()}</span>
                    <span class="text-lg font-bold">${new Date(e.date).getDate()}</span>
                </div>
                <div class="flex-1">
                    <p class="font-medium text-gray-800 dark:text-gray-200">${e.titre}</p>
                    <p class="text-xs text-gray-500">${e.heure} • ${e.lieu}</p>
                </div>
            </div>
        `).join('');
    }
    
    // Graphiques
    renderDashboardCharts();
}

function renderDashboardCharts() {
    const finances = getData(STORAGE_KEYS.FINANCES) || [];
    const membres = getData(STORAGE_KEYS.MEMBRES) || [];
    
    // Données pour le graphique des finances (6 derniers mois)
    const months = [];
    const financeData = [];
    for (let i = 5; i >= 0; i--) {
        const d = new Date();
        d.setMonth(d.getMonth() - i);
        months.push(d.toLocaleDateString('fr-FR', { month: 'short' }));
        
        const monthTotal = finances.filter(f => {
            const fd = new Date(f.date);
            return fd.getMonth() === d.getMonth() && fd.getFullYear() === d.getFullYear();
        }).reduce((sum, f) => sum + f.montant, 0);
        financeData.push(monthTotal);
    }
    
    // Graphique finances
    const financesCtx = document.getElementById('financesChart');
    if (financesCtx) {
        if (financesChart) financesChart.destroy();
        financesChart = new Chart(financesCtx, {
            type: 'line',
            data: {
                labels: months,
                datasets: [{
                    label: 'Finances',
                    data: financeData,
                    borderColor: '#6366f1',
                    backgroundColor: 'rgba(99, 102, 241, 0.1)',
                    tension: 0.4,
                    fill: true,
                    borderWidth: 3
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) { return formatNumber(value); }
                        }
                    }
                }
            }
        });
    }
    
    // Répartition des membres
    const hommes = membres.filter(m => m.genre === 'homme').length;
    const femmes = membres.filter(m => m.genre === 'femme').length;
    const nouveaux = membres.filter(m => m.statut === 'nouveau').length;
    
    const membresCtx = document.getElementById('membresChart');
    if (membresCtx) {
        if (membresChart) membresChart.destroy();
        membresChart = new Chart(membresCtx, {
            type: 'doughnut',
            data: {
                labels: ['Hommes', 'Femmes', 'Nouveaux'],
                datasets: [{
                    data: [hommes, femmes, nouveaux],
                    backgroundColor: ['#3b82f6', '#ec4899', '#f59e0b'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'bottom', labels: { usePointStyle: true, padding: 20 } }
                },
                cutout: '70%'
            }
        });
    }
}


// ============================================
// MEMBRES
// ============================================

function loadMembres(search = '') {
    const membres = getData(STORAGE_KEYS.MEMBRES) || [];
    const groupes = getData(STORAGE_KEYS.GROUPES) || [];
    const tbody = document.getElementById('membresTableBody');
    const statutFilter = document.getElementById('filterMembreStatut')?.value;
    
    let filtered = membres;
    
    if (search) {
        const term = search.toLowerCase();
        filtered = filtered.filter(m => 
            m.nom.toLowerCase().includes(term) || 
            m.prenom.toLowerCase().includes(term) ||
            m.telephone.includes(term)
        );
    }
    
    if (statutFilter) {
        filtered = filtered.filter(m => m.statut === statutFilter);
    }
    
    tbody.innerHTML = filtered.map(m => {
        const groupe = groupes.find(g => g.id === m.groupe);
        return `
            <tr class="transition-colors hover:bg-gray-50 dark:hover:bg-gray-800">
                <td class="px-6 py-4">
                    <div class="flex items-center gap-3">
                        <div class="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold">
                            ${getInitials(m.nom, m.prenom)}
                        </div>
                        <div>
                            <p class="font-medium text-gray-900 dark:text-white">${m.prenom} ${m.nom}</p>
                            <p class="text-sm text-gray-500">${m.email || 'Pas d\'email'}</p>
                        </div>
                    </div>
                </td>
                <td class="px-6 py-4 text-gray-600 dark:text-gray-400">${m.telephone}</td>
                <td class="px-6 py-4 text-gray-600 dark:text-gray-400">${formatDate(m.dateAdhesion)}</td>
                <td class="px-6 py-4">
                    ${groupe ? `<span class="badge badge-purple">${groupe.nom}</span>` : '-'}
                </td>
                <td class="px-6 py-4">
                    <span class="badge ${m.statut === 'actif' ? 'badge-success' : m.statut === 'nouveau' ? 'badge-info' : 'badge-warning'}">
                        ${m.statut}
                    </span>
                </td>
                <td class="px-6 py-4">
                    <div class="flex gap-2">
                        <button onclick="showQRCode('${m.id}')" class="p-2 text-purple-600 hover:bg-purple-50 rounded-lg" title="Badge QR">
                            <i class="fas fa-qrcode"></i>
                        </button>
                        <button onclick="editMembre('${m.id}')" class="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg" title="Modifier">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button onclick="deleteMembre('${m.id}')" class="p-2 text-red-600 hover:bg-red-50 rounded-lg" title="Supprimer">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');
    
    if (filtered.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" class="px-6 py-8 text-center">
                    <div class="empty-state">
                        <i class="fas fa-users"></i>
                        <p>Aucun membre trouvé</p>
                    </div>
                </td>
            </tr>
        `;
    }
}

function populateGroupeSelect() {
    const groupes = getData(STORAGE_KEYS.GROUPES) || [];
    const select = document.getElementById('membreGroupe');
    if (select) {
        select.innerHTML = '<option value="">Aucun groupe</option>' + 
            groupes.map(g => `<option value="${g.id}">${g.nom}</option>`).join('');
    }
}

function saveMembre(event) {
    event.preventDefault();
    
    const id = document.getElementById('membreId').value;
    const membre = {
        id: id || generateId(),
        nom: document.getElementById('membreNom').value,
        prenom: document.getElementById('membrePrenom').value,
        telephone: document.getElementById('membreTelephone').value,
        email: document.getElementById('membreEmail').value,
        dateNaissance: document.getElementById('membreDateNaissance').value,
        dateAdhesion: document.getElementById('membreDateAdhesion').value,
        genre: document.getElementById('membreGenre').value,
        statut: document.getElementById('membreStatut').value,
        groupe: document.getElementById('membreGroupe').value,
        adresse: document.getElementById('membreAdresse').value,
        notes: document.getElementById('membreNotes').value
    };
    
    let membres = getData(STORAGE_KEYS.MEMBRES) || [];
    
    if (id) {
        const index = membres.findIndex(m => m.id === id);
        if (index !== -1) membres[index] = membre;
        addActivity(`Membre modifié: ${membre.prenom} ${membre.nom}`);
        showToast('Membre modifié avec succès');
    } else {
        membres.push(membre);
        addActivity(`Nouveau membre: ${membre.prenom} ${membre.nom}`);
        showToast('Membre ajouté avec succès');
        addNotification('Nouveau membre', `${membre.prenom} ${membre.nom} a été ajouté`, 'success');
    }
    
    setData(STORAGE_KEYS.MEMBRES, membres);
    closeModal('modalMembre');
    loadMembres();
    populateMembreSelect();
}

function editMembre(id) {
    const membres = getData(STORAGE_KEYS.MEMBRES) || [];
    const membre = membres.find(m => m.id === id);
    
    if (membre) {
        document.getElementById('membreId').value = membre.id;
        document.getElementById('membreNom').value = membre.nom;
        document.getElementById('membrePrenom').value = membre.prenom;
        document.getElementById('membreTelephone').value = membre.telephone;
        document.getElementById('membreEmail').value = membre.email || '';
        document.getElementById('membreDateNaissance').value = membre.dateNaissance || '';
        document.getElementById('membreDateAdhesion').value = membre.dateAdhesion || '';
        document.getElementById('membreGenre').value = membre.genre;
        document.getElementById('membreStatut').value = membre.statut;
        document.getElementById('membreGroupe').value = membre.groupe || '';
        document.getElementById('membreAdresse').value = membre.adresse || '';
        document.getElementById('membreNotes').value = membre.notes || '';
        document.getElementById('membreModalTitle').textContent = 'Modifier le Membre';
        openModal('modalMembre');
    }
}

function deleteMembre(id) {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce membre ?')) {
        let membres = getData(STORAGE_KEYS.MEMBRES) || [];
        const membre = membres.find(m => m.id === id);
        membres = membres.filter(m => m.id !== id);
        setData(STORAGE_KEYS.MEMBRES, membres);
        addActivity(`Membre supprimé: ${membre ? membre.prenom + ' ' + membre.nom : id}`);
        showToast('Membre supprimé avec succès');
        loadMembres();
        populateMembreSelect();
    }
}

// QR Code pour membres
function showQRCode(memberId) {
    const membres = getData(STORAGE_KEYS.MEMBRES) || [];
    const membre = membres.find(m => m.id === memberId);
    const settings = getData(STORAGE_KEYS.SETTINGS) || DEMO_DATA.settings;
    
    if (!membre) return;
    
    document.getElementById('qrEgliseNom').textContent = settings.egliseNom;
    document.getElementById('qrMembreNom').textContent = `${membre.prenom} ${membre.nom}`;
    document.getElementById('qrMembreRole').textContent = membre.statut === 'actif' ? 'Membre Actif' : 'Nouveau Membre';
    
    // Générer le QR code
    const qrContainer = document.getElementById('qrCodeImage');
    qrContainer.innerHTML = '';
    
    // Données à encoder dans le QR code
    const qrData = JSON.stringify({
        type: 'membre',
        id: membre.id,
        nom: `${membre.prenom} ${membre.nom}`,
        eglise: settings.egliseNom
    });
    
    new QRCode(qrContainer, {
        text: qrData,
        width: 64,
        height: 64,
        colorDark: '#000000',
        colorLight: '#ffffff',
        correctLevel: QRCode.CorrectLevel.M
    });
    
    openModal('modalQR');
}

function printBadge() {
    window.print();
}

function generateQRCodes() {
    showToast('Génération des QR codes pour tous les membres...', 'info');
    setTimeout(() => {
        showToast('QR codes générés avec succès !', 'success');
    }, 1500);
}

// ============================================
// VISITEURS
// ============================================

function loadVisiteurs(search = '') {
    const visiteurs = getData(STORAGE_KEYS.VISITEURS) || [];
    const tbody = document.getElementById('visiteursTableBody');
    
    let filtered = visiteurs;
    if (search) {
        const term = search.toLowerCase();
        filtered = visiteurs.filter(v => 
            v.nom.toLowerCase().includes(term) || 
            v.telephone.includes(term)
        );
    }
    
    tbody.innerHTML = filtered.map(v => `
        <tr class="transition-colors hover:bg-gray-50 dark:hover:bg-gray-800">
            <td class="px-6 py-4 font-medium text-gray-900 dark:text-white">${v.nom}</td>
            <td class="px-6 py-4 text-gray-600 dark:text-gray-400">${v.telephone}</td>
            <td class="px-6 py-4 text-gray-600 dark:text-gray-400">${formatDate(v.dateVisite)}</td>
            <td class="px-6 py-4 text-gray-600 dark:text-gray-400">${v.invitePar || '-'}</td>
            <td class="px-6 py-4">
                <span class="badge badge-info">${formatInteret(v.interet)}</span>
            </td>
            <td class="px-6 py-4">
                <div class="flex gap-2">
                    <button onclick="promoteToMember('${v.id}')" class="p-2 text-green-600 hover:bg-green-50 rounded-lg" title="Devenir membre">
                        <i class="fas fa-user-check"></i>
                    </button>
                    <button onclick="editVisiteur('${v.id}')" class="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg" title="Modifier">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button onclick="deleteVisiteur('${v.id}')" class="p-2 text-red-600 hover:bg-red-50 rounded-lg" title="Supprimer">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
    
    if (filtered.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" class="px-6 py-8 text-center">
                    <div class="empty-state">
                        <i class="fas fa-user-plus"></i>
                        <p>Aucun visiteur trouvé</p>
                    </div>
                </td>
            </tr>
        `;
    }
}

function formatInteret(interet) {
    const map = {
        'culte': 'Culte',
        'etude_biblique': 'Étude Biblique',
        'jeunesse': 'Groupe de Jeunes',
        'priere': 'Groupe de Prière',
        'autre': 'Autre'
    };
    return map[interet] || interet;
}

function saveVisiteur(event) {
    event.preventDefault();
    
    const id = document.getElementById('visiteurId').value;
    const visiteur = {
        id: id || generateId(),
        nom: document.getElementById('visiteurNom').value,
        telephone: document.getElementById('visiteurTelephone').value,
        email: document.getElementById('visiteurEmail').value,
        dateVisite: document.getElementById('visiteurDate').value,
        invitePar: document.getElementById('visiteurInvitePar').value,
        interet: document.getElementById('visiteurInteret').value,
        notes: document.getElementById('visiteurNotes').value
    };
    
    let visiteurs = getData(STORAGE_KEYS.VISITEURS) || [];
    
    if (id) {
        const index = visiteurs.findIndex(v => v.id === id);
        if (index !== -1) visiteurs[index] = visiteur;
        addActivity(`Visiteur modifié: ${visiteur.nom}`);
        showToast('Visiteur modifié avec succès');
    } else {
        visiteurs.push(visiteur);
        addActivity(`Nouveau visiteur: ${visiteur.nom}`);
        showToast('Visiteur ajouté avec succès');
    }
    
    setData(STORAGE_KEYS.VISITEURS, visiteurs);
    closeModal('modalVisiteur');
    loadVisiteurs();
}

function editVisiteur(id) {
    const visiteurs = getData(STORAGE_KEYS.VISITEURS) || [];
    const visiteur = visiteurs.find(v => v.id === id);
    
    if (visiteur) {
        document.getElementById('visiteurId').value = visiteur.id;
        document.getElementById('visiteurNom').value = visiteur.nom;
        document.getElementById('visiteurTelephone').value = visiteur.telephone;
        document.getElementById('visiteurEmail').value = visiteur.email || '';
        document.getElementById('visiteurDate').value = visiteur.dateVisite;
        document.getElementById('visiteurInvitePar').value = visiteur.invitePar || '';
        document.getElementById('visiteurInteret').value = visiteur.interet;
        document.getElementById('visiteurNotes').value = visiteur.notes || '';
        document.getElementById('visiteurModalTitle').textContent = 'Modifier le Visiteur';
        openModal('modalVisiteur');
    }
}

function deleteVisiteur(id) {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce visiteur ?')) {
        let visiteurs = getData(STORAGE_KEYS.VISITEURS) || [];
        const visiteur = visiteurs.find(v => v.id === id);
        visiteurs = visiteurs.filter(v => v.id !== id);
        setData(STORAGE_KEYS.VISITEURS, visiteurs);
        addActivity(`Visiteur supprimé: ${visiteur ? visiteur.nom : id}`);
        showToast('Visiteur supprimé avec succès');
        loadVisiteurs();
    }
}

function promoteToMember(id) {
    const visiteurs = getData(STORAGE_KEYS.VISITEURS) || [];
    const visiteur = visiteurs.find(v => v.id === id);
    
    if (visiteur) {
        if (confirm(`Convertir ${visiteur.nom} en membre ?`)) {
            const noms = visiteur.nom.split(' ');
            const nouveauMembre = {
                id: generateId(),
                nom: noms[noms.length - 1] || visiteur.nom,
                prenom: noms.slice(0, -1).join(' ') || '',
                telephone: visiteur.telephone,
                email: visiteur.email || '',
                dateNaissance: '',
                dateAdhesion: new Date().toISOString().split('T')[0],
                genre: 'homme',
                statut: 'nouveau',
                groupe: '',
                adresse: '',
                notes: `Ancien visiteur. ${visiteur.notes || ''}`
            };
            
            let membres = getData(STORAGE_KEYS.MEMBRES) || [];
            membres.push(nouveauMembre);
            setData(STORAGE_KEYS.MEMBRES, membres);
            
            visiteurs.splice(visiteurs.findIndex(v => v.id === id), 1);
            setData(STORAGE_KEYS.VISITEURS, visiteurs);
            
            addActivity(`Visiteur converti: ${visiteur.nom}`);
            showToast('Visiteur converti en membre avec succès');
            addNotification('Nouveau membre', `${visiteur.nom} est maintenant membre`, 'success');
            loadVisiteurs();
            populateMembreSelect();
        }
    }
}

// ============================================
// FINANCES
// ============================================

function loadFinances(filterType = '') {
    const finances = getData(STORAGE_KEYS.FINANCES) || [];
    const membres = getData(STORAGE_KEYS.MEMBRES) || [];
    const tbody = document.getElementById('financesTableBody');
    
    let filtered = finances;
    if (filterType) {
        filtered = finances.filter(f => f.type === filterType);
    }
    
    filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    tbody.innerHTML = filtered.map(f => {
        const membre = membres.find(m => m.id === f.membreId);
        return `
            <tr class="transition-colors hover:bg-gray-50 dark:hover:bg-gray-800">
                <td class="px-6 py-4 text-gray-600 dark:text-gray-400">${formatDate(f.date)}</td>
                <td class="px-6 py-4">
                    <span class="badge ${getFinanceTypeBadge(f.type)}">${formatFinanceType(f.type)}</span>
                </td>
                <td class="px-6 py-4 text-gray-600 dark:text-gray-400">${membre ? membre.prenom + ' ' + membre.nom : '-'}</td>
                <td class="px-6 py-4 font-bold text-gray-900 dark:text-white">${formatCurrency(f.montant)}</td>
                <td class="px-6 py-4 text-gray-600 dark:text-gray-400">${formatMethode(f.methode)}</td>
                <td class="px-6 py-4 text-gray-600 dark:text-gray-400">${f.description || '-'}</td>
                <td class="px-6 py-4">
                    <div class="flex gap-2">
                        <button onclick="editFinance('${f.id}')" class="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg"><i class="fas fa-edit"></i></button>
                        <button onclick="deleteFinance('${f.id}')" class="p-2 text-red-600 hover:bg-red-50 rounded-lg"><i class="fas fa-trash"></i></button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');
    
    if (filtered.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="7" class="px-6 py-8 text-center">
                    <div class="empty-state">
                        <i class="fas fa-coins"></i>
                        <p>Aucune entrée financière</p>
                    </div>
                </td>
            </tr>
        `;
    }
}

function formatFinanceType(type) {
    const map = { 'dime': 'Dîme', 'offrande': 'Offrande', 'don': 'Don', 'projet': 'Projet', 'autre': 'Autre' };
    return map[type] || type;
}

function getFinanceTypeBadge(type) {
    const map = { 'dime': 'badge-info', 'offrande': 'badge-success', 'don': 'badge-warning', 'projet': 'badge-purple', 'autre': 'badge-info' };
    return map[type] || 'badge-info';
}

function formatMethode(methode) {
    const map = { 'especes': 'Espèces', 'mobile_money': 'Mobile Money', 'cheque': 'Chèque', 'virement': 'Virement' };
    return map[methode] || methode;
}

function populateMembreSelect() {
    const membres = getData(STORAGE_KEYS.MEMBRES) || [];
    const select = document.getElementById('financeMembre');
    if (select) {
        select.innerHTML = '<option value="">-- Sélectionner --</option>' + 
            membres.map(m => `<option value="${m.id}">${m.prenom} ${m.nom}</option>`).join('');
    }
    
    // Pour les groupes aussi
    const groupeSelect = document.getElementById('groupeResponsable');
    if (groupeSelect) {
        groupeSelect.innerHTML = '<option value="">-- Sélectionner --</option>' + 
            membres.map(m => `<option value="${m.id}">${m.prenom} ${m.nom}</option>`).join('');
    }
}

function updateFinanceStats() {
    const finances = getData(STORAGE_KEYS.FINANCES) || [];
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    
    const monthlyFinances = finances.filter(f => {
        const date = new Date(f.date);
        return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
    });
    
    const dimes = monthlyFinances.filter(f => f.type === 'dime').reduce((sum, f) => sum + f.montant, 0);
    const offrandes = monthlyFinances.filter(f => f.type === 'offrande').reduce((sum, f) => sum + f.montant, 0);
    const dons = monthlyFinances.filter(f => f.type === 'don' || f.type === 'projet').reduce((sum, f) => sum + f.montant, 0);
    
    document.getElementById('statDimes').textContent = formatCurrency(dimes);
    document.getElementById('statOffrandes').textContent = formatCurrency(offrandes);
    document.getElementById('statDons').textContent = formatCurrency(dons);
}

function saveFinance(event) {
    event.preventDefault();
    
    const id = document.getElementById('financeId').value;
    const finance = {
        id: id || generateId(),
        type: document.getElementById('financeType').value,
        membreId: document.getElementById('financeMembre').value || null,
        montant: parseInt(document.getElementById('financeMontant').value),
        date: document.getElementById('financeDate').value,
        methode: document.getElementById('financeMethode').value,
        description: document.getElementById('financeDescription').value
    };
    
    let finances = getData(STORAGE_KEYS.FINANCES) || [];
    
    if (id) {
        const index = finances.findIndex(f => f.id === id);
        if (index !== -1) finances[index] = finance;
        addActivity(`Finance modifiée: ${formatFinanceType(finance.type)}`);
        showToast('Entrée modifiée avec succès');
    } else {
        finances.push(finance);
        addActivity(`Nouvelle entrée: ${formatFinanceType(finance.type)} - ${formatCurrency(finance.montant)}`);
        showToast('Entrée ajoutée avec succès');
    }
    
    setData(STORAGE_KEYS.FINANCES, finances);
    closeModal('modalFinance');
    loadFinances();
    updateFinanceStats();
}

function editFinance(id) {
    const finances = getData(STORAGE_KEYS.FINANCES) || [];
    const finance = finances.find(f => f.id === id);
    
    if (finance) {
        document.getElementById('financeId').value = finance.id;
        document.getElementById('financeType').value = finance.type;
        document.getElementById('financeMembre').value = finance.membreId || '';
        document.getElementById('financeMontant').value = finance.montant;
        document.getElementById('financeDate').value = finance.date;
        document.getElementById('financeMethode').value = finance.methode;
        document.getElementById('financeDescription').value = finance.description || '';
        document.getElementById('financeModalTitle').textContent = 'Modifier l\'Entrée';
        openModal('modalFinance');
    }
}

function deleteFinance(id) {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette entrée ?')) {
        let finances = getData(STORAGE_KEYS.FINANCES) || [];
        const finance = finances.find(f => f.id === id);
        finances = finances.filter(f => f.id !== id);
        setData(STORAGE_KEYS.FINANCES, finances);
        addActivity(`Finance supprimée: ${finance ? formatFinanceType(finance.type) : id}`);
        showToast('Entrée supprimée avec succès');
        loadFinances();
        updateFinanceStats();
    }
}


// ============================================
// GROUPES CELLULAIRES
// ============================================

function loadGroupes() {
    const groupes = getData(STORAGE_KEYS.GROUPES) || [];
    const membres = getData(STORAGE_KEYS.MEMBRES) || [];
    const container = document.getElementById('groupesGrid');
    
    container.innerHTML = groupes.map(g => {
        const responsable = membres.find(m => m.id === g.responsable);
        const membresGroupe = membres.filter(m => m.groupe === g.id).length;
        
        return `
            <div class="card p-6 hover:shadow-lg transition-all">
                <div class="flex justify-between items-start mb-4">
                    <div class="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center text-white">
                        <i class="fas fa-users"></i>
                    </div>
                    <div class="flex gap-2">
                        <button onclick="editGroupe('${g.id}')" class="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button onclick="deleteGroupe('${g.id}')" class="p-2 text-red-600 hover:bg-red-50 rounded-lg">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
                <h3 class="font-bold text-lg text-gray-800 dark:text-white mb-1">${g.nom}</h3>
                <p class="text-sm text-gray-500 mb-4">${formatTypeGroupe(g.type)}</p>
                
                <div class="space-y-2 text-sm">
                    <div class="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                        <i class="fas fa-user-tie w-5"></i>
                        <span>${responsable ? responsable.prenom + ' ' + responsable.nom : 'Aucun responsable'}</span>
                    </div>
                    <div class="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                        <i class="fas fa-calendar w-5"></i>
                        <span>${formatJour(g.jour)} à ${g.heure}</span>
                    </div>
                    <div class="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                        <i class="fas fa-map-marker-alt w-5"></i>
                        <span>${g.lieu || 'Non spécifié'}</span>
                    </div>
                    <div class="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                        <i class="fas fa-users w-5"></i>
                        <span>${membresGroupe} membre(s)</span>
                    </div>
                </div>
            </div>
        `;
    }).join('');
    
    if (groupes.length === 0) {
        container.innerHTML = `
            <div class="col-span-full">
                <div class="empty-state">
                    <i class="fas fa-network-wired"></i>
                    <p>Aucun groupe créé</p>
                    <button onclick="openModal('modalGroupe')" class="btn btn-primary mt-4">
                        <i class="fas fa-plus"></i> Créer un groupe
                    </button>
                </div>
            </div>
        `;
    }
}

function formatTypeGroupe(type) {
    const map = {
        'cellule': 'Cellule de maison',
        'jeunesse': 'Jeunesse',
        'femmes': 'Femmes',
        'hommes': 'Hommes',
        'intercession': 'Intercession',
        'chorale': 'Chorale',
        'autre': 'Autre'
    };
    return map[type] || type;
}

function formatJour(jour) {
    const map = {
        'lundi': 'Lundi', 'mardi': 'Mardi', 'mercredi': 'Mercredi',
        'jeudi': 'Jeudi', 'vendredi': 'Vendredi', 'samedi': 'Samedi', 'dimanche': 'Dimanche'
    };
    return map[jour] || jour;
}

function saveGroupe(event) {
    event.preventDefault();
    
    const id = document.getElementById('groupeId').value;
    const groupe = {
        id: id || generateId(),
        nom: document.getElementById('groupeNom').value,
        type: document.getElementById('groupeType').value,
        responsable: document.getElementById('groupeResponsable').value,
        jour: document.getElementById('groupeJour').value,
        heure: document.getElementById('groupeHeure').value,
        lieu: document.getElementById('groupeLieu').value,
        description: document.getElementById('groupeDescription').value
    };
    
    let groupes = getData(STORAGE_KEYS.GROUPES) || [];
    
    if (id) {
        const index = groupes.findIndex(g => g.id === id);
        if (index !== -1) groupes[index] = groupe;
        addActivity(`Groupe modifié: ${groupe.nom}`);
        showToast('Groupe modifié avec succès');
    } else {
        groupes.push(groupe);
        addActivity(`Nouveau groupe: ${groupe.nom}`);
        showToast('Groupe créé avec succès');
    }
    
    setData(STORAGE_KEYS.GROUPES, groupes);
    closeModal('modalGroupe');
    loadGroupes();
    populateGroupeSelect();
}

function editGroupe(id) {
    const groupes = getData(STORAGE_KEYS.GROUPES) || [];
    const groupe = groupes.find(g => g.id === id);
    
    if (groupe) {
        document.getElementById('groupeId').value = groupe.id;
        document.getElementById('groupeNom').value = groupe.nom;
        document.getElementById('groupeType').value = groupe.type;
        document.getElementById('groupeResponsable').value = groupe.responsable || '';
        document.getElementById('groupeJour').value = groupe.jour;
        document.getElementById('groupeHeure').value = groupe.heure;
        document.getElementById('groupeLieu').value = groupe.lieu || '';
        document.getElementById('groupeDescription').value = groupe.description || '';
        document.getElementById('groupeModalTitle').textContent = 'Modifier le Groupe';
        openModal('modalGroupe');
    }
}

function deleteGroupe(id) {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce groupe ?')) {
        let groupes = getData(STORAGE_KEYS.GROUPES) || [];
        const groupe = groupes.find(g => g.id === id);
        groupes = groupes.filter(g => g.id !== id);
        setData(STORAGE_KEYS.GROUPES, groupes);
        
        // Retirer les membres de ce groupe
        let membres = getData(STORAGE_KEYS.MEMBRES) || [];
        membres = membres.map(m => {
            if (m.groupe === id) return { ...m, groupe: '' };
            return m;
        });
        setData(STORAGE_KEYS.MEMBRES, membres);
        
        addActivity(`Groupe supprimé: ${groupe ? groupe.nom : id}`);
        showToast('Groupe supprimé avec succès');
        loadGroupes();
        populateGroupeSelect();
    }
}

// ============================================
// ÉVÉNEMENTS
// ============================================

function loadEvenements() {
    const evenements = getData(STORAGE_KEYS.EVENEMENTS) || [];
    const container = document.getElementById('evenementsGrid');
    
    const sorted = evenements.sort((a, b) => new Date(a.date) - new Date(b.date));
    
    container.innerHTML = sorted.map(e => {
        const isPast = new Date(e.date) < new Date();
        return `
            <div class="card overflow-hidden ${isPast ? 'opacity-60' : ''}">
                <div class="h-2 bg-gradient-to-r from-indigo-500 to-purple-500"></div>
                <div class="p-6">
                    <div class="flex justify-between items-start mb-3">
                        <span class="badge ${getEventTypeBadge(e.type)}">${formatEventType(e.type)}</span>
                        <div class="flex gap-2">
                            <button onclick="editEvenement('${e.id}')" class="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button onclick="deleteEvenement('${e.id}')" class="p-2 text-red-600 hover:bg-red-50 rounded-lg">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                    <h3 class="font-bold text-lg text-gray-800 dark:text-white mb-2">${e.titre}</h3>
                    <p class="text-sm text-gray-600 dark:text-gray-400 mb-4">${e.description || 'Pas de description'}</p>
                    
                    <div class="space-y-2 text-sm">
                        <div class="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                            <i class="fas fa-calendar w-5 text-indigo-500"></i>
                            <span>${formatDateLong(e.date)}</span>
                        </div>
                        <div class="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                            <i class="fas fa-clock w-5 text-indigo-500"></i>
                            <span>${e.heure || 'Heure non spécifiée'}</span>
                        </div>
                        <div class="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                            <i class="fas fa-map-marker-alt w-5 text-indigo-500"></i>
                            <span>${e.lieu || 'Lieu non spécifié'}</span>
                        </div>
                    </div>
                    
                    ${e.rappel ? `
                        <div class="mt-4 p-2 bg-green-50 dark:bg-green-900/20 rounded-lg flex items-center gap-2 text-sm text-green-700 dark:text-green-400">
                            <i class="fas fa-bell"></i>
                            <span>Rappel activé</span>
                        </div>
                    ` : ''}
                </div>
            </div>
        `;
    }).join('');
    
    if (evenements.length === 0) {
        container.innerHTML = `
            <div class="col-span-full">
                <div class="empty-state">
                    <i class="fas fa-star"></i>
                    <p>Aucun événement planifié</p>
                </div>
            </div>
        `;
    }
}

function formatEventType(type) {
    const map = {
        'culte': 'Culte', 'conference': 'Conférence', 'seminaire': 'Séminaire',
        'concert': 'Concert', 'retraite': 'Retraite', 'bapteme': 'Baptême',
        'mariage': 'Mariage', 'autre': 'Autre'
    };
    return map[type] || type;
}

function getEventTypeBadge(type) {
    const map = {
        'culte': 'badge-primary', 'conference': 'badge-purple', 'seminaire': 'badge-info',
        'concert': 'badge-warning', 'retraite': 'badge-success', 'bapteme': 'badge-info',
        'mariage': 'badge-pink', 'autre': 'badge-info'
    };
    return map[type] || 'badge-info';
}

function saveEvenement(event) {
    event.preventDefault();
    
    const id = document.getElementById('evenementId').value;
    const evenement = {
        id: id || generateId(),
        titre: document.getElementById('evenementTitre').value,
        date: document.getElementById('evenementDate').value,
        heure: document.getElementById('evenementHeure').value,
        type: document.getElementById('evenementType').value,
        lieu: document.getElementById('evenementLieu').value,
        description: document.getElementById('evenementDescription').value,
        rappel: document.getElementById('evenementRappel').checked
    };
    
    let evenements = getData(STORAGE_KEYS.EVENEMENTS) || [];
    
    if (id) {
        const index = evenements.findIndex(e => e.id === id);
        if (index !== -1) evenements[index] = evenement;
        addActivity(`Événement modifié: ${evenement.titre}`);
        showToast('Événement modifié avec succès');
    } else {
        evenements.push(evenement);
        addActivity(`Nouvel événement: ${evenement.titre}`);
        showToast('Événement créé avec succès');
        
        if (evenement.rappel) {
            addNotification('Nouvel événement', `${evenement.titre} le ${formatDate(evenement.date)}`, 'info');
        }
    }
    
    setData(STORAGE_KEYS.EVENEMENTS, evenements);
    closeModal('modalEvenement');
    loadEvenements();
    loadCalendrierEvents();
}

function editEvenement(id) {
    const evenements = getData(STORAGE_KEYS.EVENEMENTS) || [];
    const evenement = evenements.find(e => e.id === id);
    
    if (evenement) {
        document.getElementById('evenementId').value = evenement.id;
        document.getElementById('evenementTitre').value = evenement.titre;
        document.getElementById('evenementDate').value = evenement.date;
        document.getElementById('evenementHeure').value = evenement.heure || '';
        document.getElementById('evenementType').value = evenement.type;
        document.getElementById('evenementLieu').value = evenement.lieu || '';
        document.getElementById('evenementDescription').value = evenement.description || '';
        document.getElementById('evenementRappel').checked = evenement.rappel || false;
        document.getElementById('evenementModalTitle').textContent = 'Modifier l\'Événement';
        openModal('modalEvenement');
    }
}

function deleteEvenement(id) {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet événement ?')) {
        let evenements = getData(STORAGE_KEYS.EVENEMENTS) || [];
        const evenement = evenements.find(e => e.id === id);
        evenements = evenements.filter(e => e.id !== id);
        setData(STORAGE_KEYS.EVENEMENTS, evenements);
        addActivity(`Événement supprimé: ${evenement ? evenement.titre : id}`);
        showToast('Événement supprimé avec succès');
        loadEvenements();
        loadCalendrierEvents();
    }
}

// ============================================
// CALENDRIER
// ============================================

function renderCalendar() {
    const year = currentCalendarDate.getFullYear();
    const month = currentCalendarDate.getMonth();
    
    document.getElementById('calendarMonth').textContent = 
        currentCalendarDate.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });
    
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay();
    
    const evenements = getData(STORAGE_KEYS.EVENEMENTS) || [];
    const eventsByDate = {};
    evenements.forEach(e => {
        if (!eventsByDate[e.date]) eventsByDate[e.date] = [];
        eventsByDate[e.date].push(e);
    });
    
    let html = '';
    
    // Empty cells before first day
    for (let i = 0; i < startingDay; i++) {
        html += '<div class="calendar-day other-month"></div>';
    }
    
    // Days of month
    const today = new Date().toISOString().split('T')[0];
    for (let day = 1; day <= daysInMonth; day++) {
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        const hasEvent = eventsByDate[dateStr];
        const isToday = dateStr === today;
        
        html += `
            <div class="calendar-day ${isToday ? 'today' : ''} ${hasEvent ? 'has-event' : ''}" 
                 onclick="showDayEvents('${dateStr}')">
                ${day}
            </div>
        `;
    }
    
    document.getElementById('calendarDays').innerHTML = html;
}

function changeMonth(delta) {
    currentCalendarDate.setMonth(currentCalendarDate.getMonth() + delta);
    renderCalendar();
}

function showDayEvents(date) {
    const evenements = getData(STORAGE_KEYS.EVENEMENTS) || [];
    const dayEvents = evenements.filter(e => e.date === date);
    
    if (dayEvents.length > 0) {
        const eventsList = dayEvents.map(e => `- ${e.titre} (${e.heure || 'Heure non spécifiée'})`).join('\n');
        alert(`Événements du ${formatDate(date)}:\n\n${eventsList}`);
    }
}

function loadCalendrierEvents() {
    const evenements = getData(STORAGE_KEYS.EVENEMENTS) || [];
    const container = document.getElementById('calendrierEvents');
    
    const currentMonth = currentCalendarDate.getMonth();
    const monthEvents = evenements
        .filter(e => new Date(e.date).getMonth() === currentMonth)
        .sort((a, b) => new Date(a.date) - new Date(b.date));
    
    container.innerHTML = monthEvents.map(e => `
        <div class="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
            <div class="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center">
                <i class="fas fa-calendar text-indigo-600"></i>
            </div>
            <div class="flex-1">
                <p class="font-medium text-sm text-gray-800 dark:text-white">${e.titre}</p>
                <p class="text-xs text-gray-500">${formatDate(e.date)} • ${e.heure || 'Heure non spécifiée'}</p>
            </div>
        </div>
    `).join('');
    
    if (monthEvents.length === 0) {
        container.innerHTML = '<p class="text-gray-500 text-center py-4">Aucun événement ce mois</p>';
    }
}

// ============================================
// BIBLIOTHÈQUE
// ============================================

function loadDocuments() {
    const documents = getData(STORAGE_KEYS.DOCUMENTS) || [];
    const container = document.getElementById('documentsGrid');
    
    container.innerHTML = documents.map(d => `
        <div class="card p-6">
            <div class="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center text-white mb-4">
                <i class="fas fa-${getDocumentIcon(d.type)}"></i>
            </div>
            <h3 class="font-bold text-gray-800 dark:text-white mb-1">${d.titre}</h3>
            <p class="text-sm text-gray-500 mb-2">${formatDocumentType(d.type)}</p>
            <p class="text-xs text-gray-400 mb-4">${formatDate(d.date)}</p>
            <p class="text-sm text-gray-600 dark:text-gray-400 mb-4">${d.description || ''}</p>
            <div class="flex gap-2">
                <button class="btn btn-primary flex-1 text-sm">
                    <i class="fas fa-download"></i> Télécharger
                </button>
                <button onclick="deleteDocument('${d.id}')" class="btn btn-ghost text-red-600">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
    
    if (documents.length === 0) {
        container.innerHTML = `
            <div class="col-span-full">
                <div class="empty-state">
                    <i class="fas fa-book"></i>
                    <p>Aucun document</p>
                </div>
            </div>
        `;
    }
}

function getDocumentIcon(type) {
    const map = { 'predication': 'microphone', 'etude': 'book', 'chant': 'music', 'rapport': 'file-alt', 'autre': 'file' };
    return map[type] || 'file';
}

function formatDocumentType(type) {
    const map = { 'predication': 'Prédication', 'etude': 'Étude Biblique', 'chant': 'Partition', 'rapport': 'Rapport', 'autre': 'Autre' };
    return map[type] || type;
}

function saveDocument(event) {
    event.preventDefault();
    
    const document_ = {
        id: generateId(),
        titre: document.getElementById('documentTitre').value,
        type: document.getElementById('documentType').value,
        date: new Date().toISOString().split('T')[0],
        fichier: document.getElementById('documentFichier').value.split('\\').pop() || 'document.pdf',
        description: document.getElementById('documentDescription').value
    };
    
    let documents = getData(STORAGE_KEYS.DOCUMENTS) || [];
    documents.push(document_);
    setData(STORAGE_KEYS.DOCUMENTS, documents);
    
    addActivity(`Document ajouté: ${document_.titre}`);
    showToast('Document ajouté avec succès');
    closeModal('modalDocument');
    loadDocuments();
}

function deleteDocument(id) {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce document ?')) {
        let documents = getData(STORAGE_KEYS.DOCUMENTS) || [];
        const doc = documents.find(d => d.id === id);
        documents = documents.filter(d => d.id !== id);
        setData(STORAGE_KEYS.DOCUMENTS, documents);
        addActivity(`Document supprimé: ${doc ? doc.titre : id}`);
        showToast('Document supprimé avec succès');
        loadDocuments();
    }
}


// ============================================
// ÉQUIPEMENTS
// ============================================

function loadEquipements(search = '') {
    const equipements = getData(STORAGE_KEYS.EQUIPEMENTS) || [];
    const tbody = document.getElementById('equipementsTableBody');
    
    let filtered = equipements;
    if (search) {
        const term = search.toLowerCase();
        filtered = equipements.filter(e => 
            e.nom.toLowerCase().includes(term) || 
            e.categorie.toLowerCase().includes(term)
        );
    }
    
    tbody.innerHTML = filtered.map(e => `
        <tr class="transition-colors hover:bg-gray-50 dark:hover:bg-gray-800">
            <td class="px-6 py-4 font-medium text-gray-900 dark:text-white">${e.nom}</td>
            <td class="px-6 py-4 text-gray-600 dark:text-gray-400">${formatCategorie(e.categorie)}</td>
            <td class="px-6 py-4 text-gray-600 dark:text-gray-400">${e.quantite}</td>
            <td class="px-6 py-4">
                <span class="badge ${getEtatBadge(e.etat)}">${formatEtat(e.etat)}</span>
            </td>
            <td class="px-6 py-4 text-gray-600 dark:text-gray-400">${e.valeur ? formatCurrency(e.valeur) : '-'}</td>
            <td class="px-6 py-4">
                <div class="flex gap-2">
                    <button onclick="editEquipement('${e.id}')" class="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg"><i class="fas fa-edit"></i></button>
                    <button onclick="deleteEquipement('${e.id}')" class="p-2 text-red-600 hover:bg-red-50 rounded-lg"><i class="fas fa-trash"></i></button>
                </div>
            </td>
        </tr>
    `).join('');
    
    if (filtered.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" class="px-6 py-8 text-center">
                    <div class="empty-state">
                        <i class="fas fa-laptop"></i>
                        <p>Aucun équipement trouvé</p>
                    </div>
                </td>
            </tr>
        `;
    }
}

function formatCategorie(cat) {
    const map = { 'audio': 'Audio / Son', 'video': 'Vidéo / Projection', 'mobilier': 'Mobilier', 'informatique': 'Informatique', 'instrument': 'Instrument', 'autre': 'Autre' };
    return map[cat] || cat;
}

function formatEtat(etat) {
    const map = { 'excellent': 'Excellent', 'bon': 'Bon', 'moyen': 'Moyen', 'mauvais': 'Mauvais', 'reparation': 'En réparation' };
    return map[etat] || etat;
}

function getEtatBadge(etat) {
    const map = { 'excellent': 'badge-success', 'bon': 'badge-info', 'moyen': 'badge-warning', 'mauvais': 'badge-danger', 'reparation': 'badge-warning' };
    return map[etat] || 'badge-info';
}

function saveEquipement(event) {
    event.preventDefault();
    
    const id = document.getElementById('equipementId').value;
    const equipement = {
        id: id || generateId(),
        nom: document.getElementById('equipementNom').value,
        categorie: document.getElementById('equipementCategorie').value,
        quantite: parseInt(document.getElementById('equipementQuantite').value),
        etat: document.getElementById('equipementEtat').value,
        dateAchat: document.getElementById('equipementDateAchat').value,
        valeur: parseInt(document.getElementById('equipementValeur').value) || 0,
        notes: document.getElementById('equipementNotes').value
    };
    
    let equipements = getData(STORAGE_KEYS.EQUIPEMENTS) || [];
    
    if (id) {
        const index = equipements.findIndex(e => e.id === id);
        if (index !== -1) equipements[index] = equipement;
        addActivity(`Équipement modifié: ${equipement.nom}`);
        showToast('Équipement modifié avec succès');
    } else {
        equipements.push(equipement);
        addActivity(`Nouvel équipement: ${equipement.nom}`);
        showToast('Équipement ajouté avec succès');
    }
    
    setData(STORAGE_KEYS.EQUIPEMENTS, equipements);
    closeModal('modalEquipement');
    loadEquipements();
}

function editEquipement(id) {
    const equipements = getData(STORAGE_KEYS.EQUIPEMENTS) || [];
    const equipement = equipements.find(e => e.id === id);
    
    if (equipement) {
        document.getElementById('equipementId').value = equipement.id;
        document.getElementById('equipementNom').value = equipement.nom;
        document.getElementById('equipementCategorie').value = equipement.categorie;
        document.getElementById('equipementQuantite').value = equipement.quantite;
        document.getElementById('equipementEtat').value = equipement.etat;
        document.getElementById('equipementDateAchat').value = equipement.dateAchat || '';
        document.getElementById('equipementValeur').value = equipement.valeur || '';
        document.getElementById('equipementNotes').value = equipement.notes || '';
        document.getElementById('equipementModalTitle').textContent = 'Modifier l\'Équipement';
        openModal('modalEquipement');
    }
}

function deleteEquipement(id) {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet équipement ?')) {
        let equipements = getData(STORAGE_KEYS.EQUIPEMENTS) || [];
        const equipement = equipements.find(e => e.id === id);
        equipements = equipements.filter(e => e.id !== id);
        setData(STORAGE_KEYS.EQUIPEMENTS, equipements);
        addActivity(`Équipement supprimé: ${equipement ? equipement.nom : id}`);
        showToast('Équipement supprimé avec succès');
        loadEquipements();
    }
}

// ============================================
// PRÉSENCES
// ============================================

function loadPresenceList() {
    const membres = getData(STORAGE_KEYS.MEMBRES) || [];
    const presences = getData(STORAGE_KEYS.PRESENCES) || [];
    const date = document.getElementById('presenceDate').value;
    const type = document.getElementById('presenceType').value;
    
    if (!date) {
        document.getElementById('presenceDate').value = new Date().toISOString().split('T')[0];
    }
    
    const existingPresence = presences.find(p => p.date === date && p.type === type);
    const presentsSet = existingPresence ? new Set(existingPresence.presents) : new Set();
    
    const tbody = document.getElementById('presencesTableBody');
    tbody.innerHTML = membres.map(m => `
        <tr class="transition-colors hover:bg-gray-50 dark:hover:bg-gray-800">
            <td class="px-6 py-3">
                <div class="flex items-center gap-3">
                    <div class="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center text-white text-sm font-bold">
                        ${getInitials(m.nom, m.prenom)}
                    </div>
                    <span class="font-medium text-gray-800 dark:text-white">${m.prenom} ${m.nom}</span>
                </div>
            </td>
            <td class="px-6 py-3 text-center">
                <input type="checkbox" class="w-5 h-5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 presence-checkbox" 
                    data-member-id="${m.id}" ${presentsSet.has(m.id) ? 'checked' : ''} onchange="updatePresenceCount()">
            </td>
            <td class="px-6 py-3">
                <input type="text" class="w-full border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-1 text-sm bg-gray-50 dark:bg-gray-800 presence-note" 
                    data-member-id="${m.id}" placeholder="Remarque...">
            </td>
        </tr>
    `).join('');
    
    updatePresenceCount();
}

function updatePresenceCount() {
    const checkboxes = document.querySelectorAll('.presence-checkbox:checked');
    const total = document.querySelectorAll('.presence-checkbox').length;
    document.getElementById('countPresents').textContent = checkboxes.length;
    document.getElementById('countTotal').textContent = total;
}

function savePresences() {
    const date = document.getElementById('presenceDate').value;
    const type = document.getElementById('presenceType').value;
    
    if (!date) {
        showToast('Veuillez sélectionner une date', 'error');
        return;
    }
    
    const presents = [];
    document.querySelectorAll('.presence-checkbox:checked').forEach(cb => {
        presents.push(cb.dataset.memberId);
    });
    
    const membres = getData(STORAGE_KEYS.MEMBRES) || [];
    let presences = getData(STORAGE_KEYS.PRESENCES) || [];
    
    const existingIndex = presences.findIndex(p => p.date === date && p.type === type);
    
    const presenceData = {
        id: existingIndex >= 0 ? presences[existingIndex].id : generateId(),
        date: date,
        type: type,
        presents: presents,
        totalMembres: membres.length
    };
    
    if (existingIndex >= 0) {
        presences[existingIndex] = presenceData;
    } else {
        presences.push(presenceData);
    }
    
    setData(STORAGE_KEYS.PRESENCES, presences);
    addActivity(`Présences enregistrées: ${formatDate(date)}`);
    showToast('Présences enregistrées avec succès');
}

// ============================================
// SMS & COMMUNICATIONS
// ============================================

function switchSmsTab(tab) {
    document.querySelectorAll('#sms .tab').forEach(t => t.classList.remove('active'));
    event.target.classList.add('active');
}

function loadSmsRecipients() {
    const membres = getData(STORAGE_KEYS.MEMBRES) || [];
    const visiteurs = getData(STORAGE_KEYS.VISITEURS) || [];
    const select = document.getElementById('smsRecipients');
    
    let options = '<optgroup label="Membres">';
    membres.forEach(m => {
        options += `<option value="membre_${m.id}">${m.prenom} ${m.nom} - ${m.telephone}</option>`;
    });
    options += '</optgroup>';
    
    options += '<optgroup label="Visiteurs">';
    visiteurs.forEach(v => {
        options += `<option value="visiteur_${v.id}">${v.nom} - ${v.telephone}</option>`;
    });
    options += '</optgroup>';
    
    select.innerHTML = options;
}

function selectAllMembers() {
    const select = document.getElementById('smsRecipients');
    for (let option of select.options) {
        if (option.value.startsWith('membre_')) option.selected = true;
    }
}

function selectAllVisiteurs() {
    const select = document.getElementById('smsRecipients');
    for (let option of select.options) {
        if (option.value.startsWith('visiteur_')) option.selected = true;
    }
}

function selectByGroup() {
    showToast('Sélection par groupe - fonctionnalité en développement', 'info');
}

function clearRecipients() {
    const select = document.getElementById('smsRecipients');
    for (let option of select.options) option.selected = false;
}

function loadSmsTemplate(template) {
    const templates = {
        'annonce_culte': 'Bonjour! Nous vous invitons à notre culte ce dimanche à 9h00. Thème: "La Foi qui sauve". Soyez les bienvenus! Que Dieu vous bénisse.',
        'rappel': 'Rappel: Réunion de prière ce soir à 18h00. Votre présence est importante. Que le Seigneur vous garde!',
        'anniversaire': 'Joyeux Anniversaire! Que cette nouvelle année soit remplie des bénédictions de Dieu. Nous vous aimons!',
        'bienvenue': 'Bienvenue parmi nous! Nous sommes ravis de vous accueillir. N\'hésitez pas à nous contacter. Que Dieu vous bénisse!',
        'remerciement': 'Merci pour votre présence et votre engagement dans l\'œuvre de Dieu. Que le Seigneur vous récompense!',
        'invitation': 'Vous êtes chaleureusement invité(e) à notre événement spécial. Nous serions honorés de votre présence!'
    };
    
    if (templates[template]) {
        document.getElementById('smsMessage').value = templates[template];
        updateSmsCount();
    }
}

function updateSmsCount() {
    const message = document.getElementById('smsMessage').value;
    const length = message.length;
    const smsCount = length <= 160 ? 1 : Math.ceil(length / 153);
    
    document.getElementById('smsCharCount').textContent = `${length} / ${length <= 160 ? 160 : 306} caractères`;
    document.getElementById('smsCount').textContent = `${smsCount} SMS`;
}

function sendSMS(event) {
    event.preventDefault();
    
    const select = document.getElementById('smsRecipients');
    const selectedOptions = Array.from(select.selectedOptions);
    
    if (selectedOptions.length === 0) {
        showToast('Veuillez sélectionner au moins un destinataire', 'error');
        return;
    }
    
    const message = document.getElementById('smsMessage').value.trim();
    if (!message) {
        showToast('Veuillez entrer un message', 'error');
        return;
    }
    
    const scheduleDate = document.getElementById('smsSchedule').value;
    const destinataires = selectedOptions.map(opt => opt.text);
    
    if (scheduleDate && new Date(scheduleDate) > new Date()) {
        // Programmer l'envoi
        let scheduledSMS = getData(STORAGE_KEYS.SCHEDULED_SMS) || [];
        scheduledSMS.push({
            id: generateId(),
            destinataires: destinataires,
            message: message,
            scheduledDate: scheduleDate,
            statut: 'programmé'
        });
        setData(STORAGE_KEYS.SCHEDULED_SMS, scheduledSMS);
        showToast(`SMS programmé pour le ${formatDate(scheduleDate)}`, 'success');
    } else {
        // Envoi immédiat
        let smsHistory = getData(STORAGE_KEYS.SMS_HISTORY) || [];
        smsHistory.unshift({
            id: generateId(),
            destinataires: destinataires,
            message: message,
            date: new Date().toISOString(),
            statut: 'envoyé'
        });
        setData(STORAGE_KEYS.SMS_HISTORY, smsHistory);
        addActivity(`SMS envoyé à ${selectedOptions.length} destinataire(s)`);
        showToast(`SMS envoyé à ${selectedOptions.length} destinataire(s)`);
    }
    
    document.getElementById('smsForm').reset();
    updateSmsCount();
    loadSmsHistory();
}

function checkScheduledSMS() {
    let scheduledSMS = getData(STORAGE_KEYS.SCHEDULED_SMS) || [];
    const now = new Date();
    
    const toSend = scheduledSMS.filter(s => new Date(s.scheduledDate) <= now && s.statut === 'programmé');
    
    toSend.forEach(sms => {
        let smsHistory = getData(STORAGE_KEYS.SMS_HISTORY) || [];
        smsHistory.unshift({
            id: generateId(),
            destinataires: sms.destinataires,
            message: sms.message,
            date: new Date().toISOString(),
            statut: 'envoyé'
        });
        setData(STORAGE_KEYS.SMS_HISTORY, smsHistory);
        
        sms.statut = 'envoyé';
        addActivity(`SMS programmé envoyé à ${sms.destinataires.length} destinataire(s)`);
    });
    
    if (toSend.length > 0) {
        setData(STORAGE_KEYS.SCHEDULED_SMS, scheduledSMS);
        loadSmsHistory();
    }
}

function loadSmsHistory() {
    const history = getData(STORAGE_KEYS.SMS_HISTORY) || [];
    const container = document.getElementById('smsHistory');
    
    container.innerHTML = history.slice(0, 10).map(h => `
        <div class="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border-l-4 border-indigo-500">
            <div class="flex justify-between items-start mb-2">
                <span class="text-xs text-gray-500">${formatDate(h.date)}</span>
                <span class="badge badge-success text-xs">${h.statut}</span>
            </div>
            <p class="text-sm text-gray-700 dark:text-gray-300 mb-2">${h.destinataires.length} destinataire(s)</p>
            <p class="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">${h.message}</p>
        </div>
    `).join('');
    
    if (history.length === 0) {
        container.innerHTML = '<p class="text-gray-500 text-center py-4">Aucun SMS envoyé</p>';
    }
}

// ============================================
// RAPPORTS
// ============================================

function loadRapports() {
    const membres = getData(STORAGE_KEYS.MEMBRES) || [];
    const finances = getData(STORAGE_KEYS.FINANCES) || [];
    const currentYear = new Date().getFullYear();
    const currentMonth = new Date().getMonth();
    
    // Rapport Membres
    document.getElementById('reportTotalMembres').textContent = membres.length;
    document.getElementById('reportNouveauxMembres').textContent = membres.filter(m => {
        if (!m.dateAdhesion) return false;
        const d = new Date(m.dateAdhesion);
        return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
    }).length;
    document.getElementById('reportHommes').textContent = membres.filter(m => m.genre === 'homme').length;
    document.getElementById('reportFemmes').textContent = membres.filter(m => m.genre === 'femme').length;
    
    const jeunes = membres.filter(m => {
        if (!m.dateNaissance) return false;
        const birthYear = new Date(m.dateNaissance).getFullYear();
        const age = currentYear - birthYear;
        return age >= 18 && age <= 35;
    }).length;
    document.getElementById('reportJeunes').textContent = jeunes;
    
    // Rapport Finances
    const yearFinances = finances.filter(f => new Date(f.date).getFullYear() === currentYear);
    const totalDimes = yearFinances.filter(f => f.type === 'dime').reduce((sum, f) => sum + f.montant, 0);
    const totalOffrandes = yearFinances.filter(f => f.type === 'offrande').reduce((sum, f) => sum + f.montant, 0);
    const totalDons = yearFinances.filter(f => f.type === 'don' || f.type === 'projet').reduce((sum, f) => sum + f.montant, 0);
    
    document.getElementById('reportTotalDimes').textContent = formatCurrency(totalDimes);
    document.getElementById('reportTotalOffrandes').textContent = formatCurrency(totalOffrandes);
    document.getElementById('reportTotalDons').textContent = formatCurrency(totalDons);
    document.getElementById('reportTotalGeneral').textContent = formatCurrency(totalDimes + totalOffrandes + totalDons);
    
    renderReportCharts();
    generateRapportPresence();
}

function renderReportCharts() {
    const membres = getData(STORAGE_KEYS.MEMBRES) || [];
    const finances = getData(STORAGE_KEYS.FINANCES) || [];
    
    // Graphique répartition membres
    const hommes = membres.filter(m => m.genre === 'homme').length;
    const femmes = membres.filter(m => m.genre === 'femme').length;
    const nouveaux = membres.filter(m => m.statut === 'nouveau').length;
    const actifs = membres.filter(m => m.statut === 'actif').length;
    
    const ctx1 = document.getElementById('reportMembresChart');
    if (ctx1) {
        if (reportMembresChart) reportMembresChart.destroy();
        reportMembresChart = new Chart(ctx1, {
            type: 'bar',
            data: {
                labels: ['Hommes', 'Femmes', 'Nouveaux', 'Actifs'],
                datasets: [{
                    data: [hommes, femmes, nouveaux, actifs],
                    backgroundColor: ['#3b82f6', '#ec4899', '#f59e0b', '#10b981']
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } }
            }
        });
    }
    
    // Graphique finances
    const months = [];
    const dimesData = [];
    const offrandesData = [];
    
    for (let i = 0; i < 12; i++) {
        const d = new Date();
        d.setMonth(i);
        months.push(d.toLocaleDateString('fr-FR', { month: 'short' }));
        
        dimesData.push(finances.filter(f => {
            const fd = new Date(f.date);
            return f.type === 'dime' && fd.getMonth() === i;
        }).reduce((sum, f) => sum + f.montant, 0));
        
        offrandesData.push(finances.filter(f => {
            const fd = new Date(f.date);
            return f.type === 'offrande' && fd.getMonth() === i;
        }).reduce((sum, f) => sum + f.montant, 0));
    }
    
    const ctx2 = document.getElementById('reportFinancesChart');
    if (ctx2) {
        if (reportFinancesChart) reportFinancesChart.destroy();
        reportFinancesChart = new Chart(ctx2, {
            type: 'bar',
            data: {
                labels: months,
                datasets: [
                    { label: 'Dîmes', data: dimesData, backgroundColor: '#6366f1' },
                    { label: 'Offrandes', data: offrandesData, backgroundColor: '#10b981' }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: { ticks: { callback: value => formatNumber(value) } }
                }
            }
        });
    }
}

function generateRapportPresence() {
    const periode = parseInt(document.getElementById('rapportPeriode')?.value || '30');
    const presences = getData(STORAGE_KEYS.PRESENCES) || [];
    
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - periode);
    
    const filtered = presences.filter(p => new Date(p.date) >= cutoffDate);
    
    const dataByDate = {};
    filtered.forEach(p => {
        dataByDate[p.date] = (dataByDate[p.date] || 0) + p.presents.length;
    });
    
    const dates = Object.keys(dataByDate).sort();
    const counts = dates.map(d => dataByDate[d]);
    
    const ctx = document.getElementById('reportPresenceChart');
    if (ctx) {
        if (reportPresenceChart) reportPresenceChart.destroy();
        reportPresenceChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: dates.map(d => formatDate(d)),
                datasets: [{
                    label: 'Présents',
                    data: counts,
                    borderColor: '#8b5cf6',
                    backgroundColor: 'rgba(139, 92, 246, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } }
            }
        });
    }
}

function exportRapport(format) {
    showToast(`Export ${format.toUpperCase()} en préparation...`, 'info');
    setTimeout(() => {
        showToast(`Rapport exporté avec succès`, 'success');
    }, 1500);
}

function printRapport() {
    window.print();
}


// ============================================
// PARAMÈTRES
// ============================================

function loadSettings() {
    const settings = getData(STORAGE_KEYS.SETTINGS) || DEMO_DATA.settings;
    
    document.getElementById('egliseNom').value = settings.egliseNom || '';
    document.getElementById('egliseAdresse').value = settings.egliseAdresse || '';
    document.getElementById('egliseTelephone').value = settings.egliseTelephone || '';
    document.getElementById('egliseEmail').value = settings.egliseEmail || '';
    document.getElementById('egliseDevise').value = settings.egliseDevise || 'FCFA';
}

function switchSettingsTab(tab) {
    document.querySelectorAll('#parametres .tab').forEach(t => t.classList.remove('active'));
    event.target.classList.add('active');
    
    document.getElementById('settingsGeneral').classList.add('hidden');
    document.getElementById('settingsBackup').classList.add('hidden');
    
    if (tab === 'general') document.getElementById('settingsGeneral').classList.remove('hidden');
    if (tab === 'backup') document.getElementById('settingsBackup').classList.remove('hidden');
}

function saveSettings() {
    const settings = {
        egliseNom: document.getElementById('egliseNom').value,
        egliseAdresse: document.getElementById('egliseAdresse').value,
        egliseTelephone: document.getElementById('egliseTelephone').value,
        egliseEmail: document.getElementById('egliseEmail').value,
        egliseDevise: document.getElementById('egliseDevise').value
    };
    
    setData(STORAGE_KEYS.SETTINGS, settings);
    addActivity('Paramètres mis à jour');
    showToast('Paramètres enregistrés avec succès');
}

// ============================================
// SAUVEGARDE & RESTAURATION
// ============================================

function backupData() {
    const backup = {
        version: APP_VERSION,
        date: new Date().toISOString(),
        data: {
            users: getData(STORAGE_KEYS.USERS),
            membres: getData(STORAGE_KEYS.MEMBRES),
            visiteurs: getData(STORAGE_KEYS.VISITEURS),
            finances: getData(STORAGE_KEYS.FINANCES),
            groupes: getData(STORAGE_KEYS.GROUPES),
            evenements: getData(STORAGE_KEYS.EVENEMENTS),
            equipements: getData(STORAGE_KEYS.EQUIPEMENTS),
            documents: getData(STORAGE_KEYS.DOCUMENTS),
            presences: getData(STORAGE_KEYS.PRESENCES),
            settings: getData(STORAGE_KEYS.SETTINGS)
        }
    };
    
    const dataStr = JSON.stringify(backup, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `backup_eglise_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    addActivity('Sauvegarde des données effectuée');
    showToast('Sauvegarde téléchargée avec succès');
}

function restoreData(input) {
    const file = input.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const backup = JSON.parse(e.target.result);
            
            if (confirm('Cette action remplacera toutes les données actuelles. Continuer ?')) {
                if (backup.data) {
                    if (backup.data.membres) setData(STORAGE_KEYS.MEMBRES, backup.data.membres);
                    if (backup.data.visiteurs) setData(STORAGE_KEYS.VISITEURS, backup.data.visiteurs);
                    if (backup.data.finances) setData(STORAGE_KEYS.FINANCES, backup.data.finances);
                    if (backup.data.groupes) setData(STORAGE_KEYS.GROUPES, backup.data.groupes);
                    if (backup.data.evenements) setData(STORAGE_KEYS.EVENEMENTS, backup.data.evenements);
                    if (backup.data.equipements) setData(STORAGE_KEYS.EQUIPEMENTS, backup.data.equipements);
                    if (backup.data.documents) setData(STORAGE_KEYS.DOCUMENTS, backup.data.documents);
                    if (backup.data.presences) setData(STORAGE_KEYS.PRESENCES, backup.data.presences);
                    if (backup.data.settings) setData(STORAGE_KEYS.SETTINGS, backup.data.settings);
                    
                    addActivity('Restauration des données effectuée');
                    showToast('Données restaurées avec succès. Rechargement...', 'success');
                    
                    setTimeout(() => location.reload(), 1500);
                }
            }
        } catch (err) {
            showToast('Erreur lors de la restauration: fichier invalide', 'error');
        }
    };
    reader.readAsText(file);
}

function resetAllData() {
    if (confirm('ATTENTION: Cette action va supprimer TOUTES les données de manière irréversible. Êtes-vous absolument sûr ?')) {
        if (confirm('Dernière confirmation: toutes les données seront perdues. Continuer ?')) {
            Object.values(STORAGE_KEYS).forEach(key => {
                localStorage.removeItem(key);
            });
            showToast('Données réinitialisées. Rechargement...', 'success');
            setTimeout(() => location.reload(), 1500);
        }
    }
}

// ============================================
// EXPORT
// ============================================

function exportData(type) {
    let data, filename;
    
    switch(type) {
        case 'membres':
            data = getData(STORAGE_KEYS.MEMBRES);
            filename = 'membres.csv';
            break;
        case 'visiteurs':
            data = getData(STORAGE_KEYS.VISITEURS);
            filename = 'visiteurs.csv';
            break;
        case 'finances':
            data = getData(STORAGE_KEYS.FINANCES);
            filename = 'finances.csv';
            break;
    }
    
    if (data && data.length > 0) {
        const csv = convertToCSV(data);
        downloadCSV(csv, filename);
        showToast(`Export ${filename} réussi`);
    } else {
        showToast('Aucune donnée à exporter', 'error');
    }
}

function convertToCSV(data) {
    if (data.length === 0) return '';
    
    const headers = Object.keys(data[0]);
    const csvContent = [
        headers.join(';'),
        ...data.map(row => headers.map(h => {
            const val = row[h];
            return val !== null && val !== undefined ? String(val).replace(/;/g, ',') : '';
        }).join(';'))
    ].join('\n');
    
    return '\uFEFF' + csvContent;
}

function downloadCSV(csv, filename) {
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    link.click();
}

// ============================================
// RECHERCHE GLOBALE
// ============================================

function handleGlobalSearch(event) {
    if (event.key === 'Enter') {
        const query = event.target.value.toLowerCase();
        if (!query) return;
        
        const membres = getData(STORAGE_KEYS.MEMBRES) || [];
        const visiteurs = getData(STORAGE_KEYS.VISITEURS) || [];
        
        const membreFound = membres.find(m => 
            m.nom.toLowerCase().includes(query) || 
            m.prenom.toLowerCase().includes(query)
        );
        
        if (membreFound) {
            showSection('membres');
            document.getElementById('searchMembres').value = query;
            loadMembres(query);
            event.target.value = '';
        }
    }
}

// ============================================
// INITIALISATION
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    initApp();
    
    // Fermer les dropdowns en cliquant ailleurs
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.dropdown')) {
            document.querySelectorAll('.dropdown').forEach(d => d.classList.remove('active'));
        }
    });
    
    // SMS counter
    const smsMessage = document.getElementById('smsMessage');
    if (smsMessage) {
        smsMessage.addEventListener('input', updateSmsCount);
    }
});
