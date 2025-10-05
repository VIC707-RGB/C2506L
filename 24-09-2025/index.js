var trigger = document.getElementById('Ten').value;
console.log(trigger);
let isFail = true;

if (!isNaN(trigger) && trigger != "") {
    isFail = false;
} else {
    isFail = true;
}

const promise = {
    then(onFulfilled, onRejected) {
        onFulfilled(
            new Promise((onFulfilled) => {
                if (isFail == false) {
                    setTimeout(onFulfilled, 2000);
                    console.log("Success");
                }
            }),
        );
        onRejected(
            new Promise((onRejected) => {
                if (isFail == true) {
                    setTimeout(onRejected, 2000);
                    console.log("Tải thất bại!");
                }
            }),
        );
    },
};

Promise.resolve(promise); // A promise fulfilled with 42