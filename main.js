//https://api.weatherapi.com/v1/current.json?key=43fe100198f24888b08194206253007&q=Indore&aqi=yes

let form= document.querySelector("form")
let card=document.querySelector(".card")
let h1=document.querySelector("h1")
let h3=document.querySelector("h3")
let p=document.querySelector("p")
let img=document.querySelector("img")
let input=document.querySelector("input")
let h6=document.querySelector("h6")

const weatherapi= async(e)=>{
   e.preventDefault()
   try {
        let respone= await fetch(`https://api.weatherapi.com/v1/current.json?key=43fe100198f24888b08194206253007&q=${input.value}&aqi=yes`)
        let data = await respone.json()
        card.className="card p-2 border border-primary mt-5"
        h1.innerText=data.current.temp_c+"°C"
        p.innerText=data.location.name
        img.setAttribute("src", data.current.condition.icon)
        h3.innerText=data.current.condition.text
        h6.innerText=data.location.localtime
           console.log(data)
        form.reset()
   } catch (e) {
     alert("Enter valid City Name")
   }

}

form.addEventListener("submit",weatherapi)

