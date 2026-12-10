
const carts = ['Kaos', 'Celana', 'Sepatu'];

function DeleteItem() {
    return new Promise((resolve, reject) => {
       setTimeout(() => {
        if(carts.length === 0) return reject('Cannot delete data. Carts already empty!');

        carts.pop();
        return resolve('Delete Item Success');
       }, 2000);
    })
}
function GetItem(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if(carts.length > 0 ) return resolve(carts);

            return reject('Carts Already Empty!');
        }, 1000);
    })
}

DeleteItem()
.then((res) => {
    console.log('.then');
    console.log('res');

    return GetItem();
})
.then((res) => {
    console.log('.then GetItem');
    console.log(res);
})
.catch((err) => {
    console.log('.catch');
    console.log(err);
})

// 1. Riset tentang function 'fetch'
// 2. Gunakan fetch untuk call ke URL API berikut: https://jsonplaceholder.typ1code.com/posts