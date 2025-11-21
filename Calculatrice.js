const prompt= require("prompt-sync")();


// let nbr1=Number(prompt("entrer le premiére nombre : "));
// let nbr2=Number(prompt("entrer le deuxiéme  nombre : "));

const table_RSLT=[]


function Addition(){
    
let nbr1=Number(prompt("entrer le premiére nombre : "));
let nbr2=Number(prompt("entrer le deuxiéme  nombre : "));
    let somme=parseFloat(nbr1)+parseFloat(nbr2);
    table_RSLT.push(`${nbr1} + ${nbr2} = ${somme}`)
    console.log(`${nbr1} + ${nbr2} = ${somme}`)

};
function Soustraction(){
    
let nbr1=Number(prompt("entrer le premiére nombre : "));
let nbr2=Number(prompt("entrer le deuxiéme  nombre : "));
      let sous=parseFloat(nbr1)-parseFloat(nbr2);
    table_RSLT.push(`${nbr1} - ${nbr2} =${sous}`)
    console.log(`${nbr1} - ${nbr2} =${sous}`)
};
function Multiplication(){
    
let nbr1=Number(prompt("entrer le premiére nombre : "));
let nbr2=Number(prompt("entrer le deuxiéme  nombre : "));
    let ml=parseFloat(nbr1)* parseFloat(nbr2);
    table_RSLT.push(`${nbr1} x ${nbr2} =${ml}`)
    console.log(`${nbr1} x ${nbr2} =${ml}`)

};
function Division(){
    
let nbr1=Number(prompt("entrer le premiére nombre : "));
let nbr2=Number(prompt("entrer le deuxiéme  nombre : "));
  
   if(nbr2 ===0){
    console.log(" entrer un nombre !=0")
   }
else{

    let dv=parseFloat(nbr1)/  parseFloat(nbr2);
     table_RSLT.push(`${nbr1} / ${nbr2} = ${dv}`)
    console.log(`${nbr1} / ${nbr2} = ${dv}`)
}


};
function Puissance(){
    
let nbr1=Number(prompt("entrer le premiére nombre : "));
let nbr2=Number(prompt("entrer le deuxiéme  nombre : "));
    let ps=parseFloat(nbr1)** parseFloat(nbr2);
    table_RSLT.push(`${nbr1} x ${nbr2} =${ps}`)
    console.log(`${nbr1} x ${nbr2} =${ps}`)

};
function Racine_carre(){
    
let nbr1=Number(prompt("entrer le premiére nombre : "));
// let nbr2=Number(prompt("entrer le deuxiéme  nombre : "));
   
    let a = Math.sqrt(nbr1);
    // let b = Math.sqrt(nbr2);
    table_RSLT.push(`le racine carre de nombre ${nbr1} = ${a}`)

    console.log(`le racine carre de nombre ${nbr1} = ${a}`)
    // console.log(`le racine carre de nombre ${nbr2} = ${b}`)



};
function Factorielle(){
    let fctTab=[]
   
let nbr1=Number(prompt("entrer le premiére nombre : "));
// let nbr2=Number(prompt("entrer le deuxiéme  nombre : "));
    let rslt = 1;

    for (let i = 1; i <= nbr1; i++) {
        rslt = rslt * i;
        fctTab.push(rslt)
    }

    console.log(fctTab)
    table_RSLT.push(` Factorielle de nombre ${nbr1} est : ${rslt}`)
    // return fctTab;



};


function historiq(){
    if(table_RSLT.length===0){
        console.log(" aucun des resulta trouvée")
    }
    else{
        table_RSLT.map((ele)=>
            console.log(ele))
    }
}


const plan=`
                 Calculatrice
********   Les opération disponible  ********
+ : Addition (+)
- : Soustraction (-)
x : Multiplication (*)
/ : Division (/)
% : Puissance
^ : Racine carrée
*  : Factorielle
show :consulter l’historique des calculs
0 : exist 

`;
console.log(plan);

 for(;;){
  const op = prompt("entrer opération  : ");
//   op=op.toLowerCase()
  if (op === "0") {
    console.log("merçi ");
    break;
  }

  switch (op) {
    case "+":
      Addition();
      break;
    case "-":
      Soustraction();
      break;
    case "x":
      Multiplication();
      break;
    case "/":
      Division();
      break;
    case "%":
      Puissance();
      break;
    case "^":
      Racine_carre();
      break;
    case "*":
        Factorielle()
    //   console.log(Factorielle());
      break;
    case "show":
      historiq();
      break;
    case "0":
      break;

    default:
      console.log(plan);

      break;
  }
}

