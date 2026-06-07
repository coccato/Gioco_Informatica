class Player extends Component {
constructor( width, height, speedX, speedY, x, y, color, ctx, env) {
    super(width, height, speedX, speedY, x, y, color, ctx, env);
    this.env=env;
    this.keys = {};

    document.addEventListener("keydown", (e) => {
      this.keys[e.key.toLowerCase()] = true; 
    });

    document.addEventListener("keyup", (e) => {
      this.keys[e.key.toLowerCase()] = false;
    });
  }

  // OVERRIDE
 newPos() {

  let nextX = this.x;
  let nextY = this.y;

  if (this.keys["w"]) nextY -= this.speedY;
  if (this.keys["s"]) nextY += this.speedY;
  if (this.keys["a"]) nextX -= this.speedX;
  if (this.keys["d"]) nextX += this.speedX;

  if (this.canGo(nextX, nextY)) {
    this.x = nextX;
    this.y = nextY;
  }
}
     canGo(x,y){
    if(this.env!=null){
      let gridXin = Math.ceil(x / this.width);
      let gridYin = Math.ceil(y / this.height);
      let gridXfin = Math.floor(x / this.width);
      let gridYfin = Math.floor(y / this.height);
      return (gridXin  >= 0 && gridXfin < this.env.width  && gridYin >= 0 &&
         gridYfin < this.env.height && !this.env.underObstacle(gridXfin, gridYfin) && !this.env.underObstacle(gridXin, gridYin) &&
         !this.env.underObstacle(gridXfin, gridYin) && !this.env.underObstacle(gridXin, gridYfin));
  }


   }
}


   
