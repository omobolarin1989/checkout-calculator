const myButton = document.querySelector('button');
myButton.addEventListener('click', calculateTotal)

function calculateTotal(){

    let price1 = parseFloat(document.getElementById('price1').value) || 0;
    let price2 = parseFloat(document.getElementById('price2').value) || 0;
    let grandTotal = document.getElementById('grand-total');

    let totalAmount = price1 + price2;

    
    grandTotal.innerText = `The total of the items: #${totalAmount}`


}
