async function fetchData(){
    let res= await fetch("https://fakestoreapi.com/products");

    let products=await res.json()
    localStorage.setItem("products",JSON.stringify(products))
    displayData(products)
}

function filterCategory(){
    let products=JSON.parse(localStorage.getItem("products"))
    let data=products.map(product=>product.category)
    let set =new Set(data)
    let newArr=Array.from(set)


    let container2=document.getElementById("btn_container")

     let homeBtn = document.createElement("button");
     homeBtn.textContent = "Home";
     homeBtn.onclick = () => {
    displayData(products); // show all
  };
  container2.appendChild(homeBtn);

    newArr.forEach(category => {
        let btn=document.createElement("button")
        btn.textContent=category
        btn.onclick=()=>{
            filterData(category);
        }
        container2.appendChild(btn)
    });
}

function filterData(cat){
//    let cat= window.prompt("Enter Category")
    let products=JSON.parse(localStorage.getItem("products"))||[]
    // console.log(product.category);/
    
    let data=products.filter(product=>product.category==cat)
    displayData(data)
}

function displayData(products){
    // let products=JSON.parse(localStorage.getItem("products"))
let container =document.getElementById("container")
    container.innerHTML="";

    if(products.length==0){
        conatainer.innerHTML="Data Not Found"
    }
    else{
    products.forEach((product,index) => {
        let item=document.createElement("div")
            item.innerHTML=`
            <img src='${product.image}'>
            <h3>Id:${product.id}</h3>
            <p><b>Title:</b>${product.title}</p>
            <p><b>Price:</b>${product.price}</p>
            <p><b>Rating:</b>${product.rating.rate}</p>
            <p><b>Category:</b>${product.category}</p>
            <button onclick=deletedata(${index})>Delete</button>
            `

        container.appendChild(item)
    });
    }
    
   
}
function deletedata(index){
    // console.log(index);
    let products=JSON.parse(localStorage.getItem("products"))
    products.splice(index,1)
    localStorage.setItem("products",JSON.stringify(products))
    displayData(products)
    
}



window.onload=()=>{
    let products=JSON.parse(localStorage.getItem("products"))||[]
    if(products.length==0){
        fetchData()
    }
    else{
        displayData(products)
        filterCategory()
    }
}