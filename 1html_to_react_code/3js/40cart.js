export default class Cart{
     cart=[]
    constructor() {
     }
     add(elem){
        this.cart.push(elem);
     }
     remove(elem){
        let index=this.cart.indexOf(elem)
        if(index>-1){
            this.cart.splice(index,1)
        }
     }
     display(){
        console.log(this.cart);
     }
}
