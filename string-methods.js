//METHODS : code siap pakai, befungsi untuk manipulasi data

//STRING METHODS
// Slice(startIndex, endIndex)
const description = 'Lorem ipsum dolor amet';
console.log(description.slice(0, 5)); // 'lorem
console.log(description.slice(3, 6)); // 'em 
console.log(description.slice(8, 4)); // output nya kosong karena startIndex tidak bole lebih dari endIndex
console.log(description.slice(0, 1000));

// Substring
// .substring(startIndex, endIndex)
const title = 'belajar Pemrogaman';
console.log(title.substring(0, 5)); // slice index ke-0 sampai index ke-4
console.log(title.substring(5,0)); // direverse . substring(0, 5)
console.log(title.substring(1000, 0));

// replace
// .replace(findText, newText)

const desc = 'Belajar pemrogaman Javascript dan Javascript';
console.log(desc.replace('Javascript', 'Typescript'));

//ToUpperCase & ToLowerCase
// . ToUpperCase -> Mengkonversi menjadi huruf besar
// . ToLowerCase -> Mengkonversi menjadi huruf kecil
const alphabets = 'abcDEF';
console.log(alphabets.toUpperCase());
console.log(alphabets.toLowerCase());

// .IndexOf -> Mencari index suatu data
// .LastIndexOf -> Mencari index suatu data

const characters = 'Purwadhika Digital School';
console.log(characters.indexOf('a'));
console.log(characters.lastIndexOf('a'));

// Search
// .search(findText) -> Mencari suatu karakter, outputnya berupa boolean
const Description = 'Belajar Web Development';
console.log(Description.search('W'));
console.log(Description.search('e'));

