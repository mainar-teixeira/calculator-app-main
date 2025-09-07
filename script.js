const toggle = document.getElementById('ball');

toggle.addEventListener('click', ChangeThem);

function ChangeThem() {
    const link = document.getElementById('tema');

    if (link.href.includes("them1.css")) {
        link.href = "them2.css";
    } else if (link.href.includes("them2.css")) {
        link.href = "them3.css";
    } else if (link.href.includes("them3.css")) {
        link.href = "them1.css";
    }
}

const input = document.getElementById('calc');

function nmr(value) {
    
    if (input.value == "0") {
        input.value = value;
    } else {
        input.value += value;
    }


}

function del() {
    let inp = input.value;
    let formatInp = inp.split("");
    formatInp.pop();
    input.value = formatInp.join("");
}

function resetr() {
    input.value = "";
}

function resultado() {
    try {
        input.value = eval(input.value);
    } catch  {
        input.value = "";
    }
}