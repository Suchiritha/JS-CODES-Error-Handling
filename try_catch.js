try {
    console.log("Inside try block");

    console.log(x); // Error

    console.log("This line won't execute");

} catch (error) {

    console.log("Something went wrong!");

    console.log(error);
}

console.log("Program continues...");