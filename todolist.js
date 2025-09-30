const prompt = require("prompt-sync")();

let taches = []


function addTache(talk){
    talk=prompt("Entrez la description de la tâche :")
    taches.push({id:taches.length+1,description:talk,isDone:false})
    console.log("Tache ajoutée avec succés");
    
    return taches
}


let tab=[]
let result = null;
function findtask(tab){
    let titre=prompt("entrer une tache à rechercher: ")
for (let i = 0; i < tab.length; i++) {
    if(tab[i].description == titre)  {
        console.log(tab[i])

        }
    }
}



function modifiertache(tab){
    let idm=prompt("Entre l'id de la tache à modifier: ")
        if (idm>tab.length || idm <0) {
            console.log("cette tache n'existe pas")
            return;
        }
    console.log(tab[idm-1])
    let newdesc=prompt("Entrer une nouvelle description")
    tab[idm-1].description = newdesc
    return tab
}






function removeItem(tab) {
    let itemToRemove = prompt("Donne l'id de la tache a supprimer")
    if(itemToRemove>0 && itemToRemove<=tab.length){
        console.log("tache supprimée avec succés.");
        
    tab.splice(itemToRemove-1, 1);
 }else{console.log("la tache selectionnée n'existe pas!!");
 }
        return tab
}
    
           




function changestatus(tab) {
    let tches=prompt("entrer l'id du tache que vous voulez changer status")
    if (tches >0 && tches<=tab.length){
    tab[tches-1].isDone = !tab[tches-1].isDone
    }else{console.log("la tache selectionnée n'existe pas!!");}
    return tab
}


function affichage(){
    let a ;
    for(let i=0;i<taches.length;i++){
        if (taches[i].isDone == true){
            a="Terminée"; 
            console.log(taches[i].id + ". " + taches[i].description + ": " + a);
                      
        }else{
            a="En attente";
            console.log(taches[i].id + ". " + taches[i].description + ": " + a);
            
        }
        
        
        
    }
    
}


function affichageSpecifiqueTasks(){
    let wanted = prompt("1. Afficher les taches en attente.\n 2. Afficher les taches terminées")
    switch (wanted) {
        case 1:
            for(let j=0; j<taches.length;j++){
        if(taches[i].isDone == true){
        console.log(taches[i]);
        }
        }

            break;
        case 2:
        for(let j=0; j<taches.length;j++){
        if(taches[i].isDone == false){
        console.log(taches[i]);
        }
        }
        default:
            console.log("invalid input!!!");
            
            break;
    }
    
}

















while(true){
    console.log("=== To-Do List === \n1. Afficher les tâches\n2. Ajouter une tâche\n3. Rechercher une tâche\n4. Modifier une tâche\n5. Supprimer une tâche\n6. Marquer une tâche comme terminée\n7. Afficher tâches terminées / en attente\n0. Quitter");
    let choice = prompt("Choisissez une option: ");
    if (choice == 0)break


    switch (choice) {
        case "1":
            affichage(taches)
            
            break;
        case "2":
            addTache(taches)
            break;

        case "3":
            findtask(taches)
            break;
        
        case "4":
            modifiertache(taches)
            break;

        case "5":
            removeItem(taches)
            break;
        case "6":
            changestatus(taches)
            break;
        case "7":
            affichageSpecifiqueTasks(taches)
        default:
            console.log("ALERT: choix invalide!!!");
            break;
    }




















































}