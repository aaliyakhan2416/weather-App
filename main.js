let form=document.querySelector("form")
let p=document.querySelector("p")
let h2=document.querySelector("h2")
let h3=document.querySelector("h3")
let button=document.querySelector("button")
let city=document.querySelector("#city")
let temp=document.querySelector("#temp")
let img=document.querySelector("img")
let card=document.querySelector("#card")
let input=document.querySelector("input")

const getWeather=async(e)=>{
e.preventDefault()

 try{   const response= await fetch(`
https://api.weatherapi.com/v1/current.json?key=059ff48fa9a346329d0163409250512&q=${input.value}&aqi=yes`)
const data=await response.json()
console.log(data)
card.className="m-0 p-1 sm:my-4 bg-white p-4 w-full rounded-md flex justify-between item-center text-center"
    temp.innerText=data.current.temp_c +"°C"
    h2.innerText=data.location.name
    img.setAttribute("src",data.current.condition.icon)
    p.innerText=data.current.condition.text
  h3.innerText="Humidity:"+data.current.humidity
  } 
    catch(error){
        card.className="hidden"
      window.alert("Please enter valid City")}
form.reset()
}




form.addEventListener("submit",getWeather)