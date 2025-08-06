let firstName = "Nguyen";
let lastName = "Duc Anh";
function upperFirstLetter(str: string): string {
    return str.charAt(0).toUpperCase() + str.slice(1);
}
let fullName = upperFirstLetter(firstName) + " " + upperFirstLetter(lastName);
console.log(fullName); // Nguyen Duc Anh