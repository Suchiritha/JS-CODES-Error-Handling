try {

    console.log("Outer Try");

    try {

        console.log(x);

    } catch (error) {

        console.log("Inner Catch");

    }

} catch (error) {

    console.log("Outer Catch");

}