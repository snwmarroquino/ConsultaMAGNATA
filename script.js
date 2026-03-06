

async function buscarEndereco() {
    const inputCep = document.getElementById('cep');
    const valorCep = inputCep.value.replace(/\D/g, '');

    if (valorCep.length !== 8) {
        alert("Magnata, digite um CEP válido com 8 números.");
        return;
    }

    try {
        const url = `https://viacep.com.br/ws/${valorCep}/json/`;
        const response = await fetch(url);
        const data = await response.json();

        if (data.erro) {
            alert("CEP não encontrado na base de dados.");
            return;
        }

        // Preenchimento com efeito visual
        document.getElementById('rua').innerText = data.logradouro || 'N/A';
        document.getElementById('bairro').innerText = data.bairro || 'N/A';
        document.getElementById('cidade').innerText = data.localidade;
        document.getElementById('estado').innerText = data.uf;
        document.getElementById('cep-res').innerText = data.cep;

    } catch (error) {
        console.error("Erro na consulta:", error);
        alert("Erro técnico ao buscar endereço.");
    }
}