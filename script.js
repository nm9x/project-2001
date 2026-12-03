
function calculateTotal() {
    var name = document.getElementById("name").value;
    if (name == "") {
        document.getElementById("result").innerHTML = "Please enter your name first.";
        return;
    }else{
    var price = document.getElementById("package").value;
    var visitors = document.getElementById("visitors").value;
    var total = price * visitors;
    document.getElementById("result").innerHTML = "Thank you " + name + ", your total is " + total + " SAR";
}
}