const fruits = [
    {id:1, nome:"morango", cor:"vermelha", preco:"10", }
    {id:2, nome:"banana", cor: "amarela", preco:"6",}
]
export class FruitService {


   getAll(){
       return fruits
   }

}

export class FruitService = new FruitService{}