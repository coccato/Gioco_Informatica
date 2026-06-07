class Component{

  constructor(width, height, speedX, speedY, x, y, color, ctx, path, target, env) {
        this.width = width;
        this.height = height;
        this.speedX = speedX;
        this.speedY = speedY;
        this.x = x;
        this.y = y;
        this.color = color;
        this.ctx = ctx;
        this.path = path;
        this.i = 0;
        this.target = target;      
        this.env = env;            
        this.gridX = Math.floor(x / this.width);
        this.gridY = Math.floor(y / this.height);
        this.lastTargetGridX = -1;
        this.lastTargetGridY = -1;
    }

    // Aggiorna il componente sul canvas
    update() {
        this.ctx.fillStyle = this.color;                     // imposta colore
        this.ctx.fillRect(this.x, this.y, this.width, this.height); // disegna rettangolo
        this.newPos();                                       // aggiorna la posizione seguendo il path
    }

    newPos() {

    //  Ricalcolo path
    if (this.target != null && this.env != null) {
        let targetGridX = Math.floor(this.target.x / this.width);
        let targetGridY = Math.floor(this.target.y / this.height);

        if (targetGridX !== this.lastTargetGridX || targetGridY !== this.lastTargetGridY) {
            this.lastTargetGridX = targetGridX;
            this.lastTargetGridY = targetGridY;

            let automaton = new Automaton(this.gridX, this.gridY, this.env, targetGridX, targetGridY);
            this.path = automaton.aStar();
            this.i = 0;
        }
    }
    if (this.path != null && this.i < this.path.length) {
        let targetCell = this.path[this.i];
        //trovi i pixel
        let targetX = targetCell.x * this.width;
        let targetY = targetCell.y * this.height;
        //la direzione
        let dx = targetX - this.x;
        let dy = targetY - this.y;

        let dist = Math.sqrt(dx * dx + dy * dy);//fluidità

        if (dist < 1) {
            this.gridX = targetCell.x;
            this.gridY = targetCell.y;
          this.i++;
        } else {
          
            this.x += (dx / dist) * this.speedX;
            this.y += (dy / dist) * this.speedY;
        }
    }
}

}