# Validação técnica: bloqueio de apostas no iPhone (candidato 44)

Data: 23/12/2026. Pesquisa em documentação, lojas e avaliações. **Nada foi testado em um iPhone.**

## Resposta curta
- **Bloquear sites em todos os navegadores: possível**, por DNS seguro. Não depende de invenção técnica.
- **Impedir que a própria pessoa desligue: não encontrei caminho garantido** em iPhone comum de adulto. A documentação da Apple diz que o usuário liga a configuração nos Ajustes, e a trava contra desligar o DNS exige aparelho supervisionado (de empresa ou escola).
- **A lacuna encolheu.** Vários apps lançados em 2026 já anunciam bloqueio fora do Safari, e dois anunciam trava por tempo.
- **Decisão sugerida:** não fazer o protótipo ainda. Antes, testar os rivais em um iPhone. Nota de 15 para **14** (lacuna de 3 para 2).

## O que a Apple permite

| Caminho | Cobre | Limite | Serve? |
|---|---|---|---|
| Tempo de Uso (`WebContentSettings`) | Sites indicados | 50 domínios por vez [1] | Só como reforço |
| Tempo de Uso (`denyAppRemoval`) | Impede remover apps [2] | O usuário individual pode revogar a autorização do app (relato de terceiros [9]); a documentação diz que, com autorização individual, o app autorizado pode ser apagado [3] | Atrito, não trava |
| Filtro de conteúdo de rede | Todo o tráfego | Só aparelho supervisionado, gerenciado ou de menor em família do iCloud [4] | Não |
| VPN local como filtro | Todo o tráfego | A Apple diz para não usar assim [5]. App de VPN exige conta de organização; bloqueadores "de provedores aprovados" também podem usar a API [6] | Evitar |
| DNS seguro (`NEDNSSettingsManager`) | O sistema todo, sem limite de domínios conhecido | O usuário liga nos Ajustes [7] e pode desligar; VPN pode contornar [9] | **Sim, é a base** |
| Filtro de URL (iOS 26 ou superior) | WebKit e URLSession; outros só se aderirem | Exige servidor próprio e registro na Apple; pode ser desligado nos Ajustes [8] | Segunda camada |

A trava `ProhibitDisablement` do DNS só vale em aparelho supervisionado e foi descontinuada no iOS 27 [10].

Para publicar com Tempo de Uso é preciso pedir permissão à Apple. Desenvolvedores relatam de um dia a mais de um mês de espera (fóruns, por resumo de busca).

## Lista de sites
Conferi 50 endereços contra uma lista pública (HaGeZi, 735 mil domínios de apostas):
- 25 de 25 casas brasileiras `.bet.br` cobertas. A lista cobre o final `.bet.br` inteiro.
- 10 de 10 sites internacionais conhecidos cobertos.
- 0 de 15 bloqueios indevidos em bancos, gov.br, Globo, Instagram e WhatsApp.

**Limite:** escolhi sites conhecidos. Os ilegais que trocam de endereço, que são a queixa real ("não bloqueia as casas chinesas"), **não foram medidos**. Falta também conferir a licença da lista para uso comercial.

## Rivais que já ocupam o espaço
Tudo abaixo é o que o próprio app afirma na loja brasileira.

| App | Avaliações BR | O que promete |
|---|---:|---|
| Watchover (15/09/2026) | 0 | Todos os navegadores, oculta mais de 1.900 apps de apostas, trava por tempo e avisa pessoa de confiança se desligarem |
| Exclusio (14/07/2026) | 0 | 515 mil domínios, Safari, Chrome e dentro de apps, trava de 24 h a um ano, US$ 4,99 por mês |
| BloqBet (30/06/2026) | 5 | Brasileiro, DNS, rede de apoio. Admite que não bloqueia apps de apostas no iPhone |
| Aegis (14/09/2026) | 0 | Brasileiro, um filtro para todos os navegadores e apps, planos de casal e família |
| BetShield (27/02/2026) | 0 | DNS grátis. Admite que não impede desligar o DNS nem desinstalar |
| BetClear (31/10/2026) | 0 | DNS em todo o sistema. Diz que "não é uma trava impossível de abrir" |

A promessa de "não dá para desligar" do Watchover e do Exclusio é a que mais conflita com a documentação. Não sei como fazem, nem se funciona.

## O que os usuários reclamam
- **BetBlocker (grátis):** 14 das 29 avaliações escritas têm de 1 a 3 estrelas. Citam desligar a VPN no iPhone, casas chinesas que escapam, e bloqueio indevido de banco, Mercado Pago e redes sociais.
- **BetBreaker:** 3 de 10, entre elas "não bloqueou" e "fácil desinstalar".
- **FocusWall:** 2 de 10, uma delas por não bloquear o Chrome.
- GamblingBlock não devolveu avaliações no feed; Bet Free e BloqBet têm 4 e 1, nenhuma negativa.

Isso mede do que se reclama, não a parcela insatisfeita.

## Opinião
Eu não apostaria em "o bloqueador que funciona": a base técnica é acessível a todos, e a parte que as pessoas mais querem (não conseguir desligar) é a que a Apple não garante. Se sobrar ideia aqui, é **a pessoa de confiança**: familiar avisado quando a proteção cai. Mas Watchover e BloqBet já vão nessa direção.

## Teste proposto (cerca de uma hora, sem Mac e sem programar)
Em um iPhone, com Watchover, Exclusio e Bet Block, um por vez, usando só o período grátis (confirmado apenas no Exclusio) e cancelando antes da cobrança. Ficha para preencher, com preços e links: [teste-rivais-bloqueio-apostas.md](teste-rivais-bloqueio-apostas.md). **Escolher a menor trava (24 h)** e usar, se possível, um aparelho secundário.

| # | Teste | Passa se |
|---|---|---|
| 1 | Abrir 5 casas `.bet.br` no Safari, no Chrome e por link no Instagram | Nenhuma abre |
| 2 | Abrir 5 sites ilegais citados em avaliações ou notícias | No máximo 1 abre |
| 3 | Abrir banco, gov.br, Mercado Pago e Instagram | Todos funcionam |
| 4 | Tentar desligar em Ajustes (DNS, VPN, Tempo de Uso) | Leva mais de 5 minutos ou avisa alguém |
| 5 | Tentar apagar o app | Não apaga durante a trava |
| 6 | Ligar uma VPN grátis | O bloqueio continua |

**Decisão:**
- Um rival passa em 1, 3, 4 e 5: **descartar o 44**, porque o produto já existe.
- Todos falham em 1 ou 3: há espaço por qualidade, e o protótipo com DNS se justifica.
- Todos passam em 1 e 3 e falham em 4 e 5: provável limite da Apple. Só seguir pelo ângulo da pessoa de confiança.

## Limites
- Nenhum teste em aparelho; o comportamento do Chrome e do Instagram com DNS é inferido e afirmado por rivais, não medido.
- Não medi volume de busca.
- O DNS "família" do Mullvad não respondeu ao meu teste; a cobertura medida é a da lista, não a de um serviço funcionando.

## Fontes (lidas em 23/12/2026)
1. https://developer.apple.com/documentation/managedsettings/webcontentsettings/blockedbyfilter-swift.property
2. https://developer.apple.com/documentation/managedsettings/applicationsettings/denyappremoval-swift.property
3. https://developer.apple.com/documentation/familycontrols/authorizationcenter/requestauthorization(for:)
4. https://developer.apple.com/documentation/technotes/tn3134-network-extension-provider-deployment
5. https://developer.apple.com/documentation/technotes/tn3120-expected-use-cases-for-network-extension-packet-tunnel-providers
6. https://developer.apple.com/app-store/review/guidelines/ (item 5.4)
7. https://developer.apple.com/documentation/networkextension/nednssettingsmanager
8. https://developer.apple.com/documentation/networkextension/url-filters e https://developer.apple.com/documentation/networkextension/filtering-traffic-by-url
9. https://trysilex.com/block-gambling-sites-iphone/ (concorrente) e https://github.com/SamuelColacchia/freedomfrom/issues/83; a revogação do Tempo de Uso veio de resumo de busca
10. https://developer.apple.com/documentation/devicemanagement/dnssettings
- Lista: https://github.com/hagezi/dns-blocklists
- Lojas e avaliações: API de busca e feed público da Apple
