async function GetPosts() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");

    if (!res.ok) throw new Error("Fetch Failed");
    const data = await res.json();

    console.log(data);
  } catch (error) {
    console.log(error);
  }
}

GetPosts();

const carts = ["Kaos", "Celana", "Sepatu"];

function DeleteItem() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (carts.length === 0)
        return reject("Cannot delete data. Carts already empty!");

      carts.pop();
      return resolve("Delete Item Success");
    }, 2000);
  });
}

function GetItem() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (carts.length > 0) return resolve(carts);

      return reject("Carts already Empty!");
    }, 1000);
  });
}
