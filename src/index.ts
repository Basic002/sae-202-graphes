import { Graphe } from "./Graphe";
import { DAG } from "./DAG";

function testGraphe() {
    console.log("=== Test du Graphe classique ===");
    const g = new Graphe("IOFiles/exemple.gr");

    console.log("Nombre de sommets :", g.getNbSommets());
    console.log("Nombre d'arcs :", g.getArcs());

    console.log("Successeurs du sommet 0 :", g.getSuccesseurs(0));
    console.log("Prédécesseurs du sommet 3 :", g.getPredecesseurs(3));
    console.log("Voisins du sommet 2 :", g.getVoisins(2));

    // Test ajout et suppression d'arc
    g.ajouterArc(1, 4, 8);
    console.log("Arc (1 -> 4) ajouté :", g.existeArc(1, 4));
    g.retirerArc(1, 4);
    console.log("Arc (1 -> 4) retiré :", g.existeArc(1, 4));

    // Sauvegarde dans un nouveau fichier
    g.sauvegarder("IOFiles/resultat.gr");
    console.log("Graphe sauvegardé dans IOFiles/resultat.gr");
}

function testDAG() {
    console.log("\n=== Test du DAG avec tri topologique ===");
    const dag = new DAG("IOFiles/exemple.gr");

    try {
        const ordre = dag.triTopologique();
        console.log("Ordre topologique :", ordre);
    } catch (e) {
        console.error("Erreur :", (e as Error).message);
    }
}

testGraphe();
testDAG();
