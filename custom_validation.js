let password = "123";

try {

    if (password.length < 6) {

        throw new Error("Password must contain at least 6 characters.");

    }

    console.log("Password Accepted");

} catch (error) {

    console.log(error.message);
}