let total=0;

function agregar(n,p){
let lista=document.getElementById("lista");
let item=document.createElement("div");
item.className="cart-item";
let removeBtn=document.createElement("button");
removeBtn.textContent="Quitar";
removeBtn.onclick=function(){quitar(item,p);};
let text=document.createElement("span");
text.textContent=n+" RD$"+p;
item.appendChild(removeBtn);
item.appendChild(text);
lista.appendChild(item);
total+=p;
document.getElementById("total").textContent=total;
}

function quitar(item,p){
item.remove();
total-=p;
document.getElementById("total").textContent=total;
}

let i=0;
setInterval(()=>{
  let carrusel=document.getElementById("carrusel");
  i=(i+1)%5;
  carrusel.style.transform=`translateX(-${i*100}%)`;
},7000); 

function abrirCarrito(){document.getElementById("carrito").style.display="block";}
function cerrarCarrito(){document.getElementById("carrito").style.display="none";}

function comprarWhatsApp(){
let mensaje="Hola quiero comprar";
window.open(`https://wa.me/18493607908?text=${mensaje}`);
}


setInterval(()=>{
let carrusel=document.getElementById("carrusel");
i=(i+1)%5;
carrusel.style.transform=`translateX(-${i*100}%)`;
},6000);