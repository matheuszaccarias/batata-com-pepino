//Validação formulário currículo

$("#formCurriculo").validate({
    debug: true,
    rules: {
        txtemail2: {
            required: true,
            email: true,
        },
        txtnome2: {
         rangelength: [4, 100], //entre 2 e 100 caracteres 
         required: true,

        },
        txtidade2: {
            min: 18,
            max: 65,
            required: true,    
        },
        txtel: {
            min: 10,
            max: 11,
            required: true,
        },
        txtcpf: {
            rangelength: [11, 30],
            required: true,
        },
        txtinteresse: {
            minlength: 7,
            maxlength: 30,
            required: true,
        },
        txtexperiencia: {
            rangelength: [30,150],
            required: true,
        },
        txtpsw : {
            required: true,
            minlength: 8,
            maxlength: 65,
        },
        txtpsw2 : {
            required: true,
            equalTo: "#txtpsw"
        }
  
    },
    messages: {
        txtemail2: {
            required: "E-mail requerido",
            email: "Formato inválido de email",
        },
        txtnome2: {
            required: "Nome requerido",
            minlength: jQuery.validator.format("Exigido 2 caracteres no mínimo."),
            maxlength: jQuery.validator.format("Permitido 100 caracteres no máximo."),
        },
        txtidade2: {
            required: "Idade requerida",
            min : "Valor mínimo: 18",
            max : "Valor máximo: 100",
        },
        txtel: {
            required: "Telefone requerido",
            minlength: jQuery.validator.format("Exigido ao menos 1 caractere."),
            maxlength: jQuery.validator.format("Permitido no máximo 15 caracteres."),
        }, 
        txtcpf: {
            required: "CPF requerido",
            minlength: jQuery.validator.format("Exigido ao menos 11 caracteres."),
            maxlength: jQuery.validator.format("Permitido no máximo 30 caracteres."),
        },
          txtinteresse: {
            required: "Área de interesse requerida",
            minlength: jQuery.validator.format("Exigido ao menos 7 caracteres."),
            maxlength: jQuery.validator.format("Permitido no máximo 30 caracteres."),
        },
         txtinteresse: {
            required: "Área de interesse requerida",
            minlength: jQuery.validator.format("Exigido ao menos 7 caracteres."),
            maxlength: jQuery.validator.format("Permitido no máximo 30 caracteres."),
        },
         txtexperiencia: {
            required: "Experiência de trabalho requerida",
            minlength: jQuery.validator.format("Exigido ao menos 30 caracteres."),
            maxlength: jQuery.validator.format("Permitido no máximo 150 caracteres."),
        },
        txtpsw: {
            required: "Senha requerida",
            minlength: jQuery.validator.format("Exigido ao menos 8 caracteres."),
            maxlength: jQuery.validator.format("Permitido no máximo 65 caracteres."),
        },
    }
});

function MostrarSenha() {
  var senha = document.getElementById("txtpsw");
  if (senha.type === "password") {
    senha.type = "text";
  } else {
    senha.type = "password";
  }
};

function MostrarSenha2() {
  var senha2 = document.getElementById("txtpsw2");
  if (senha2.type === "password") {
    senha2.type = "text";
  } else {
    senha2.type = "password";
  }
};

function confirmarSenha () {
  var senha1 = document.getElementById("txtpsw").value;
  var senha2 = document.getElementById("txtpsw2").value;
  if(senha1 == senha2){
    document.getElementById('Mostrar').innerHTML = "Senhas corretas";
  } else {
    document.getElementById('Mostrar').innerHTML = "Senhas não são iguais";
    alert("Por favor, selecionar as senhas corretas!");
  } return;
  
};