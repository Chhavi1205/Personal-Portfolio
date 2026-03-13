function toggleSkills(){
    const list=document.querySelector(".skillssection");
    if(list.style.maxHeight==="0vh"){
        list.style.maxHeight = "70vh";
    }
      else{
        list.style.maxHeight="0vh";
      }
}