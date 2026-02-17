const poto = document.querySelector("img");
const bt = document.querySelector("button");
bt.addEventListener("click", taghir )

//poto.setAttribute("src", potoList[0])
const potoList = [
    "https://plus.unsplash.com/premium_photo-1770738990289-d8f74d952247?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxMXx8fGVufDB8fHx8fA%3D%3D",
    "https://media.istockphoto.com/id/2237153400/photo/drone-view-of-sentosa-beach-with-ocean-waves-sunbathers-and-vibrant-beachfront-atmosphere.webp?a=1&b=1&s=612x612&w=0&k=20&c=Q-RxnLorCte290hhBavzK9Z1SoB8lkdB7qkM43Q7zeI=",
    "https://media.istockphoto.com/id/2224548292/photo/cityscape-of-putrajaya.webp?a=1&b=1&s=612x612&w=0&k=20&c=EzJKvpC7un0wEoxLLEtZ2b2YC-1XeaTOaKftDQ5I0xo=",
    "https://media.istockphoto.com/id/2177423396/photo/tourists-enjoying-the-evening-lights-of-times-square-in-new-york-city.webp?a=1&b=1&s=612x612&w=0&k=20&c=QXnrbV0ShW_WfuWKdRY221eBhzQlxipBfnw0xisdVmY=",
    "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2l0eXxlbnwwfHwwfHx8MA%3D%3D",
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bGFuZHNjYXBlfGVufDB8fDB8fHww",
    "https://images.unsplash.com/photo-1511884642898-4c92249e20b6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bGFuZHNjYXBlfGVufDB8fDB8fHww",
    "https://plus.unsplash.com/premium_photo-1666863909125-3a01f038e71f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bGFuZHNjYXBlfGVufDB8fDB8fHww"
]
poto.setAttribute("src", potoList[0]);
let hesab = 0;
function taghir(){
    if(hesab< potoList.length-1){
   hesab++;
    }
    else{
        hesab = 0;
    }
   poto.setAttribute("src",potoList[hesab])
}