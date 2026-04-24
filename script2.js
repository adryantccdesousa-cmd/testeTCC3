// estado da conversa
let etapa = "inicio"

// saudação automática ao abrir
window.onload = function () {
  setTimeout(() => {
    adicionarMensagem("Olá! 👷‍♂️ Seja bem-vindo à Loja Constru'D\nDigite 'oi' para começar.", "bot")
  }, 400)
}

function responder(msg) {
  msg = msg.toLowerCase().trim()

  // COMANDO SAIR
  if (msg.includes("sair")) {
    etapa = "inicio"
    return "Atendimento encerrado 👋 Se precisar novamente, digite 'oi'."
  }

  // COMANDO MENU (funciona em qualquer etapa)
  if (msg.includes("menu")) {
    etapa = "menu"
    return "📋 Menu principal:\n1️⃣ Orçamento\n2️⃣ Catálogo\n3️⃣ Ferramentas\n4️⃣ Entrega\n5️⃣ Atendente"
  }

  // INÍCIO
  if (etapa === "inicio") {
    if (msg.includes("oi") || msg.includes("olá")) {
      etapa = "menu"
      return "Olá! 🏗️ Bem-vindo à loja de materiais de construção.\n\nComo posso ajudar?\n\n1️⃣ Orçamento de materiais\n2️⃣ Catálogo de produtos\n3️⃣ Ferramentas\n4️⃣ Entrega\n5️⃣ Falar com atendente"
    }
    return "Digite 'oi' para iniciar o atendimento 🙂"
  }

  // MENU
  if (etapa === "menu") {
    if (msg.includes("1") || msg.includes("orçamento")) {
      etapa = "orcamento_tipo"
      return "Qual tipo de material você precisa?\n- Básico\n- Estrutural\n- Acabamento"
    }

    if (msg.includes("2") || msg.includes("catálogo")) {
      etapa = "catalogo"
      return "📦 Catálogo:\n1️⃣ Básicos\n2️⃣ Elétrica\n3️⃣ Hidráulica\n4️⃣ Acabamento"
    }

    if (msg.includes("3") || msg.includes("ferramentas")) {
      etapa = "ferramentas"
      return "🛠️ Ferramentas disponíveis:\n- Furadeira\n- Serra\n- Parafusadeira\n- Kit"
    }

    if (msg.includes("4") || msg.includes("entrega")) {
      etapa = "entrega"
      return "🚚 Informe seu CEP para calcular entrega."
    }

    if (msg.includes("5") || msg.includes("atendente")) {
      etapa = "atendente"
      return "Encaminhando para um atendente 👨‍💼"
    }

    return "Escolha uma opção válida: 1, 2, 3, 4 ou 5."
  }

  // ORÇAMENTO
  if (etapa === "orcamento_tipo") {
    etapa = "orcamento_quantidade"
    return "Qual a quantidade aproximada que você precisa?"
  }

  if (etapa === "orcamento_quantidade") {
    etapa = "orcamento_resultado"
    return "Qual o nível de qualidade?\n- Econômico\n- Intermediário\n- Premium"
  }

  if (etapa === "orcamento_resultado") {
    let preco = ""

    if (msg.includes("econ")) preco = "💰 Estimativa: R$ 1.000 a R$ 3.000"
    else if (msg.includes("inter")) preco = "💰 Estimativa: R$ 3.000 a R$ 7.000"
    else if (msg.includes("prem")) preco = "💰 Estimativa: R$ 7.000+"
    else return "Escolha: econômico, intermediário ou premium."

    etapa = "final"
    return `${preco}\nDigite 'menu' para voltar ou 'sair'.`
  }

  // CATÁLOGO
  if (etapa === "catalogo") {
    etapa = "menu"

    if (msg.includes("1") || msg.includes("básico"))
      return "🧱 Básicos:\nCimento\nAreia\nBrita\nTijolo\n\nVoltando ao menu..."

    if (msg.includes("2") || msg.includes("elétrica"))
      return "💡 Elétrica:\nFios\nTomadas\nDisjuntores\n\nVoltando ao menu..."

    if (msg.includes("3") || msg.includes("hidráulica"))
      return "🚿 Hidráulica:\nTubos\nRegistros\nCaixa d'água\n\nVoltando ao menu..."

    if (msg.includes("4") || msg.includes("acabamento"))
      return "🎨 Acabamento:\nPisos\nTintas\nRevestimentos\n\nVoltando ao menu..."

    return "Categoria inválida."
  }

  // FERRAMENTAS
if (etapa === "ferramentas") {

    if (msg.includes("1") || msg.includes("furadeira")) {
      etapa = "menu"
      return "🔧 Furadeira Bosch 650W a partir de R$150\n\nVoltando ao menu..."
    }
  
    if (msg.includes("2") || msg.includes("serra")) {
      etapa = "menu"
      return "🪚 Serra Mármore 1400W a partir de R$280\n\nVoltando ao menu..."
    }
  
    if (msg.includes("3") || msg.includes("parafusadeira")) {
      etapa = "menu"
      return "🔩 Parafusadeira 12V a partir de R$180\n\nVoltando ao menu..."
    }
  
    if (msg.includes("4") || msg.includes("marreta")) {
      etapa = "menu"
      return "🔨 Marreta 2kg profissional a partir de R$65\n\nVoltando ao menu..."
    }
  
    if (msg.includes("5") || msg.includes("colher")) {
      etapa = "menu"
      return "🧱 Colher de pedreiro reforçada a partir de R$35\n\nVoltando ao menu..."
    }
  
    if (msg.includes("6") || msg.includes("nivel")) {
      etapa = "menu"
      return "📏 Nível de alumínio 60cm a partir de R$55\n\nVoltando ao menu..."
    }
  
    if (msg.includes("7") || msg.includes("betoneira")) {
      etapa = "menu"
      return "🏗️ Betoneira 400L sob consulta\n\nVoltando ao menu..."
    }
  
    if (msg.includes("8") || msg.includes("kit")) {
      etapa = "menu"
      return "🧰 Kit completo promocional!\n\nVoltando ao menu..."
    }
  
    if (msg.includes("9") || msg.includes("escada")) {
      etapa = "menu"
      return "🪜 Escada alumínio 6 degraus a partir de R$220\n\nVoltando ao menu..."
    }
  
    if (msg.includes("10") || msg.includes("carrinho")) {
      etapa = "menu"
      return "🚜 Carrinho de mão reforçado a partir de R$190\n\nVoltando ao menu..."
    }
  
    if (msg.includes("11") || msg.includes("trena")) {
      etapa = "menu"
      return "📐 Trena 5m profissional a partir de R$28\n\nVoltando ao menu..."
    }
  
    if (msg.includes("12") || msg.includes("martelo")) {
      etapa = "menu"
      return "🔨 Martelo unha profissional a partir de R$45\n\nVoltando ao menu..."
    }
  
    if (msg.includes("13") || msg.includes("alicate")) {
      etapa = "menu"
      return "🛠️ Alicate universal a partir de R$38\n\nVoltando ao menu..."
    }
  
    if (msg.includes("14") || msg.includes("pá") || msg.includes("pa")) {
      etapa = "menu"
      return "⛏️ Pá quadrada reforçada a partir de R$52\n\nVoltando ao menu..."
    }
  
    if (msg.includes("15") || msg.includes("enxada")) {
      etapa = "menu"
      return "🌱 Enxada aço carbono a partir de R$48\n\nVoltando ao menu..."
    }
  
    return "🛠️ Ferramentas disponíveis:\n\n1️⃣ Furadeira\n2️⃣ Serra Mármore\n3️⃣ Parafusadeira\n4️⃣ Marreta\n5️⃣ Colher de Pedreiro\n6️⃣ Nível\n7️⃣ Betoneira\n8️⃣ Kit Completo\n9️⃣ Escada\n🔟 Carrinho de Mão\n1️⃣1️⃣ Trena\n1️⃣2️⃣ Martelo\n1️⃣3️⃣ Alicate\n1️⃣4️⃣ Pá\n1️⃣5️⃣ Enxada\n\nDigite o número ou nome da ferramenta."
  }

  // ATENDENTE
  if (etapa === "atendente") {
    return "👨‍💼 Um atendente falará com você em breve.\nDigite 'sair' para encerrar."
  }

  // FINAL
  if (etapa === "final") {
    if (msg.includes("menu")) {
      etapa = "menu"
      return "📋 Menu principal:\n1️⃣ Orçamento\n2️⃣ Catálogo\n3️⃣ Ferramentas\n4️⃣ Entrega\n5️⃣ Atendente"
    }

    return "Digite 'menu' para voltar ou 'sair' para encerrar."
  }

  return "Não entendi 🤔"
}

// adicionar mensagem
function adicionarMensagem(texto, classe) {
  let div = document.createElement("div")
  div.className = classe
  div.innerText = texto

  document.getElementById("messages").appendChild(div)
  document.getElementById("messages").scrollTop =
    document.getElementById("messages").scrollHeight
}

// enviar
function enviar() {
  let input = document.getElementById("input")
  let msg = input.value.trim()

  if (msg === "") return

  adicionarMensagem(msg, "user")

  let resposta = responder(msg)

  setTimeout(() => {
    adicionarMensagem(resposta, "bot")
  }, 400)

  input.value = ""
}

// enter
document.getElementById("input").addEventListener("keypress", function (e) {
  if (e.key === "Enter") enviar()
})