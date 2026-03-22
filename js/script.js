var products = document.querySelectorAll(".front");

var buttons = document.querySelectorAll(".button-list");
  
var content = document.querySelector("#content")

var total = document.querySelector("#totalprice")

var btnshow = document.querySelector("#show")


var totalprice = 0


//........................................................................


buttons.forEach(function(add,index) {
    add.onclick = function() {
        var product = products[index];
        content.innerHTML += product.querySelector("h4").textContent + " , "
      
        // totalprice += +(document.querySelector(".front").getAttribute("price"))  
        //    let price = parseFloat(product.getAttribute("price"));

       var price = +(product.getAttribute("price"));   
       totalprice += price;

        if (content.innerHTML != "") {
            btnshow.style.display = "block"
        }
    }
  
})


 btnshow.onclick = function() {
         total.style.display = "block"
         total.innerHTML =  "Total: $" + totalprice 
   }
   