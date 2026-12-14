# Equalizer

Sistema web de precificação para pequenos negócios: cadastre materiais (à mão ou importando a nota fiscal), calcule o preço de venda com margem de lucro e consulte o histórico de cálculos.

🔗 **Site:** https://equalizer-precificacao.netlify.app/

## Sobre o projeto

A primeira versão foi gerada com apoio de IA (Bolt). Depois disso, estou estudando o código e fazendo as mudanças por conta própria, com um commit para cada alteração.

## Funcionalidades

- Cadastro de materiais, produtos e insumos, com unidade de medida, categoria e fornecedor
- Cálculo do preço de venda com margem de lucro
- Histórico de cálculos e painel com resumo
- Importação de itens a partir do XML de uma nota fiscal (NF-e e NFC-e)
- Aviso quando a mesma nota fiscal é importada duas vezes
- Itens repetidos não duplicam: o custo do material existente é atualizado

## Como importar uma nota fiscal

1. Abra a aba **Materiais** e clique em **Importar XML**
2. Escolha o arquivo `.xml` da nota
3. Revise os itens na janela que abrir (dá para editar nome, valor e unidade, e desmarcar o que não quiser)
4. Clique em **Importar** para adicionar todos os itens de uma vez

Se o material já existir (mesmo código e mesmo fornecedor), o app atualiza o custo em vez de criar outro item. O arquivo é lido no próprio navegador e não é enviado para nenhum servidor.

## O que eu já fiz

- Corrigi o cálculo da margem: ela agora é sobre o preço de venda (preço = custo ÷ (1 − margem)), e não um markup sobre o custo
- Adicionei validação nos campos (quantidade e margem)
- Removi o login e a integração com o Supabase: o sistema funciona sem cadastro e sem serviço externo
- Removi o sistema de planos e as dependências que não eram mais usadas
- Criei a importação de itens por XML de nota fiscal, com tela de revisão, e corrigi o bug ao editar o valor
- Evitei itens duplicados na importação e criei o aviso de nota já importada

## Em andamento

- [ ] Leitura do QR Code do cupom fiscal pela câmera
- [ ] Importação a partir de PDF (DANFE)
- [ ] Revisar o histórico e o painel
- [ ] Refazer o visual

## Tecnologias

React · TypeScript · Vite · Tailwind CSS

## Como rodar

```bash
npm install
npm run dev
```

## Observação

Os dados (materiais e cálculos) ficam salvos no navegador, via `localStorage`. Isso significa que não são compartilhados entre aparelhos e que limpar os dados do navegador apaga o histórico.
