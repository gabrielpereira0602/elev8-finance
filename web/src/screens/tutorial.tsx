import type { ComponentChildren } from 'preact';
import { useSignalsAll } from '../store';
import { Tabbar, Top } from '../ui';

// "Como usar": the whole app in plain words a child can follow.
// Every example phrase here is covered by tutorial.test.ts, so the promise always matches the parser.

const Step = ({ n, title, children }: { n: number | string; title: string; children: ComponentChildren }) => (
  <div class="step"><i>{n}</i><div class="tut"><b>{title}</b><div class="dim">{children}</div></div></div>
);

/** An example sentence with a button that opens Lançar already filled in. Nothing is saved until "Confirmar". */
const Try = ({ text }: { text: string }) => (
  <a class="try" href={`#/lancar?t=${encodeURIComponent(text)}`}><span>“{text}”</span><small>Experimentar</small></a>
);

export function Tutorial({ back = '#/ajustes' }: { back?: string }) {
  useSignalsAll();
  return (
    <>
      <Top sub="Como usar" back={back} />
      <main class="screen">
        <div>
          <h1 class="mid" style={{ margin: '0px' }}>Como usar o elev8 finance</h1>
          <span class="dim">É um caderninho de dinheiro que faz as contas sozinho. Você conta o que entrou e o que saiu. Ele mostra quanto você ainda pode gastar.</span>
        </div>

        <section class="card">
          <h2>Comece aqui <small>só uma vez</small></h2>
          <Step n={1} title="Cadastre seus cartões">
            Vá em <b>Ajustes › Cartões e contas</b>. Escreva o nome do cartão, o dia em que a fatura fecha e o dia em que ela vence. Assim, cada compra aparece no mês certo.
          </Step>
          <Step n={2} title="Conte o dinheiro que entrou">
            Toque em <b>Lançar</b>, escolha <b>Entrou</b> e escreva quanto você recebeu.
            <Try text="Recebi 2000 salário" />
          </Step>
        </section>

        <section class="card">
          <h2>Todo dia <small>leva 5 segundos</small></h2>
          <Step n={3} title="Gastou? Conte para o app">
            Toque em <b>Lançar</b>. Escreva do jeito que você falaria para um amigo: o que foi, quanto custou e onde pagou.
            <Try text="Mercado 85 no Nubank" />
            <Try text="Pizza 60 ontem" />
          </Step>
          <Step n={4} title="Prefere falar? Use o microfone">
            Toque no <b>microfone</b> e fale: “farmácia quarenta reais”. O app escreve para você.
          </Step>
          <Step n={5} title="Confira e toque em Confirmar">
            O app mostra um rascunho. <b>Nada é salvo antes de você tocar em Confirmar.</b> Se faltar alguma coisa, ele pergunta.
          </Step>
          <Step n={6} title="Olhe o número grande no Início">
            É quanto você pode gastar <b>hoje</b> sem faltar dinheiro até o fim do mês. Gastou menos hoje? Amanhã o número sobe.
          </Step>
        </section>

        <section class="card">
          <h2>Quando precisar</h2>
          <Step n="3x" title="Comprou parcelado">
            Escreva quantas vezes. Cada parcela aparece no mês em que a fatura vence.
            <Try text="Tênis 300 em 3x no Nubank" />
          </Step>
          <Step n="↻" title="Conta que se repete todo mês">
            Aluguel, academia, streaming: na tela Lançar, ligue <b>Todo mês</b>. O app lança sozinho nos próximos meses.
          </Step>
          <Step n="🐷" title="Guardou dinheiro">
            Escolha <b>Guardei</b>. Esse dinheiro sai do que você pode gastar, mas não conta como gasto.
            <Try text="Guardei 100" />
          </Step>
          <Step n="✎" title="Errou? Dá para arrumar">
            Toque no lançamento na lista do Início. Lá você troca a categoria, copia para hoje, cancela ou apaga. Valor errado? Cancele e lance de novo. No parcelado, dá para cancelar só as próximas parcelas.
          </Step>
        </section>

        <section class="card">
          <h2>Para entender seu dinheiro</h2>
          <Step n="📊" title="Análises">
            Gráficos que mostram para onde o dinheiro foi, o que entrou e o que saiu, e o que ainda vai vencer nos próximos meses.
          </Step>
          <Step n="📚" title="Aprender">
            Lições curtinhas de livros famosos sobre dinheiro. Uma por vez, sem pressa.
          </Step>
        </section>

        <section class="card">
          <h2>Bom saber</h2>
          <Step n="📶" title="Sem internet também funciona">
            Pode lançar mesmo sem sinal. O app guarda e envia sozinho quando a internet voltar.
          </Step>
          <Step n="🙈" title="Alguém olhando sua tela?">
            Em <b>Ajustes</b>, ligue o <b>Modo discreto</b>. Os valores ficam embaçados.
          </Step>
          <Step n="📱" title="Deixe na tela do celular">
            Em <b>Ajustes › Instalar no iPhone</b> você coloca o app na tela inicial e cria o atalho da Siri.
          </Step>
        </section>

        <a class="btn" href="#/lancar">Fazer meu primeiro lançamento</a>
      </main>
      <Tabbar active="ajustes" />
    </>
  );
}
