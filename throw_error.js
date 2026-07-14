let age = 15;

try {

    if (age < 18) {

        throw "You are not eligible to vote.";

    }

    console.log("Welcome!");

} catch (error) {

    console.log(error);
}