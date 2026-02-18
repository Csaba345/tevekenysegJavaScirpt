let pElme =document.getElementById("szoveg")
let inputElem=document.getElementById("tevekenyseg")
let gombElem=document.getElementById("gomb")

let tevLista=[]
pElme.innerHTML="valami"
inputElem.value="másik valmai"
gombElem.innerHTML="kanttints"
gombElem.addEventListener("click", fugvenyem)

function fugvenyem(){
    console.log("jó, hogy kantintás")
    let adat=inputElem.value
    tevLista.push(adat)
    console.log(tevLista)
    kiiras()
}

function kiiras(){
    let szoveg="<ol>"
    for(let index = 0; index < tevLista.length; index++){
        szoveg+='<li>${tevLista[index]}+</li>'
    }
     szoveg="</ol>"
    console.log(szoveg)
    pElme.innerHTML=szoveg
}

let tevObj1={
    nev:"Házi feladat elkészítése",
    allapot: "várat magára",
    fontossag:true,
}
let tevObj2={
    nev:"vacsora",
    allapot: "folyamatban",
    fontossag:false,
}

console.log(tevObj1.nev)
//tevObj1.fontossag=true
//console.log(tevObj1)
//delete tevObj1.allapot
//console.log(tevObj1)

function kiiras2(){
let szoveg="<ol>"
    for(let index = 0; index < tevLista.length; index++){
        szoveg+=
        <li>
            <span>tevLista2[index].nev</span>
            <span><b>állapot:</b>${tevLista2[index].allapot}</span>
            <span><b>fontosság:</b>true</span>
        </li>
        
    }
     szoveg="</ol>"
    console.log(szoveg)
    pElme.innerHTML=szoveg
}