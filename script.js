'use strict'

const TopButtons = document.getElementById("TopSelections");
const TheList = document.getElementById("TheList");
const Addbtn = document.getElementById("AddListbtn");
const Clearbtn = document.getElementById("Clearbtn");
const Finishedbtn = document.getElementById("CheckFinishedbtn");
const TheChecked = document.getElementById("TheCheckedList");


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
        if(!DetailsAdd.value.trim()){
            alert("Details Cannot Be Empty");
            return;
        }

        const Objective = document.createElement("div");
        Objective.classList.add("Objective");
        Objective.id="Objective";
        Objective.innerHTML = `
            <i class="fa-solid fa-angle-right"></i>
            <div class="ObjectiveInnerdiv">
                <div class="DetailsInner">
                    <input type="checkbox" class="CheckIfDone">
                    <p class="Details"></p>
                </div>
                <button class="Removebtn">Remove</button>
            </div>
        `;

        const Removebtn = Objective.querySelector(".Removebtn");
        const InputDetails = Objective.querySelector(".Details");
        const Checkbtn = Objective.querySelector(".CheckIfDone");

        InputDetails.textContent = DetailsAdd.value;

        TheList.appendChild(Objective);

        Addform.remove();
        Cancelbtn.remove();
        TopButtons.prepend(Addbtn);

        Checkbtn.addEventListener("change", function(){
            if(this.checked){
                setTimeout(() =>{
                    Objective.remove();
                }, 200);

                const Finished = document.createElement("div");
                Finished.id="Finished";
                Finished.innerHTML = `
                    <div class="FinishedInnerdiv">
                        <i class="fa-regular fa-circle-check"></i>
                        <p class="DetailsFinished"></p>
                    </div>
                `;

                TheChecked.prepend(Finished);
                const DetailsFinished = Finished.querySelector(".DetailsFinished");
                DetailsFinished.textContent = DetailsAdd.value;
            }
            else{
                TheChecked.remove();
            }
        });

        Removebtn.onclick = function(){
            Objective.remove();
        };
    });

});

Clearbtn.onclick = function(){
    if(confirm("Are you sure?")===true){  
        TheList.innerHTML = ``;
    };
}

Finishedbtn.onclick = function(){
    TheList.classList.add("hide");

    Finished.classList.add("FinishedShow");

    Finishedbtn.remove();
    const Returnbtn = document.createElement("button");
    Returnbtn.id = "Returnbtn";
    Returnbtn.textContent = "Return";
    TopButtons.insertAdjacentElement('afterbegin', Returnbtn);

    Returnbtn.onclick = function(){
        Finished.classList.remove("FinishedShow");
        Finished.classList.remove("FinishedShow");
    };

};