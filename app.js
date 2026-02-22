let student = [] 

function AddStudent(){
   let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;



   if (name == ""  || age == ""){
    alert("Please enter name and age first");
    return;
   }


 student.push("Name :" + name + "<br>" + "Age :" + age );



 document.getElementById("list").innerHTML = "";

 for (let s = 0; s < student.length; s++){
    document.getElementById("list").innerHTML += "<li>" + student[s] + "</li>";
 };

 document.getElementById("name").value = "";
 document.getElementById("age").value = "";  
};









