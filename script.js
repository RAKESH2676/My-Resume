/*students = ["rakesh","raju","ravi"]
x=document.getElementById('box')
for(i=0;i<students.length;i++)
    {
    x.innerHTML+=`<li>${students[i]}</li>`
}*/
function fun()
{
    x=parseFloat(document.getElementById('num1').value)
    y=parseFloat(document.getElementById('num2').value)
    op=document.getElementById('op').value
    if(op=='+'){
       document.getElementById('res').innerText+=x+y;
    }
    if(op=='-'){
        document.getElementById('res').innerText+=x-y;
    }
    if(op=='*')
    {
        document.getElementById('res').innerText+=x*y;
    }
}