let age = 10;

try {

    if (age < 0) {

        throw new Error("Age cannot be negative.");

    }

    if (age < 18) {

        throw new Error("You are a minor.");

    }

    console.log("Eligible");

} catch (error) {

    console.log(error.message);
}