'use strict'

const TopButtons = document.getElementById("TopSelections");
const TheList = document.getElementById("TheList");
const Addbtn = document.getElementById("AddListbtn");



Addbtn.addEventListener("click", function(){

const Addform = document.createElement("div");
Addform.id = "AddTodo";
Addform.innerHTML = `
    <div id="InputDetails">
        <label>Input Details</label>
        <textarea id="TheDetails" placeholder="Walk My Dog"></textarea>
    </div>
        <button id="ConfirmAdd">Add</button>
`;
    TheList.prepend(Addform);

    const Cancelbtn = document.createElement("button");
    Cancelbtn.classList.add("CancelActive");
    Cancelbtn.id = "AddListbtn";
    Cancelbtn.textContent = "Cancel";
    TopButtons.prepend(Cancelbtn);
    Addbtn.remove();

        Cancelbtn.onclick = function(){
            Cancelbtn.classList.remove("CancelActive");
            Addform.remove();
            Cancelbtn.remove();
            TopButtons.prepend(Addbtn);
        };

    const ConfirmAddbtn = document.querySelector("#ConfirmAdd");
    const DetailsAdd = document.querySelector("#TheDetails");

    ConfirmAddbtn.addEventListener("click", function(){
        if(Boolean(DetailsAdd.value) === false){
            alert("Details Cannot Be Empty")
        }
        else{
            Cancelbtn.classList.remove("CancelActive");
            
            const Objective = document.createElement("div");
            Objective.id = "Objective";
            Objective.innerHTML = `
            <i class="fa-solid fa-angle-right"></i>
            <div id="ObjectiveInnerdiv">
            <div id="DetailsInner">
            <input type="checkbox" id="CheckIfDone">
            <p id="Details"></p>
            </div>
            <button id="Removebtn">Remove</button>
            </div>
            `;

            TheList.appendChild(Objective);
            
            const Removebtn = document.querySelector("#Removebtn");
            const InputDetails = document.querySelector("#Details");
            InputDetails.textContent = DetailsAdd.value;
        
            Addform.remove();
            Cancelbtn.remove();
            TopButtons.prepend(Addbtn);
            
            Removebtn.onclick = function(){
                Objective.remove();
            };

        };
    });

});