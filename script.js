/*
========================================
    GESTIONNAIRE DE TÂCHES - TASKMASTER
========================================

Ce fichier JavaScript gère toutes les interactions de notre application de gestion de tâches.
Il permet d'ajouter, cocher, décocher et supprimer des tâches.

Structure du code :
1. Initialisation (quand la page se charge)
2. Fonctions utilitaires (créer, ajouter, modifier, supprimer)
3. Gestion des événements (clics, touches)
4. Sauvegarde et chargement des données
*/

// ========================================
// 1. INITIALISATION - Quand la page se charge
// ========================================

// On attend que la page soit complètement chargée avant d'exécuter le code
document.addEventListener('DOMContentLoaded', function() {
    
    // ========================================
    // 2. RÉCUPÉRATION DES ÉLÉMENTS HTML
    // ========================================
    
    // On récupère les éléments HTML dont on a besoin
    const taskList = document.getElementById('task-list');        // La liste des tâches
    const newTaskInput = document.getElementById('new-task');     // Le champ de saisie
    const addButton = document.querySelector('.task-form button'); // Le bouton "Ajouter"
    
    console.log('✅ Page chargée, éléments récupérés');
    
    // ========================================
    // 3. FONCTIONS UTILITAIRES
    // ========================================
    
    /**
     * Crée un nouvel élément HTML pour une tâche
     * @param {string} taskText - Le texte de la tâche
     * @param {boolean} isCompleted - Si la tâche est déjà terminée
     * @returns {HTMLElement} - L'élément HTML de la tâche
     */
    function createTaskElement(taskText, isCompleted = false) {
        console.log(`📝 Création d'une nouvelle tâche : "${taskText}"`);
        
        // On crée un nouvel élément <li> (liste item)
        const li = document.createElement('li');
        li.className = 'task-item'; // On lui donne la classe CSS
        
        // Si la tâche est terminée, on ajoute la classe "done"
        if (isCompleted) {
            li.classList.add('done');
            console.log('✅ Tâche marquée comme terminée');
        }
        
        // On remplit l'élément avec le HTML nécessaire
        li.innerHTML = `
            <input type="checkbox" class="task-checkbox" ${isCompleted ? 'checked' : ''}>
            <span class="task-text">${taskText}</span>
            <button class="delete-btn">×</button>
        `;
        
        return li; // On retourne l'élément créé
    }
    
    /**
     * Ajoute une nouvelle tâche à la liste
     */
    function addTask() {
        console.log('➕ Tentative d\'ajout d\'une nouvelle tâche');
        
        try {
            // On récupère le texte saisi et on supprime les espaces en trop
            const taskText = newTaskInput.value.trim();
            
            // On vérifie qu'il y a bien du texte
            if (!taskText) {
                throw new Error('Aucun texte saisi pour la tâche');
            }
            
            console.log(`✅ Ajout de la tâche : "${taskText}"`);
            
            // On crée l'élément HTML de la tâche
            const newTask = createTaskElement(taskText);
            
            // On l'ajoute à la liste
            taskList.appendChild(newTask);
            
            // On vide le champ de saisie
            newTaskInput.value = '';
            console.log('🧹 Champ de saisie vidé');
            
            // On ajoute les événements à cette nouvelle tâche
            addTaskEvents(newTask);
            
            // On sauvegarde les tâches
            saveTasks();
            
        } catch (error) {
            console.error('❌ Erreur lors de l\'ajout de la tâche :', error.message);
            // Optionnel : afficher un message à l'utilisateur
            alert('Erreur : ' + error.message);
        }
    }
    
    /**
     * Change l'état d'une tâche (terminée ou non)
     * @param {HTMLElement} taskItem - L'élément HTML de la tâche
     */
    function toggleTask(taskItem) {
        console.log('🔄 Changement d\'état d\'une tâche');
        
        // On récupère la case à cocher et le texte
        const checkbox = taskItem.querySelector('.task-checkbox');
        const taskText = taskItem.querySelector('.task-text');
        
        // Si la case est cochée
        if (checkbox.checked) {
            console.log('✅ Tâche cochée');
            taskItem.classList.add('done');                    // On ajoute la classe CSS
            taskText.style.textDecoration = 'line-through';   // On barre le texte
            taskText.style.color = 'gray';                    // On change la couleur
        } else {
            console.log('❌ Tâche décochée');
            taskItem.classList.remove('done');                // On retire la classe CSS
            taskText.style.textDecoration = 'none';           // On retire le barré
            taskText.style.color = '#222';                    // On remet la couleur normale
        }
        
        // On sauvegarde les changements
        saveTasks();
    }
    
    /**
     * Supprime une tâche de la liste
     * @param {HTMLElement} taskItem - L'élément HTML de la tâche à supprimer
     */
    function deleteTask(taskItem) {
        console.log('🗑️ Suppression d\'une tâche');
        
        // On supprime l'élément de la page
        taskItem.remove();
        
        // On sauvegarde les changements
        saveTasks();
    }
    
    /**
     * Ajoute tous les événements nécessaires à une tâche
     * @param {HTMLElement} taskItem - L'élément HTML de la tâche
     */
    function addTaskEvents(taskItem) {
        console.log('🎯 Ajout des événements à une tâche');
        
        // On récupère les éléments de la tâche
        const checkbox = taskItem.querySelector('.task-checkbox');
        const deleteBtn = taskItem.querySelector('.delete-btn');
        const taskText = taskItem.querySelector('.task-text');
        
        // ÉVÉNEMENT 1 : Clic sur la case à cocher
        checkbox.addEventListener('change', function() {
            console.log('🖱️ Clic sur la case à cocher');
            toggleTask(taskItem);
        });
        
        // ÉVÉNEMENT 2 : Clic sur le bouton de suppression
        deleteBtn.addEventListener('click', function() {
            console.log('🖱️ Clic sur le bouton de suppression');
            deleteTask(taskItem);
        });
        
        // ÉVÉNEMENT 3 : Clic sur le texte de la tâche (pour cocher/décocher)
        taskText.addEventListener('click', function() {
            console.log('🖱️ Clic sur le texte de la tâche');
            checkbox.checked = !checkbox.checked; // On inverse l'état de la case
            toggleTask(taskItem);
        });
    }
    
    // ========================================
    // 4. GESTION DES ÉVÉNEMENTS PRINCIPAUX
    // ========================================
    
    // ÉVÉNEMENT 1 : Clic sur le bouton "Ajouter"
    addButton.addEventListener('click', function() {
        console.log('🖱️ Clic sur le bouton "Ajouter"');
        addTask();
    });
    
    // ÉVÉNEMENT 2 : Appui sur la touche Entrée dans le champ de saisie
    newTaskInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            console.log('⌨️ Touche Entrée pressée');
            addTask();
        }
    });
    
    // ========================================
    // 5. SAUVEGARDE ET CHARGEMENT DES DONNÉES
    // ========================================
    
    /**
     * Sauvegarde toutes les tâches dans le navigateur
     */
    function saveTasks() {
        console.log('💾 Sauvegarde des tâches');
        
        try {
            const tasks = []; // Tableau pour stocker les tâches
            const taskItems = taskList.querySelectorAll('.task-item');
            
            // On parcourt toutes les tâches
            taskItems.forEach(function(taskItem) {
                const text = taskItem.querySelector('.task-text').textContent;
                const isCompleted = taskItem.querySelector('.task-checkbox').checked;
                
                // On ajoute la tâche au tableau
                tasks.push({ 
                    text: text, 
                    completed: isCompleted 
                });
            });
            
            // On sauvegarde dans le navigateur (localStorage)
            localStorage.setItem('tasks', JSON.stringify(tasks));
            console.log(`✅ ${tasks.length} tâches sauvegardées`);
            
        } catch (error) {
            console.error('❌ Erreur lors de la sauvegarde :', error.message);
            // Optionnel : afficher un message à l'utilisateur
            alert('Erreur de sauvegarde : ' + error.message);
        }
    }
    
    /**
     * Charge les tâches sauvegardées depuis le navigateur
     */
    function loadTasks() {
        console.log('📂 Chargement des tâches sauvegardées');
        
        try {
            // On récupère les tâches sauvegardées
            const savedTasks = localStorage.getItem('tasks');
            
            if (!savedTasks) {
                console.log('ℹ️ Aucune tâche sauvegardée trouvée');
                return;
            }
            
            console.log('✅ Tâches trouvées, chargement...');
            
            // On convertit le texte JSON en objet JavaScript
            const tasks = JSON.parse(savedTasks);
            
            // On vide la liste actuelle
            taskList.innerHTML = '';
            
            // On recrée toutes les tâches
            tasks.forEach(function(task) {
                const taskElement = createTaskElement(task.text, task.completed);
                taskList.appendChild(taskElement);
                addTaskEvents(taskElement);
            });
            
            console.log(`✅ ${tasks.length} tâches chargées`);
            
        } catch (error) {
            console.error('❌ Erreur lors du chargement :', error.message);
            // Optionnel : afficher un message à l'utilisateur
            alert('Erreur de chargement : ' + error.message);
        }
    }
    
    // ========================================
    // 6. INITIALISATION FINALE
    // ========================================
    
    // On charge les tâches sauvegardées au démarrage
    loadTasks();
    
    // On ajoute les événements aux tâches existantes
    const existingTasks = taskList.querySelectorAll('.task-item');
    existingTasks.forEach(addTaskEvents);
    console.log(`🎯 Événements ajoutés à ${existingTasks.length} tâches existantes`);
    
    console.log('🚀 Application Taskmaster initialisée avec succès !');
});
