var campoData = document.getElementById('dataHora');
if (campoData) {
    campoData.min = new Date().toISOString().slice(0, 16);
}

var form = document.getElementById('formCadastro');
if (form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        var banho = document.getElementById('banho').checked;
        var tosa = document.getElementById('tosa').checked;
        if (!banho && !tosa) {
            alert('Selecione pelo menos Banho ou Tosa!');
            return;
        }
        var servicos = [];
        if (banho) {
            servicos.push('Banho');
        }
        if (tosa) {
            servicos.push('Tosa');
        }
        var entrega = document.querySelector('input[name="entrega"]:checked');
        var resumo = document.getElementById('resumo');
        resumo.style.display = 'block';
        resumo.innerHTML = '<h4>Agendamento Confirmado!</h4>' +
            '<p><strong>Cliente:</strong> ' + document.getElementById('nome').value + '</p>' +
            '<p><strong>Pet:</strong> ' + document.getElementById('nomePet').value + ' (' + document.getElementById('raca').value + ')</p>' +
            '<p><strong>Serviços:</strong> ' + servicos.join(' + ') + '</p>' +
            '<p><strong>Entrega:</strong> ' + entrega.value + '</p>' +
            '<p><strong>Data e Hora:</strong> ' + document.getElementById('dataHora').value.replace('T', ' às ') + '</p>';
    });
}
