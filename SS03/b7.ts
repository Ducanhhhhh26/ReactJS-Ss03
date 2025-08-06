let removeString = (str: string): string => {
    let result = "";
    for (let i = 0; i < str.length; i++) {
        //@ts-ignore
        if (!result.includes(str[i])) {
            result += str[i];
        }
    }
    return result;
}
console.log(removeString("aabbccdd")); // helo wrd