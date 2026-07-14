let marks = -10;

try {

    if (marks < 0) {

        throw new Error("Marks cannot be negative.");

    }

    console.log("Valid Marks");

} catch (error) {

    console.log(error.message);
}