let localStrVal = localStorage.getItem("users")

let itemList = []

if(localStrVal){
    itemList = JSON.parse(localStrVal)
}

function calculation(color){

    let productname = document.getElementById('pn').value

    let amount = document.getElementById('a').value

    if(productname === '' || amount === ''){

        alert('Please Enter Product Name And Amount')

        return
    }

    amount = Number(amount)

    itemList.push({
        productname,
        amount,
        color
    })

    table()

    document.getElementById('pn').value = ''

    document.getElementById('a').value = ''
}

table()

function table(){

    document.getElementById('tbody').innerHTML = ''

    for(let i = 0; i < itemList.length; i++){

        let items = itemList[i]

        let del

        if(items.color === 'green'){
            del = 'del1'
        }else{
            del = 'del2'
        }

        document.getElementById('tbody').innerHTML += `
        
            <tr>

                <td>${i + 1}</td>

                <td>${items.productname}</td>

                <td class="${items.color}">
                    ${items.amount}
                </td>

                <td>

                    <button 
                        class="${items.color}"
                        onclick="${del}(${i})"
                    >
                        Delete
                    </button>

                </td>

            </tr>
        
        `
    }

    totals()
}

function del1(index){

    itemList.splice(index,1)

    table()
}

function del2(index){

    itemList.splice(index,1)

    table()
}

function totals(){

    let te = 0

    let ti = 0

    for(let i = 0; i < itemList.length; i++){

        if(itemList[i].color === 'green'){

            ti += itemList[i].amount

        }else{

            te += itemList[i].amount
        }
    }

    document.getElementById('te').innerText = te

    document.getElementById('ti').innerText = ti

    let result = ti - te

    if(result >= 0){

        document.getElementById('tp').innerText = result

        document.getElementById('tl').innerText = 0

    }else{

        document.getElementById('tp').innerText = 0

        document.getElementById('tl').innerText = Math.abs(result)
    }

    localStorage.setItem(
        "users",
        JSON.stringify(itemList)
    )
}
