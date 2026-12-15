/*
//alert("Javascipt connected successful");
password =document.getElementById("Text").value;
if (password!=="Alvan@999"){
   alert("Passwords did not match");
   alert("Your correct password is Alvan@999");
}else{
  alert("Password confirmed successfully✅");
}
*/
document.title = "My html stucture";
document.body.style.backgroundColor = "#e8ebf0";
//getElementById()
let heading = document.getElementById("heading");
alert("heading")
console.log(heading);
let massege = document.getElementById("para");
console.log(massege);
document.getElementById("heading").style.color = "#fff"
document.getElementById("para").style.color = "#fff"
document.getElementById("btn").style.color = "#5107fd"
document.getElementById("btn").style.backgroundColor = "yellow"
document.getElementById("btn").style.width = "200px"
document.getElementById("btn").style.height = "70px"
document.getElementById("btn").style.borderRadius = "30px"
document.getElementById("lesson").style.color = "#5107fd"
document.getElementById("lesson").style.backgroundColor = "yellow"
document.getElementById("lesson").style.width = "90px"
document.getElementById("lesson").style.height = "70px"
document.getElementById("lesson").style.borderRadius = "30px"
document.getElementById("buttonContainer").style.display = "flex"
document.getElementById("buttonContainer").style.flexDirection = "column"
document.getElementById("buttonContainer").style.alignItems = "center"
document.getElementById("buttonContainer").style.gap = "20px"
document.getElementById("buttonContainer").style.marginBottom = "20px"

      
    // JAVASCRIPT DOM MANIPULATION 
     function showText(){
        let newSub1=document.getElementById("subject1");
        newSub1.textContent="Arts";
        let newSub2=document.getElementById("subject2");
        newSub2.textContent="Geography";
        let newSub3=document.getElementById("subject3");
        newSub3.textContent="History";
     }


     // CREATE A NEW BUTTON
     function createButton(){
        let newButton=document.createElement("button");
        newButton.textContent="New Button";
        newButton.onclick=createButton;
        newButton.id.value="btn";
        document.getElementById("buttonContainer").appendChild(newButton)+"\n";
     }


     // CHECK PASSWORD
     function checkPassword(){
      let password=document.getElementById("text").value;
      if (password !=="Alvan"){
         alert("Wrong password");
      }else{
         alert("Correct password welcome");
      }
     }
      
     
     // HIDE TEXT 
     function hide(){
      document.getElementById("mainTitle").style.display="none";
      document.getElementById("btn").style.display="none";
     }