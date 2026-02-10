let input = document.getElementById("nameinput");
let output = document.getElementById("showName");
// this is check input data
let saveName = localStorage.getItem("username");

// chek krenga ki data hai to
if (saveName) {



    output.innerText = savedName;
    input.value = savedName;
}
// uresa actions perfomr krenga
input.addEventListener("input", function () {
    let name = input.Value;
// this is save name input me jo likhe vo
localStorage.setitem("username",  name);
output.innerText= name;
});

