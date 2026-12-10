console.log("NOMOR 1:");

interface Student {
  name: string;
  email: string;
}

function mergeStudents(arr1: Student[], arr2: Student[]): Student[] {
  return [
    ...new Map([...arr1, ...arr2].map((ema) => [ema.email, ema])).values(),
  ];
}

const Array1: Student[] = [
  { name: "Student 1", email: "student1@mail.com" },
  { name: "Student 2", email: "student2@mail.com" },
];

const Array2: Student[] = [
  { name: "Student 1", email: "student1@mail.com" },
  { name: "Student 3", email: "student3@mail.com" },
];

const ArrayResult: Student[] = mergeStudents(Array1, Array2);
console.log(ArrayResult);

console.log("NOMOR 2:");

function swapKeyValue(arr: Record<string, any>[]): Record<string, string>[] {
  return arr.map((objek) =>
    Object.fromEntries(
      Object.entries(objek).map(([key, value]) => [String(value), key]),
    ),
  );
}

const input = [{ name: "David", age: 20 }];
const output = swapKeyValue(input);

console.log(output);

console.log("NOMOR 3:");

function factorial(n: number): number {
  if (n <= 1) {
    return 1;
  }

  return n * factorial(n - 1);
}
console.log(factorial(5));

