const prix_de_vente =4000;
const prix_de_achat =3500;
let benefice =prix_de_vente-prix_de_achat;
console.log(benefice);

if(benefice>0){
    console.log("gain");
}else{
    console.log("perte");
}