# Etapa 1: lista de temas de reclamação (proposta, aguardando aprovação)

Análise independente, 16/12/2026. Feita sem ler `docs/status.md` nem os outros relatórios.

## O que foi lido

| Tema | Brasil: lidas / total de 1 a 3★ | EUA: lidas / total de 1 a 3★ |
|---|---|---|
| Calorias | 150 / 862 | 40 / 1.472 |
| Treino | 130 / 321 | 30 / 392 |
| Orçamento | 160 / 883 | 40 / 697 |
| Motoristas | 78 / 78 | 60 / 466 |
| Habilitação | 130 / 412 | 40 / 511 |
| **Total** | **648 / 2.556** | **210 / 3.538** |

- Sorteio reprodutível (ordem por hash do id), com cota parecida por app para o app maior não dominar.
- Textos longos foram cortados em 420 caracteres (Brasil) e 300 (EUA).
- Depois, uma busca por palavras nas 2.556 brasileiras procurou menções a público ou situação. Serviu só para descobrir temas, não para contar.
- "Repetido" e "isolado" abaixo são impressão de leitura, não contagem. A contagem é a Etapa 2.

## Como a lista funciona

Cada avaliação recebe duas marcações independentes:
- **Reclamação:** até dois temas, o principal primeiro.
- **Público ou situação:** nenhum, um ou mais. Só quando o texto diz, nunca por dedução.

## Reclamações comuns a todos os temas

| Código | Tema | Definição |
|---|---|---|
| `cobranca_surpresa` | Cobrança diferente da esperada | Anual cobrado à vista quando a pessoa entendeu mensal ou parcelado; promoção não aplicada; renovação inesperada |
| `teste_cobrado` | Teste grátis que cobrou | Cobrança durante ou logo no início do teste |
| `cancelar_reembolso` | Não consegue cancelar ou ser reembolsado | Inclui o prazo de 7 dias do CDC citado pelo usuário |
| `pagou_sem_acesso` | Pagou e não teve acesso | Plano não liberado, ou perdido ao trocar de aparelho ou sistema |
| `nada_sem_pagar` | Não dá para usar nem testar sem pagar | Inclui descobrir que é pago só depois do cadastro |
| `preco_alto` | Preço alto ou reajuste | Inclui preço em dólar convertido |
| `gratis_virou_pago` | Função grátis virou paga | Retirada de algo que já existia |
| `anuncios` | Anúncios | Excesso, anúncio impróprio, anúncio para assinante |
| `suporte` | Suporte não responde | |
| `dados_perdidos` | Histórico ou dados perdidos | Inclui não conseguir exportar |
| `bug` | Bug, travamento ou login | Separado para poder ser descartado: a spec não se interessa por bug pontual |
| `atualizacao_piorou` | Atualização piorou o app | Redesenho, mais toques, IA empurrada |
| `cadastro_invasivo` | Cadastro longo ou invasivo | Questionário enorme, CPF, dados demais |
| `relogio_saude` | Não integra com relógio, Saúde ou outros apps | |
| `forma_pagamento` | Falta forma de pagamento | Pix, boleto, parcelamento |
| `idioma` | Idioma ou versão brasileira inferior | Tradução ruim, função que só existe em inglês |
| `dificil_usar` | Confuso ou difícil de usar | |
| `falta_funcao` | Falta outra função | Com o pedido anotado em texto |
| `sem_queixa` | Sem queixa aproveitável | Elogio, texto vago ou sem sentido |

## Reclamações específicas

| Código | Tema | Definição |
|---|---|---|
| `cal_numero_errado` | Calorias: número errado | Foto, IA ou base com valores errados |
| `cal_alimento_ausente` | Calorias: alimento não encontrado | Código de barras, comida brasileira, medida caseira |
| `cal_registro_trabalhoso` | Calorias: registrar dá trabalho | Repetir refeição, muitos toques |
| `cal_meta_rigida` | Calorias: meta ou rotina não ajustável | Plano do nutricionista, ganho de peso, jejum, número de refeições |
| `tre_exercicio_ausente` | Treino: exercício ou aparelho ausente | Inclui cardio, alongamento e substitutos |
| `tre_plano_ruim` | Treino: plano genérico ou incoerente | Igual para todos, ignora equipamento ou descanso |
| `tre_durante` | Treino: falha durante o treino | Descanso sem aviso, séries e tempo errados |
| `orc_banco` | Orçamento: conexão com o banco | Falha, atraso ou banco não coberto |
| `orc_conta_errada` | Orçamento: total ou categoria errada | Duplicidade, erro da IA |
| `orc_parcela_fatura` | Orçamento: parcelas e fatura | Compra parcelada lançada inteira, fatura divergente |
| `orc_sem_manual` | Orçamento: falta lançamento manual ou futuro | Salário previsto, contas a vencer |
| `mot_leitura_errada` | Motoristas: cálculo errado da corrida | Ignora a distância até o passageiro, lê pela metade |
| `mot_nao_aparece` | Motoristas: aviso não aparece ou atrasa | |
| `mot_app_ausente` | Motoristas: app de corrida não coberto | inDrive, 99, outros |
| `mot_km_nao_registrado` | Motoristas: quilometragem não registrada | Aparece nos EUA |
| `hab_gabarito_errado` | Habilitação: resposta errada ou desatualizada | |
| `hab_diferente_prova` | Habilitação: diferente da prova real | Inclui diferença entre estados |
| `hab_sem_revisao` | Habilitação: não mostra o que errou | |

## Públicos e situações mal atendidos

| Código | Público ou situação | Sinal na leitura | Exemplo (resumido) |
|---|---|---|---|
| `paga_mes_a_mes` | Orçamento apertado: quer pagar por mês e não cabe o anual à vista | Repetido, vários apps | Befit, Yazio, Monju: esperava parcela e veio o total |
| `sem_cartao` | Quer pagar com Pix ou não usa cartão | Poucos casos, em 4 apps | Gym WP: "Não trabalho com cartão" |
| `trocou_celular` | Trocou de aparelho, sobretudo de Android para iPhone | Repetido | Gym WP, Cal AI e Befit: perdeu plano ou conta |
| `assinante_antigo` | Cliente de anos que se sente abandonado | Repetido | Mobills, Organizze, MyFitnessPal |
| `plano_proprio` | Já tem dieta ou meta definida e só quer registrar | Repetido, poucos casos | Yazio: dieta do nutricionista não pode ser ajustada |
| `outro_objetivo` | Quer ganhar peso ou fazer jejum | Poucos casos | Lose It!: "Não funciona para ganhar peso" |
| `come_brasileiro` | Come comida caseira brasileira | Poucos casos | Foodvisor: pratos que "nem comemos no Brasil" |
| `so_portugues` | Não usa o app em inglês | Poucos casos | MyFitnessPal: foto só funcionava com o app em inglês |
| `iniciante_limitacao` | Iniciante, com limitação física ou lesão | Isolado | Foodvisor: limitação física e treino mandando pular |
| `mulher` | Mulher que se sente fora do padrão do app | Isolado | Gym WP: "Focado em homens"; nos EUA, MacroFactor e ciclo menstrual |
| `equipamento_limitado` | Treina em casa ou em academia com outros aparelhos | Repetido, poucos casos | Befit: pediu treino em casa sem equipamento |
| `musculacao_cardio` | Faz musculação e cardio e quer tudo junto | Repetido no Befit | Esteira, bike e escada sem registro |
| `receio_banco` | Não quer ligar o banco nem dar o CPF | Repetido no Pierre | Desistiu no cadastro |
| `parcelado_cartao` | Compra parcelado e vive pela fatura | Repetido | Organizze: compra em 10 vezes aparece toda no mês da compra |
| `planeja_futuro` | Planeja o mês com contas e salário que ainda vão cair | Poucos casos | Organizze: perdeu isso ao conectar o banco |
| `casal_familia` | Casal ou família com contas em comum | Poucos casos | Organizze: três pessoas, não quer três contas |
| `conta_pj` | Usa conta PJ ou mistura pessoal e empresa | Isolado | Pierre: "sem conta PJ" |
| `vale_banco_fora` | Usa vale-refeição ou banco fora da cobertura | Banco repetido, vale isolado | Pierre, Mobills, Organizze |
| `menor_idade` | Menor de idade | Isolado | Pierre: tem 17 anos |
| `motorista_outro_app` | Motorista que trabalha em app não coberto | Poucos casos | Corridex: só trabalha com inDrive |
| `motorista_iphone` | Motorista que usa iPhone | Repetido | Corridex, Corrida Lucrativa: aviso não aparece |
| `prova_proxima` | Prova marcada para os próximos dias | Repetido | Detran.SP: app fora do ar na semana da prova |
| `leitura_dificil` | Precisa de letra maior ou de áudio | Poucos casos | Detran.SP, Corridex; pedido de ouvir a apostila |
