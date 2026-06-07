class GameArea{
    constructor(width, height, pixelsPerState){
        this.components = [];
        this.canvas = document.createElement("canvas");
        this.canvas.setAttribute("style", "border: 1px solid black");
        //this.canvas.setAttribute(class, "border: 1px solid black");
        this.pixelsPerState = pixelsPerState;
        this.canvas.width = width * pixelsPerState;
        this.canvas.height = height * pixelsPerState;
        this.start();
        this.gameOver = false;
    }

    start(){
        this.context = this.canvas.getContext("2d");
        document.body.insertBefore(this.canvas, document.body.childNodes[0]);
        //this.interval = setInterval(this.updateGameArea.bind(this), 20);
        //setInterval(function() {document.write("HELLO called!!");}, 1000);
    }

    clear(){
        this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }

    addPlayer(player){
        this.components.push(player);
    }

    addComponent(component){
        this.components.push(component);
    }
updateGameArea(){

    // schermata game over
    if(this.gameOver){

        this.clear();

        this.context.fillStyle = "red";
        this.context.font = "50px 'Press Start 2P'";
        this.context.fillText("GAME OVER", 100, 260);

        this.context.fillStyle = "yellow";
        this.context.font = "20px 'Press Start 2P'";
        this.context.fillText("SCORE: " + score, 230, 340);

        return;
    }

    this.clear();

    for (const component of this.components) {
        component.update();
    }

    // controllo collisioni col player
    for(let i = 1; i < this.components.length; i++){

        let enemy = this.components[i];

        if(this.overlap(this.components[0], enemy)){
            this.gameOver = true;
        }
    }
}
overlap(a, b){

    return (
        a.x < b.x + b.width &&
        a.x + a.width > b.x &&
        a.y < b.y + b.height &&
        a.y + a.height > b.y
    );
}
}