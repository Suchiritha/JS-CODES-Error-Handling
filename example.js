function login(username, password) {

    try {

        if (username === "") {

            throw new Error("Username is required.");

        }

        if (password === "") {

            throw new Error("Password is required.");

        }

        if (password.length < 6) {

            throw new Error("Password is too short.");

        }

        console.log("Login Successful");

    } catch (error) {

        console.log(error.message);

    } finally {

        console.log("Login process completed.");
    }
}

login("", "123");

login("Suchi", "");

login("Suchi", "123");

login("Suchi", "password123");