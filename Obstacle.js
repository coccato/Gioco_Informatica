class Obstacle{

    // Costruttore: definisce un rettangolo tramite:
    // (x,y) = angolo in alto a sinistra
    // width = larghezza
    // height = altezza
    constructor(x, y, width, height){
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
    }

    // Verifica se una cella (xState, yState) è interna al rettangolo
    isUnder(xState, yState){
        return (xState >= this.x && xState < this.x + this.width) &&  
               (yState >= this.y && yState < this.y + this.height); 
    }
}