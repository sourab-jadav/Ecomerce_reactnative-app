
var headphones=[
                {
                id:1,
                name:"jackAndJones",
                price:3000 ,
                rating:3,
                instock:true,
                category:"Headphones"
            },
            {
                id:2,
                name:"headphone2",
                price:2000,
                rating:4,
                instock:false,
                category:"Headphones"
            },
            {
                id: 3,
                name: "headphone3",
                price: 7000,
                rating: 5,
                instock: true,
                category: "Headphones"
            }
        ]

var result=headphones.find((item,index)=>item.id===23)
console.log(result);

if (undefined) {
    console.log('undefined is a truthy value');
    
    
}

