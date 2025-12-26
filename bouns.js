// for on all strs
// var store the first one if all equales 
// the first not equal return value
/**
 * @param {string[]} strs
 * @return {string}
 */
var longestCommonPrefix = function(strs) {
    if (!strs.length) return "";

    let prefix = "";

    for (let i = 0; i < strs[0].length; i++) {
        let char = strs[0][i];

        for (let j = 1; j < strs.length; j++) {
            if (strs[j][i] !== char) {
                return prefix;
            }
        }
        prefix += char;
    }

    return prefix;
};

console.log(longestCommonPrefix(["flower","flow","flight"]));
// let log = ["flower","flow","flight"];
// console.log(log[1].split("")[1]);


