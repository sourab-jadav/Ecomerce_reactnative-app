export interface Product{
    id:number,
    name:string,
    price:number,
    oprice:number,
    rating:number,
    instock:boolean,
    category:string,
    imageurl:string,
    qnt:number
}
// export let sectionproducts=[
//     {
//         category:"Headphones",
//         data:[
//             {
//                 id:1,
//                 name:"jackAndJones",
//                 price:3000 ,
//                 rating:3,
//                 instock:true,
//                 category:"Headphones"
//             },
//             {
//                 id:2,
//                 name:"headphone2",
//                 price:2000,
//                 rating:4,
//                 instock:false,
//                 category:"Headphones"
//             },
//             {
//                 id: 3,
//                 name: "headphone3",
//                 price: 7000,
//                 rating: 5,
//                 instock: true,
//                 category: "Headphones"
//             }
//         ]
//     },
//     {
//         category: "Furniture",
//         data: [
//             {
//                 id: 1,
//                 name: "table",
//                 price: 2000,
//                 rating: 3,
//                 instock: true,
//                 category: "Furniture"
//             },
//             {
//                 id: 2,
//                 name: "chair",
//                 price: 700,
//                 rating: 3,
//                 instock: false,
//                 category: "Furniture"
//             },
//             {
//                 id: 3,
//                 name: "Stool",
//                 price: 2000,
//                 rating: 5,
//                 instock: true,
//                 category: "Furniture"
//             },
//             {
//                 id: 4,
//                 name: "Dyning_table",
//                 price: 10000,
//                 rating: 4,
//                 instock: true,
//                 category: "Furniture"
//             }
//         ]
//     },
//     {
//         category: "Books",
//         data: [
//             {
//                 id: 1,
//                 name: "Book1",
//                 price: 300,
//                 rating: 3,
//                 instock: true,
//                 category: "Books"
//             },
//             {
//                 id: 2,
//                 name: "Book2",
//                 price: 70,
//                 rating: 3,
//                 instock: false,
//                 category: "Books"
//             },
//             {
//                 id: 3,
//                 name: "Book3",
//                 price: 200,
//                 rating: 5,
//                 instock: true,
//                 category: "Books"
//             },
//             {
//                 id: 4,
//                 name: "Book4",
//                 price: 400,
//                 rating: 4,
//                 instock: false,
//                 category: "Books"
//             }
//         ]
//     }
// ]

/**
 * here {[key:string]:Product[]} 
 * means sectionproducts can have any number of keys ( like headphoens) where eah key maps to an array of products 
 * objects
 */
export let sectionproducts:{[key:string]:Product[]}={ //means 
            headphones:[
                {
                id:1,
                name:"jackAndJones",
                price:3000 ,
                oprice:3000 ,
                rating:3,
                instock:true,
                category:"Headphones",
                qnt:1,
                imageurl: require("../assets/headphones/headphone1.png")
            },
            {
                id:2,
                name:"headphone2",
                price:2000,
                oprice:2000,
                rating:4,
                instock:false,
                category:"Headphones",
                qnt:1,
                imageurl: require("../assets/headphones/headphone2.png")
            },
            {
                id: 3,
                name: "headphone3",
                price: 7000,
                oprice: 7000,
                rating: 5,
                instock: true,
                category: "Headphones",
                qnt:1,
                imageurl: require("../assets/headphones/headphone3.png")
            },

        ],
            furniture:[{
                id: 4,
                name: "table chair",
                price: 2000,
                oprice: 2000,
                rating: 3,
                instock: true,
                category: "Furniture",
                qnt:1,
                imageurl: require("../assets/furniture/tablechair.png")
            },
            {
                id: 5,
                name: "chair",
                price: 700,
                oprice: 700,
                rating: 3,
                instock: false,
                category: "Furniture",
                qnt:1,
                imageurl: require("../assets/furniture/chair.png")
            },
            {
                id: 6,
                name: "sofa",
                price: 2000,
                oprice: 2000,
                rating: 5,
                instock: true,
                category: "Furniture",
                qnt:1,
                imageurl: require("../assets/furniture/sofa.png")
            },
            {
                id: 7,
                name: "bench",
                price: 10000,
                oprice: 10000,
                rating: 4,
                instock: true,
                category: "Furniture",
                qnt:1,
                imageurl: require("../assets/furniture/bench.png")
            }
        ],
    books:[
            {
                id: 8,
                name: "Half GirlFriend.png",
                price: 300,
                oprice: 300,
                rating: 3,
                instock: true,
                category: "Books",
                qnt:1,
                imageurl:require("../assets/images/items/Books/HalfGirlFriend.png")
            },
            {
                id: 9,
                name: "ikigai",
                price: 70,
                oprice: 70,
                rating: 3,
                instock: false,
                category: "Books",
                qnt:1,
                imageurl:require("../assets/images/items/Books/ikigai.png")
            },
            {
                id: 10,
                name: "Book3",
                price: 200,
                oprice: 200,
                rating: 5,
                instock: true,
                category: "Books",
                qnt:1,
                imageurl:require("../assets/images/items/Books/iwteyp.jpg")
            },
        ]
    }

export let cartlist:Product[]=[ ]