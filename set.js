document.write("Hello, World!");

let a=setTimeout(function() {
    alert("This message is displayed after 2 seconds.");
}, 2000);
clearTimeout(a); //clears the timeout and the message will not be displayed

setInterval(function() {
    alert("This message is displayed every 3 seconds.");
}, 3000); 
