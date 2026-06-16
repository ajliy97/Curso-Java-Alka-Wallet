// MENSAJE EN FORMA DE POP UP
function showMessage(type, text) {
  $("#message")
    .stop(true, true)
    .html(
      `
      <div class="alert alert-${type}" role="alert">
        ${text}
      </div>
    `,
    )
    .fadeIn();

  setTimeout(function () {
    $("#message").fadeOut(function () {
      $(this).empty();
    });
  }, 2000);
}

// LOGIN
$(document).ready(function () {
  $("#login-form").submit(function (event) {
    event.preventDefault();

    let email = $("#email").val();
    let password = $("#password").val();

    if (email === "prueba@prueba.com" && password === "prueba") {
      showMessage("success", "Inicio de sesión exitoso");

      setTimeout(() => {
        window.location.href = "menu.html";
      }, 2000);
    } else {
      showMessage("danger", "Las credenciales ingresadas no coinciden");
    }
  });
});

// DEPOSITOS
$(document).ready(function () {
  let balance = Number(localStorage.getItem("balance")) || 0;

  $("#balance").text(`CLP ${balance}`);

  $("#deposit-form").submit(function (event) {
    event.preventDefault();

    let amount = Number($("#amount").val());

    if (isNaN(amount) || amount <= 0) {
      showMessage("danger", "El monto ingresado es incorrecto.");
      return;
    }

    balance += amount;

    $("#balance").text(balance);

    localStorage.setItem("balance", balance);

    let transactions =
      JSON.parse(localStorage.getItem("transactionsList")) || [];

    transactions.push({
      tipo: "Depósito",
      amount,
    });

    localStorage.setItem("transactionsList", JSON.stringify(transactions));

    showMessage(
      "success",
      `Depósito realizado correctamente. Saldo: ${balance}`,
    );

    setTimeout(() => {
      window.location.href = "menu.html";
    }, 2000);
  });
});

// ENVIAR DINERO
$(document).ready(function () {
  $("#openModalDest").click(function () {
    $("#overlay").show();
    $("#modalDestinatary").show();
  });

  $("#closeModalDest").click(function () {
    $("#overlay").hide();
    $("#modalDestinatary").hide();
  });

  function getDestinataryes() {
    return JSON.parse(localStorage.getItem("destinataryList")) || [];
  }

  function showDestinataryes(list = getDestinataryes()) {
    $("#destinataryList").empty();

    if (list.length === 0) {
      $("#destinataryList").html(`
        <li class="list-group-item text-center">
          No se encontraron destinatarios
        </li>
      `);

      $("#sendMoney").prop("disabled", true);

      return;
    }

    list.forEach(function (destinatary, index) {
      $("#destinataryList").append(`
        <li class="list-group-item">

          <input
            type="radio"
            name="selectDestinatary"
            value="${index}"
          >

          <strong>${destinatary.name}</strong>

          <br>

          <small>
            CBU: ${destinatary.cbu}<br>
            Alias: ${destinatary.alias}<br>
            Banco: ${destinatary.bank}
          </small>

        </li>
      `);
    });

    $("#sendMoney").prop("disabled", true);

    $("input[name='selectDestinatary']").change(function () {
      $("#sendMoney").prop("disabled", false);
    });
  }

  // BUSCAR
  $("#searchDest").on("input", function () {
    let search = $(this).val().toLowerCase().trim();

    let destinataryes = getDestinataryes();

    let filtered = destinataryes.filter(function (destinatary) {
      return destinatary.name.toLowerCase().includes(search);
    });

    showDestinataryes(filtered);
  });

  // AGREGAR DESTINATARIO
  $("#add-Destinatary").submit(function (event) {
    event.preventDefault();

    let name = $("#newName").val().trim();

    let cbu = $("#newCBU").val().trim();

    let alias = $("#newAlias").val().trim();

    let bank = $("#newBank").val().trim();

    if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/.test(name)) {
      showMessage("danger", "Nombre inválido");
      return;
    }

    if (!/^[0-9]{6}$/.test(cbu)) {
      showMessage("danger", "CBU inválido");
      return;
    }

    let destinataryList = getDestinataryes();

    destinataryList.push({
      name,
      cbu,
      alias,
      bank,
    });

    localStorage.setItem("destinataryList", JSON.stringify(destinataryList));

    showDestinataryes();

    $("#overlay").hide();

    $("#modalDestinatary").hide();

    $("#add-Destinatary")[0].reset();

    showMessage("success", "Destinatario Guardado");
  });

  showDestinataryes();

  // TRANSFERIR
  $("#sendMoney").click(function () {
    let selected = $("input[name='selectDestinatary']:checked").val();

    let amount = Number($("#amount").val());

    let balance = Number(localStorage.getItem("balance")) || 0;

    if (isNaN(amount) || amount <= 0) {
      showMessage("danger", "Monto inválido");
      return;
    }

    if (amount > balance) {
      showMessage("danger", "Saldo insuficiente");
      return;
    }

    let destinatary = getDestinataryes()[selected];

    balance -= amount;

    localStorage.setItem("balance", balance);

    let transactions =
      JSON.parse(localStorage.getItem("transactionsList")) || [];

    transactions.push({
      tipo: "Transferencia",
      nombre: destinatary.name,
      amount,
    });

    localStorage.setItem("transactionsList", JSON.stringify(transactions));

    $("input[name='selectDestinatary']").prop("checked", false);

    $("#amount").val("");

    $("#sendMoney").prop("disabled", true);

    showMessage("success", `Transferencia realizada. Nuevo saldo: ${balance}`);
  });

  // TRANSACCIONES
  function getTransactions() {
    return JSON.parse(localStorage.getItem("transactionsList")) || [];
  }

  function showTransactions(list = getTransactions()) {
    $("#transactionsList").empty();

    if (list.length === 0) {
      $("#transactionsList").html(`
      <li class="list-group-item text-center">
        Sin movimientos
      </li>
    `);

      return;
    }

    list.forEach(function (transaction) {
      let detalle =
        transaction.tipo === "Depósito"
          ? "Depósito realizado"
          : `Transferencia a ${transaction.nombre}`;

      $("#transactionsList").append(`
      <li class="list-group-item">

        <strong>
          ${transaction.tipo}
        </strong>

        <br>

        ${detalle}

        <br>

        $${transaction.amount}

      </li>
    `);
    });
  }

  showTransactions();
  // FILTRO DE TRANSACCIONES
  $("#filter").change(function () {
    const filtro = $(this).val();

    const filtradas = getTransactions().filter(function (transaction) {
      if (filtro === "dep") {
        return transaction.tipo === "Depósito";
      }

      if (filtro === "transf") {
        return transaction.tipo === "Transferencia";
      }

      return true;
    });

    showTransactions(filtradas);
  });

  const toggle = document.getElementById("navbar-toggle");
  const navLinks = document.getElementById("navbar-links");

  toggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open);
  });
});
