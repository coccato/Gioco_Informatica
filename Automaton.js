class Automaton {

    // Lista dei nodi da esplorare (open list)
    expandable = [];

    // Lista dei nodi già esplorati (closed list)
    expanded = [];

    constructor(x, y, env, goalX, goalY) {
        this.initalX = x;       // posizione iniziale X
        this.initialY = y;      // posizione iniziale Y
        this.env = env;         // riferimento all'ambiente
        this.goalX = goalX;     // coordinata goal X
        this.goalY = goalY;     // coordinata goal Y
    }

    // Genera i nodi successori (movimenti su/giu/destra/sinistra)
    getSuccessors(state) {
         let successors = [];
        let x = state.x;
        let y = state.y;

        // Movimento a destra
        x++;
        if (x < this.env.width && !this.env.underObstacle(x, y)) {
            successors.push(new State(x, y, state.g + 1, this.heuristic(x, y), state));
        }

        // Movimento a sinistra
        x -= 2;
        if (x >= 0 && !this.env.underObstacle(x, y)) {
            successors.push(new State(x, y, state.g + 1, this.heuristic(x, y), state));
        }

        // Ripristino x
        x++;

        // Movimento in basso
        y++;
        if (y < this.env.height && !this.env.underObstacle(x, y)) {
            successors.push(new State(x, y, state.g + 1, this.heuristic(x, y), state));
        }

        // Movimento in alto
        y -= 2;
        if (y >= 0 && !this.env.underObstacle(x, y)) {
            successors.push(new State(x, y, state.g + 1, this.heuristic(x, y), state));
        }

        // Rimuove stati già visitati
        this.removeExpandedSuccessors(successors);

        return successors;
    }

    canMove(state){
        let x =state.x;
        let y = state.y;
        return (x >= 0 && x < this.env.width && y >= 0 && y < this.env.height && !this.env.underObstacle(x, y));
    }
    
      
    // Euristica Manhattan
    heuristic(stateX, stateY) {
        return Math.abs(stateX - this.goalX) +
            Math.abs(stateY - this.goalY);
    }

    // Rimuove duplicati e aggiorna se trova percorso migliore
    removeExpandedSuccessors(successors) {
    

        // Controllo lista chiusa
        for (let i = 0; i < this.expanded.length; i++) {
            for (let j = 0; j < successors.length; j++) {

                if (this.expanded[i].isEqual(successors[j])) {

                    if (successors[j].g < this.expanded[i].g) {
                        this.expanded[i].g = successors[j].g;
                        this.expanded[i].previous = successors[j].previous;
                    }

                    successors.splice(j, 1);
                }
            }
        }

        // Controllo lista aperta
        for (let i = 0; i < this.expandable.length; i++) {
            for (let j = 0; j < successors.length; j++) {

                if (this.expandable[i].isEqual(successors[j])) {

                    if (successors[j].g < this.expandable[i].g) {
                        this.expandable[i].g = successors[j].g;
                        this.expandable[i].previous = successors[j].previous;
                    }

                    successors.splice(j, 1); // elimina lo stato dall'array dei successori
                }
            }
        }
    }

    // Trova indice del nodo con f minimo
    getPosLowestF() {

        let minF = Number.MAX_SAFE_INTEGER;
        let posMinF;

        for (let i = 0; i < this.expandable.length; i++) {
            if (this.expandable[i].f() < minF) {
                minF = this.expandable[i].f();
                posMinF = i;
            }
        }

        return posMinF;
    }

    // Algoritmo A*
    aStar() {
       // Inserisce stato iniziale
        this.expandable.push( new State( this.initalX, this.initialY,0, this.heuristic(this.initalX, this.initialY), null ));
        do {

            let posMinF = this.getPosLowestF();

            // Se h == 0 → goal raggiunto
            if (this.expandable[posMinF].h == 0) {

                let path = [];
                let state = this.expandable[posMinF];

                // Ricostruzione percorso
                while (state.previous != null) {
                    path.push(state);
                    state = state.previous;
                }

                return path.reverse();
            }

            // Espansione nodo
            let successors = this.getSuccessors(this.expandable[posMinF]);
            this.expanded.push(this.expandable[posMinF]);
            this.expandable.splice(posMinF, 1);
            this.expandable = this.expandable.concat(successors);

        } while (this.expandable.length > 0);

        return []; // nessun percorso trovato
    }
}
