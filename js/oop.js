
// let count = 5

// let countTime = setInterval( function(){
//     document.getElementById('time').innerText = count
//     count--
//     if(count<0){
//         clearInterval(countTime)
//         document.getElementById('time').innerText = "End"
//         // window.location.href = "index.html"     بتنقل لصفحة تانية
//     }
// } , 1000  )



//  OOP  Object Oriented Programing

// OOP مبادئ ال  inheritance  -  abstraction  -  encapsulation   -  polymorphism  

// constructor function   / echma script  



// function students(stuName , StuAge , stuAddress){
//     this.stuName = stuName
//     this.StuAge = StuAge
//     this.stuAddress = stuAddress

//     this.show = function(){                         // method
//         console.log("Welcome " + this.stuName + " your Age: " + this.StuAge)
//     }

//     this.showAdd = function(){
//         console.log(this.stuName + " address is: " + this.stuAddress)
//     }
// }



class students{
    constructor(stuName , StuAge , stuAddress){
        this.stuName = stuName
        this.StuAge = StuAge
        this.stuAddress = stuAddress
    }

    show(){
        console.log("Welcome " + this.stuName + " your Age: " + this.StuAge)
    }

    showAdd(){
        console.log(this.stuName + " address is: " + this.stuAddress)
    }
}

let stud1 = new students('mohamed' , 15 , 'mansoura')    // object
stud1.show()
stud1.showAdd()
// alert(stud1.stuName)      // لطباعة الاسم فقط 

let stud2 = new students('amr' , 13 , 'cairo')    // object
stud2.show()
stud2.showAdd()




class employees{
    constructor( empName , nId , address ){
        this.empName = empName
        this.nId = nId
        this.address = address
    }

    view(){
        console.log("Welcome " + this.empName)
    }
}

class eng extends employees{
    constructor(empName , nId , address , proj){
        super(empName , nId , address)
        this.proj = proj
    }
    viewProj(){
        console.log(this.empName + " Project: " + this.proj)
    }
}

let emp1 = new employees('ali' , '5646489879' , 'cairo')
emp1.view()
// emp1.viewProj()    // error        viewProj  لان مفيش عندها دالة اسمها 

let eng1 = new eng("omar" , '516546446495', 'Mansoura' , 'New Mansoura')
eng1.viewProj()
eng1.view()    //  هتشتغل لانها بتورث كل حاجة من كلاس الموظفين