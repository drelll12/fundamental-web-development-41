// OBJECT

const user = {
  userrname: "Darel",
  email: "mhmmddarel998@gmail.com",
  password: "abc12345",
};

const user1 = {
  //...
  //...
  //...
};

const profile = new Object();
profile.fullName = "Muhammad Darel Zuhayr";
profile.address = "Depok";
profile.hobby = "Ngoding";

console.log(user);
console.log(profile);

const student = {
  greeting() {
    console.log("Hello, Student");
  },
};
student.greeting();

const userProfile = {
  firstName: "Muhammad",
  lastName: "Darel",
  password: "abc12345",
  "full-address": "...",
};

console.log(userProfile.firstName);
console.log(userProfile.lastName);
console.log(userProfile.password);
console.log(userProfile["full-address"]);

// MUTABLE VS IMMUTABLE
// IMMUTABLE
let fullName = "M Darel";
fullName[0];
("Z"); // Tidak Merubah FullName hanya merubah indx pada fullname
fullName = "Z Darel";
console.log(fullName);

// Mutable
const fruits = ["Anggur"];
fruits.push("Nanas");
console.log(fruits);

const vegetables = ["Brokoli", "Sawi"];
const newVegetables = vegetables;
newVegetables.push("KangKung");
console.log(newVegetables);
console.log(vegetables);

//Spread Operator untuk menghindari reference data type
{
  const vegetables = ["Brokoli", "Sawi"];
  const newVegetables = [...vegetables];
  newVegetables.push("Wortel");
  console.log(vegetables);
  console.log(newVegetables);

  const user = {
    username: "Darel",
  };
  const newUser = { ...user };
  newUser.password = "abcd12345";
  console.log(user);
  console.log(newUser);
}


// Destruturing Assignment

const foods=  ['Ayam Goreng', 'Nasi Uduk', 'Nasi Padang'];
const [food1, food2, food3] = foods;
console.log(food1);

{
    const studentPWd = {
        fullName : 'Immanuel',
        address: 'Bintaro',
        age: '25',
    }
    const {age,address,fullName} = studentPWd;
    console.log(fullName);
}