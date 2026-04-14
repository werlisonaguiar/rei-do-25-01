// FILTRO DE CATEGORIA
function filterCategory(category){
  let products = document.querySelectorAll(".card");

  products.forEach(card=>{
    let cat = card.getAttribute("data-category");

    if(category === "todos" || cat === category){
      card.style.display = "";
    } else {
      card.style.display = "none";
    }
  });
}


// BUSCA DE PRODUTOS (VERSÃO SEGURA)
function searchProducts(){
  let input = document.getElementById("search").value.toLowerCase();
  let products = document.querySelectorAll(".card");

  products.forEach(card=>{
    let title = card.querySelector("h3");

    if(title){
      let name = title.textContent.toLowerCase();

      if(name.includes(input)){
        card.style.display = "";
      } else {
        card.style.display = "none";
      }
    }
  });
}


// ENTER PARA PESQUISAR
document.addEventListener("DOMContentLoaded", function(){
  let searchInput = document.getElementById("search");

  if(searchInput){
    searchInput.addEventListener("keypress", function(e){
      if(e.key === "Enter"){
        searchProducts();
      }
    });
  }
});
