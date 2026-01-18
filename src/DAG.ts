import { Graphe } from "./Graphe";

export class DAG extends Graphe {
    triTopologique(): number[] {
        const inDegres = new Array(this.getNbSommets()).fill(0);
        for (let i = 0; i < this.getNbSommets(); i++) {
            for (const j of this.getSuccesseurs(i)) {
                inDegres[j]++;
            }
        }

        const file: number[] = [];
        for (let i = 0; i < inDegres.length; i++) {
            if (inDegres[i] === 0) file.push(i);
        }

        const ordre: number[] = [];
        while (file.length > 0) {
            const u = file.shift()!;
            ordre.push(u);
            for (const v of this.getSuccesseurs(u)) {
                inDegres[v]--;
                if (inDegres[v] === 0) file.push(v);
            }
        }

        if (ordre.length !== this.getNbSommets()) {
            throw new Error("Le graphe contient un cycle !");
        }
        return ordre;
    }
}
