'use strict'


document.getElementById('cep')
.addEventListener('focusout', preencherCampos);

async function preencherCampos({target}){
    const infoCep = await pesquisarCep(target.value);
    
    document.getElementById('endereco').value = infoCep.address;
    document.getElementById('bairro').value = infoCep.district;
    document.getElementById('cidade').value = infoCep.city;
    document.getElementById('estado').value = infoCep.state;
}

async function pesquisarCep(cep){
    const url = `https://cdn.apicep.com/file/apicep/${cep}.json`;
    const response = await fetch(url);
    const data = await response.json();
    return data;
}


