class Environment{

    // Array che contiene tutti gli ostacoli presenti nell'ambiente
    obstacles = [];

    // Costruttore: definisce le dimensioni della griglia
    constructor(width, height){
        this.width = width;     // larghezza griglia (numero celle X)
        this.height = height;   // altezza griglia (numero celle Y)
    }

    // Aggiunge un ostacolo all'ambiente
    addObstacle(o){
        this.obstacles.push(o);
    }

    // Restituisce true se la cella (x,y) è coperta da un ostacolo
    underObstacle(x, y){
        for (let i = 0; i < this.obstacles.length; i++) {
            // Se almeno un ostacolo contiene la cella
            if(this.obstacles[i].isUnder(x, y)){
                return true;
            } 
        }
        return false; // Nessun ostacolo trovato
    }
}