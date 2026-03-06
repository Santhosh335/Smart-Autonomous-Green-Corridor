var map = L.map('map').setView([8.5241,76.9366],13)

L.tileLayer(
'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
{maxZoom:19}
).addTo(map)

var route=[
[8.5241,76.9366],
[8.5255,76.9384],
[8.5268,76.9401],
[8.5284,76.9422],
[8.5299,76.9440],
[8.5315,76.9462]
]

var routeLine=L.polyline(route,{
color:"#00ff88",
weight:6
}).addTo(map)

var ambulanceIcon=L.icon({
iconUrl:"https://cdn-icons-png.flaticon.com/512/2966/2966485.png",
iconSize:[45,45]
})

var hospitalIcon=L.icon({
iconUrl:"https://cdn-icons-png.flaticon.com/512/3448/3448339.png",
iconSize:[45,45]
})

var ambulance=L.marker(route[0],{icon:ambulanceIcon}).addTo(map)

var hospital=L.marker(route[route.length-1],{icon:hospitalIcon}).addTo(map)

hospital.bindPopup("Hospital Destination")

var signals=[
L.circleMarker(route[2],{radius:10,color:"red"}).addTo(map),
L.circleMarker(route[3],{radius:10,color:"red"}).addTo(map),
L.circleMarker(route[4],{radius:10,color:"red"}).addTo(map)
]

var index=0
var cleared=0
var interval

function startEmergency(){

document.getElementById("status").innerText="Emergency Active"

interval=setInterval(function(){

if(index>=route.length){

clearInterval(interval)

document.getElementById("status").innerText="Patient Reached Hospital"
document.getElementById("eta").innerText="Arrived"
document.getElementById("distance").innerText="0 km"

return
}

ambulance.setLatLng(route[index])

updateSignals(index)

updateMetrics(index)

index++

},1500)

}

function updateSignals(i){

if(i>=2 && i<=4){

signals[i-2].setStyle({color:"green"})

cleared++

document.getElementById("signals").innerText=cleared

}

}

function updateMetrics(i){

var remaining=(route.length-i)*0.8

document.getElementById("eta").innerText=(route.length-i)+" min"

document.getElementById("distance").innerText=remaining.toFixed(1)+" km"

}

function resetSystem(){
location.reload()
}