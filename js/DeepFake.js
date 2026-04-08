$(document).ready(function() {
    // quando clicar no botão "Gerar Usuário Aleatório".
    $('#btn-gerar').on('click', function() {
        $.ajax({
            url: 'https://randomuser.me/api/',//Link do Site
            dataType: 'json',
            success: function(dados) {
                // A API retorna um objeto 'results', pegamos a primeira posição [0]
                const usuario = dados.results[0];

                //Atualiza a foto
                $('#foto').attr('src', usuario.picture.large);

                //Nome Completo
                const nomeCompleto = `${usuario.name.first} ${usuario.name.last}`;
                $('#nome').val(nomeCompleto);

                // Aniversário
                const dataIso = new Date(usuario.dob.date);
                const dataFormatada = dataIso.toLocaleDateString('pt-BR');
                $('#aniversario').val(dataFormatada);

                // Endereço
                const enderecoCompleto =`${usuario.location.street.name},${usuario.location.street.number},${usuario.location.city}`;
                $('#endereco').val(enderecoCompleto);

                //Telefone
                $('#telefone').val(usuario.phone);

                //Senha
                $('#senha').val(usuario.login.password);
            },
            error: function() {
                alert('Erro ao se conectar com o Deep Fake. Verifique sua conexão.');
            }
        });
    });
});