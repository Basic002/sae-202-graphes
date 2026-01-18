import { readFileSync, createWriteStream } from "fs";

export class Graphe {
    private nbSommets: number = 0;
    private arcs: Map<number, Map<number, number>> = new Map();

    constructor(path?: string) {
        if (path) this.chargerDepuisFichier(path);
    }

    redimensionner(nb: number): void {
        this.nbSommets = nb;
        for (let i = 0; i < nb; i++) {
            if (!this.arcs.has(i)) this.arcs.set(i, new Map());
        }
        for (let key of [...this.arcs.keys()]) {
            if (key >= nb) this.arcs.delete(key);
        }
    }

    getNbSommets(): number {
        return this.nbSommets;
    }

    getArcs(): number {
        let total = 0;
        for (const voisins of this.arcs.values()) total += voisins.size;
        return total;
    }

    ajouterArc(i: number, j: number, poids: number): void {
        if (i >= this.nbSommets || j >= this.nbSommets)
            throw new Error("Sommet inexistant.");
        if (!this.arcs.has(i)) this.arcs.set(i, new Map());
        this.arcs.get(i)!.set(j, poids);
    }

    retirerArc(i: number, j: number): void {
        this.arcs.get(i)?.delete(j);
    }

    existeArc(i: number, j: number): boolean {
        return this.arcs.get(i)?.has(j) || false;
    }

    getPoids(i: number, j: number): number | undefined {
        return this.arcs.get(i)?.get(j);
    }

    getSuccesseurs(i: number): number[] {
        return [...(this.arcs.get(i)?.keys() || [])];
    }

    getPredecesseurs(j: number): number[] {
        let preds: number[] = [];
        for (const [k, voisins] of this.arcs) {
            if (voisins.has(j)) preds.push(k);
        }
        return preds;
    }

    getVoisins(i: number): number[] {
        const succ = this.getSuccesseurs(i);
        const pred = this.getPredecesseurs(i);
        return Array.from(new Set([...succ, ...pred]));
    }

    chargerDepuisFichier(path: string): void {
        const lignes = readFileSync(path, "utf8").trim().split("\n");
        const [nbS, nbA] = lignes[0].split(" ").map(Number);
        this.redimensionner(nbS);
        for (let i = 1; i <= nbA; i++) {
            const [from, to, poids] = lignes[i].split(" ").map(Number);
            this.ajouterArc(from, to, poids);
        }
    }

    sauvegarder(path: string): void {
        const output = createWriteStream(path);
        output.write(`${this.nbSommets} ${this.getArcs()}\n`);
        for (const [i, voisins] of this.arcs) {
            for (const [j, p] of voisins) {
                output.write(`${i} ${j} ${p}\n`);
            }
        }
        output.end();
    }
}
