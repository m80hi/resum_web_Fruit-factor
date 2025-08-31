let btn = document.getElementById("btn");
let resultTable = document.getElementById("t-body");
let sumEle = document.getElementById("sum");
let sum = 0;
btn.onclick=function(){
    let customerEle = document.getElementById("customer");
    let productName =document.getElementById("productName");
    let productPrice =document.getElementById("productPrice");
    let productQTY =document.getElementById("productQTY");

    if(customerEle.value==""){
        alert("لطفا نام مشتری را وارد کنید");
        return;
    }
    if(productName.value==""){
        alert("لطفا نام محصول  را وارد کنید");
        return;
    }
    if(productPrice.value==""){
        alert("لطفا فی محصول  را وارد کنید");
        return;
    }
    if(productQTY.value==""){
        alert("لطفا تعداد را وارد کنید");
        return;
    }

    let currenSum = (productQTY.value*productPrice.value);
    sum += currenSum;

   let newRecord = "<tr>";
    newRecord +="<td>"+productName.value+"</td>";
    newRecord +="<td>"+productPrice.value+"</td>";
    newRecord +="<td>"+productQTY.value+"</td>";
    newRecord +="<td>"+currenSum+"</td>";
    newRecord +="</tr>";

    resultTable.innerHTML +=newRecord; 
    customerEle.readonly="readonly";
    customerEle.disabled="disabled";
   
    sumEle.innerText ="مجموع قابل پرداخت : " + sum;

    customerEle.value ="";
    productName.value ="";
    productPrice.value ="";
    productQTY.value ="";
}

let printBtn = document.getElementById("printBtn");

printBtn.onclick=function(){
    window.print();
}

















































// let body = document.getElementById("my-body");
// let imgEle = document.createElement("img");
// imgEle.src="picture.jpg";

// body.appendChild(imgEle);




// let header = [];

// for(let i=0; i<=5; i++){
//     header[i] = document.getElementsByTagName("h"+i);
// }

// console.log(header);


// let h1, h2, h3, h4, h5, h6;


//      h1 = document.getElementsByTagName("h1");
//      h2 = document.getElementsByTagName("h2");
//      h3 = document.getElementsByTagName("h3");
//      h4 = document.getElementsByTagName("h4");
//      h5 = document.getElementsByTagName("h5");
//      h6 = document.getElementsByTagName("h6");

//      let header=[h1[0],h2[0],h3[0],h4[0],h5[0],h6[0]];

//      for(let i=0; i<=5; i++){
//         console.log(header[i].innerHTML);
//      }







// let headings = [];
// let h1 = document.getElementsByTagName("h1");
// let h2 = document.getElementsByTagName("h2");

// headings[0] = h1[0];
// headings[1] = h2[0];

// console.log(headings[0].innerHTML);
// console.log(headings[1].innerHTML);











// // find tag body
// let body = document.getElementById("my-body");

// // creat element h1 whit newEle
// let newEle = document.createElement("h1");
// let textEle = document.createTextNode("this is text from js");
// newEle.appendChild(textEle);

// // create element a and attribute href
// // create element

// let aEle = document.createElement("a");
// let textAEle=document.createTextNode(" click here");

// let hrefAtt=document.createAttribute("href");
// hrefAtt.value="https://holosen.net";
// aEle.setAttributeNode(hrefAtt);

// aEle.appendChild(textAEle);
// body.appendChild(aEle)


// // append to newEle aEle
// newEle.appendChild(aEle)


// // append to body newEle
//  body.appendChild(newEle);

// // tag a alone
//  let aEle1 = document.createElement("a");
//  let textAEle1 = document.createTextNode("click here 2");
//  aEle1.appendChild(textAEle1);

//  let hrefAtt1 = document.createAttribute("href");
//  hrefAtt1.value = "https://holosen.net";
//  aEle1.setAttributeNode(hrefAtt1);

//  body.appendChild(aEle1);










// let miveh =[28500,9850,15400,18700,26250,42500,32500,29800];

// let codeMiveh = prompt("enter the code miveh");

// let kiloMiveh = prompt("enter the kilo");

// let hazineh = miveh[codeMiveh] * kiloMiveh;

// document.write("hazineh nahayi shoma haste : " + hazineh);0

