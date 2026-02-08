
//                   optional 
// function funcName(parameters){
    // stored code
// }

function show(user){
    alert("Welcome "+ user +" to My Function")
}


function total(num1 , num2){  
    let sum = num1+num2 
    alert(sum)
}

// total(8,4)       //total(arguments)
// total(55,34)

function showTotal( n1 , n2){
    let sumNum = n1+n2 
    return sumNum
}

// let ss = showTotal(100 , 200 )
// alert(ss)

// Anonymous function   دالة بدون اسم 

let x = function( username ){
    alert("Welcome "+ username +" Anonymous Function")
}

// x("ahmed")


// Arrow Function   
let y = (user)=>{
    alert("Welcome "+ user +" To Arrow Function")
}
// y("mohamed")





//  DOM  ( Document Object Model )

// let itm = document.getElementById("username")
// let itm = document.getElementsByClassName("user")[1]
// let itm = document.getElementsByTagName("input")[0]

// let itm = document.querySelector("#username")   id باستخدام ال  
// let itm = document.querySelector(".user")   classname  باستحدام ال 
// let itm = document.querySelector("input")   tagname    باستخدام اسم

// let itm = document.querySelectorAll(".user")[1]
// let itm = document.querySelectorAll("input")[3]
// let itm = document.querySelectorAll("#username")[1]

let itm = document.getElementById("username").value
console.log(itm)

// let itm2 = document.getElementsByTagName("p")[0].innerText
let itm2 = document.getElementsByTagName("p")[0].textContent
// let itm2 = document.getElementsByTagName("p")[0].innerHTML
console.log(itm2)


function msg(){
    let user = document.getElementById("username").value
    alert(user)
}



function showResult(){
    let deg = document.getElementById('degree').value 
    if(deg>=50){
        // alert("ناجح")
        document.getElementById('res').textContent = "ناجح"

        document.getElementById('res1').innerHTML = '<h2> success </h2>'
        document.getElementById('res2').value = "ناجح"
    }
    else{
        // alert('راسب')
        document.getElementById('res').textContent = "راسب"
    }
}

function login(){
    let user = document.getElementById('username').value 
    let pass = document.getElementById('password').value 

    if(user=='ahmed' && pass=='ahmed123' ){
        window.location.href = 'index.html'
    }
    else{
        document.getElementById('errMsg').textContent = "invalid username or password"
    }
}

// document.body

function chng(){
    document.images[1].title = "ahmed samy"
    document.images[1].alt = "reload image"
    document.images[1].src = "images/background.gif" 
}

function back(){
    document.body.style.backgroundColor = "green"
    document.getElementsByTagName('input')[0].style.backgroundColor='gray'
    document.body.style.color='blue'
    document.images[2].style.width = '100px'
}

function theme( backcol , txtcol ){
    document.body.style.color = txtcol
    document.body.style.backgroundColor = backcol
}

function chngStyle(){
    let itm = document.getElementById('par1')
    // itm.style.color='red'
    // itm.style.backgroundColor='black'
    // itm.style.fontSize='30px'
    // itm.style.padding = '20px'
    // itm.style.textAlign = 'justify'
    // itm.style.cssText = 'color:red; background-color:black;font-size:30px; padding :20px ;text-align:center  '

    itm.className='main'

    // document.getElementById('par2').className = 'child'
    // document.getElementById('par2').setAttribute('class' , 'child')

    document.getElementById('par2').classList.add('child')
}
function chngStyle1(){
    document.getElementById('par2').classList.remove('user')
    document.getElementById('par1').classList.toggle('main')
    document.body.classList.toggle('mmm')
    document.getElementById('par1').setAttribute('title' , 'default Paragraph')
    document.getElementById('par1').setAttribute('vvvv' , 'dddddddd')
}
function addItm(){
    let newname = document.getElementById('newname').value 
    let newItm = document.createElement('h2')
    newItm.textContent = newname
    newItm.setAttribute('id' , 'newch')
    newItm.classList.add('part1')
    document.getElementById('container').prepend(newItm)
    document.getElementById('container').append(newItm)
}



// --------------------- الثلاثاء 6/1--------------------------


var employees = [
        ['ahmed' , 30 , 'mansoura'] ,
        ['mohamed' , 25 , 'cairo'] , 
        ['ibrahem' , 29 , 'tanta'] ,
        ['omar' , 40 , 'alex']
    ]

function showEmployees(){
    
    for(i=0 ; i<employees.length ; i++ ){
        document.getElementById('empData').innerHTML += 
        `
            <tr>
                <td> ${employees[i][0]} </td>
                <td> ${employees[i][1]} </td>
                <td> ${employees[i][2]} </td>
                <td> <button onclick='deleteEmp(this)'> Delete </button> </td>
            </tr>
        `
    }
}

showEmployees()


document.getElementById('btnAdd').onclick = function(){

    var empName = document.getElementById('empName').value
    var empAge = document.getElementById('empAge').value
    var empAddress = document.getElementById('empAddress').value
    
    if(empName=='' || empAge=='' || empAddress==''){
        alert("ادخل جميع البيانات المطلوبة")
    }
    else{
        document.getElementById('empData').innerHTML ="" // بيفضى بيانات الجدول
        var newEmp = [empName , empAge , empAddress ]  // بينشئ مصفوفة بالبيانات
        employees.push(newEmp)      // اضافة المصفوفة الجديد للمصفوفة الرئيسية

        showEmployees()         // بيشغل الفانكشن لعرض البيانات بعد الاضافة

        // document.getElementById('empName').value = ''  // بيمسج محتوى المربع بعد ادخال البيانات
        // document.getElementById('empAge').value =''
        // document.getElementById('empAddress').value =''
    }
}

function deleteEmp(btn){
    btn.parentElement.parentElement.remove()
}


function msg(){
    alert("Welcome")
}

function txtfocus(){
    document.getElementById('empName').style.backgroundColor = 'gray'
}

function txtblur(){
    document.getElementById('empName').style.backgroundColor = 'transparent'
}




function chngTxt(e){
    let x=  document.getElementById('empName').value

    // if(e.key=='s' || e.key=='S'){
    //     e.preventDefault()
    //     alert( e.key + " Not Allowed")
    // }

    if(x.length < 8 ){
        document.getElementById('txth1').innerText = "Weak Password"
    }
    else{
        document.getElementById('txth1').innerText = "Strong Password"
    }


    // document.getElementById('txth1').innerText = x 
}


window.onscroll = function(){
    if(this.document.documentElement.scrollTop > 100 ){
        this.document.getElementById('up').style.display = 'block'
    }
    else{
        this.document.getElementById('up').style.display = 'none'
    }
}


document.getElementById('up').addEventListener('click' , function(){
    alert("Welcome")
})


// setInterval   ,   setTimeout   


// var s = 0
// var p = setInterval( rr, 1000) 
//     function rr(){
//     document.getElementById('sec').textContent = s++
// }

// function stop(){
//     clearInterval('p')
// }




setInterval( function(){
    let d = new Date()
    let hours = d.getHours()
    let min = d.getMinutes()
    let sec = d.getSeconds()

    document.getElementById('currtime').textContent = hours +":" + min + ":" + sec
} , 1000 )

setTimeout( ()=>{
    alert("Welcome TimeOut")
} , 5000 )



