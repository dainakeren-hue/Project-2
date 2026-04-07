/*
const Test = 12; 
console.log("\n");
console.log(typeof(Test)); 
*/


function setup_app(){
console.log("Update every " + update_interval + "minutes");
console.log("Update every " + update_interval_two + "minutes");
}
function setup_app_two(a, b){
console.log("Update every " + a + "minutes");
console.log("Update every " + b + "minutes");
}

const update_interval_two = 13; 
const update_interval = 10;

setup_app();
setup_app_two(11, 15);

