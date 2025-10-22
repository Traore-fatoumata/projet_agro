import { useState } from "react"

function Compteur({titre, prix , image}){
    const [Valeur , setValeur]=useState(0)

    const fruits=["ananas","banane","mange"]
    const nombre=[10,19,28,33]
   console.log( fruits.length);
   console.log(fruits[2])
   for (let i=0 ; i< fruits.length; i++){
    console.log(fruits[i]) 

   }
    

   //parcours d'une liste
   fruits.map((fruit)=>{
    console.log(fruit)
   } 
   
)
nombre.map((n)=>{
    console.log(n*2)
   })


    return(
        <div className="bg-blue-600 flex gap-3 flex-col">
            <h1 className="text-3xl" >valeur du compteur:{Valeur} </h1>
           <div className="flex gap-6 justify-center">
             <button onClick={()=> setValeur(Valeur+1)}  className=" w-5 bg-blue-500 text-white rounded">+</button>
            <button onClick={()=> setValeur(Valeur-1)}  className=" w-5 bg-blue-500 text-white rounded">-</button>
            <button onClick={()=> setValeur(0)}  className=" w-10 bg-red-600 text-white rounded">reset</button>
        
           </div>
         </div>
    )
}


export default Compteur