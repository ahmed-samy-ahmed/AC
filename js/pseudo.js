
// alert("Welcome")            /* رسالة فى نافذة  */
// document.writeln('<h1>Welcome To <br> js Project</h1>')       /* رسالة مكتوبة داخل محتوى الصفحة */
// prompt("What is your name????")           /* رسالة فيها سؤال ومكان مخصص للاجابة */
// confirme("Are you sure to exit")      /* رسالة فيها سؤال اجابتة نعم او لا */
// console.log("Welcome ahmed ")       /* تظهر رسالة داخل الكونسول */



//  variables      المتغيرات      مخزن داخل الرام  
// variables متغير /   constants  ثابت
     //  const           var /  let


     var username ='mohamed'
     var username='amr'
     var username='ahmed'
     var username='ali'
     // alert(username)


     let age=20
     age=50
     // alert(age)

    let address='mansoura'
    console.log(address)

    const n_id = '5665449894'
    // n_id='bhjb jh bjh89798'      error 
//     alert(n_id)



    var radius = 20 
    const pi = 3.14
    // var area = pi*radius*radius 
    // alert(area)


    //    +  concatenation   ربط بين النصوص 
//     alert( "مساحة الدائرة " + pi*radius*radius )


//     Array   المصفوفة       مخزن بيحمل اكثر من قيمة 

     //    index    0  ,      1     ,       2       ,  3 ,     4
     var data = ['ahmed' , "mansoura" , '0100000000' , 20 , '258994984915']

     console.log(data)            // طباعة كل عناصر المصفوفة
     
     console.log("employee name: " + data[0] + " , Mobile: " + data[2] )  // استدعاء عنصر معين من المصفوفة

     console.log("Number of data: " + data.length)    // length   عدد عناصر المصفوفة 

     data.push('1/1/2000' , 'male')     //  push   اضافة عنصر او عناصر فى اخر المصفوفة 
     console.log(data)

     data.unshift('1/1/2000' , 'male')     //  unshift   اضافة عنصر او عناصر فى اول المصفوفة 
     console.log(data)


     data.pop()        //  pop   بتحذف اخر عنصر من المصفوفة 
     console.log(data)

     data.shift()        //  shift   بتحذف اول عنصر من المصفوفة 
     console.log(data)


     console.log(data.slice(1 , 3))       //  بتقص جزء من المصفوفة    copy 

     console.log(data.splice(1 , 2))     //  بحذف جزء من المصفوفة وبيأثر على المصفوفة الاساسية   cut  


     var students = ['mohamed' , 'amr'  , 'ibrahem' , 'nader' , 'karim' , 'sayed' , 'omar']
     var ages = [15 , 14 , 16 , 19 , 13 , 15 , 12]

     console.log(students)

     students.sort()          // ترتيب تصاعدى لعناصر المصفوفة 
     students.reverse()       // بتقلب عناصر المصفوفة بالعكس 
     console.log(students)



     console.log(ages.concat(students))


     // var employee = ['omar' , 40 , 'mansoura']

     // key array 
     var employee = { empage:40 , empname : 'omar' , address:'mansoura'}

     console.log(employee)

     console.log( "employee Name: " + employee.empname)

