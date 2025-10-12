export async function getProducts(){
    try{
        const response = await fetch("https://fakestoreapi.com/products",{
            method: "GET"
        })

        const data = await response.json();
        console.log("FakeStore products are: ")
        data.map((product) => {
            console.log(product);
        })

    }catch(error){
        console.log(error);
    }
}

export async function getProduct(id){
    try{
        const response = await fetch(`https://fakestoreapi.com/${id}`,{
            method: "GET"
        })

        const data = await response.json();
        console.log(`This is the data for product ${id}: `, data);


    }catch(error){
        console.log(error);
    }
}

export async function addProduct(product){
    try {
        const response = await fetch ("https://fakestoreapi.com/products", {
            method: "POST",
            headers: {
                "Content-Type" : "applicatiion/json"
            },
            body: JSON.stringify(product),
        })
        const data = await response.json();
        console.log("Product added successfully. ", data);
    }catch(error){
        console.log(error);
    }
}

export async function deleteProduct(id){
    try{
        const response = await fetch(`https://fakestoreapi.com/${id}`,{
            method: "DELETE"
        })
        const data = await response.json()
        console.log("Product successfully removed", data)
    }catch(error){
        console.log(error)
    }
}


