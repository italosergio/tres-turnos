import { useEffect, useState } from 'react'
import { TURNOS, INCLUSO, ESTACOES, PERGUNTAS } from './data/turnos.js'

const WA = '5598970012213'
const wa = (txt) => `https://wa.me/${WA}?text=${encodeURIComponent(txt)}`
const PREPARO = ['Roupa de banho por baixo da roupa', 'Toalha e troca seca', 'Protetor solar e chapéu', 'Chinelo ou sandália firme', 'Garrafa de água', 'Saco estanque para o celular']

function Selo() {
  return (
    <svg className="selo" viewBox="0 0 120 120" aria-hidden="true">
      <defs><path id="circ" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" /></defs>
      <circle cx="60" cy="60" r="57" className="selo-anel" />
      <circle cx="60" cy="60" r="36" className="selo-anel fino" />
      <text className="selo-txt"><textPath href="#circ">TRÊS TURNOS · LENÇÓIS MARANHENSES · BARREIRINHAS ·</textPath></text>
      <path d="M34 74 Q47 60 60 70 T86 68" className="selo-onda" />
      <circle cx="60" cy="50" r="7" className="selo-sol" />
    </svg>
  )
}

export default function App() {
  const [turno, setTurno] = useState(TURNOS[0])
  const [pergunta, setPergunta] = useState(0)
  const [marcados, setMarcados] = useState([])
  const [form, setForm] = useState({ nome: '', data: '', pessoas: 2, obs: '' })
  const [erro, setErro] = useState('')
  const [lightbox, setLightbox] = useState(null)

  useEffect(() => {
    const fn = (e) => { if (e.key === 'Escape') setLightbox(null) }
    window.addEventListener('keydown', fn)
    return () => window.removeEventListener('keydown', fn)
  }, [])

  const enviar = (e) => {
    e.preventDefault()
    if (!form.nome.trim()) return setErro('Diga seu nome para montarmos a reserva.')
    if (!form.data) return setErro('Escolha a data pretendida.')
    setErro('')
    const data = new Date(form.data + 'T12:00').toLocaleDateString('pt-BR')
    const txt = `Olá! Sou ${form.nome.trim()}. Quero o turno ${turno.nome} (${turno.hora}) no dia ${data}, para ${form.pessoas} ${form.pessoas > 1 ? 'pessoas' : 'pessoa'}.${form.obs.trim() ? ' Obs.: ' + form.obs.trim() : ''} Pode me passar o valor e a disponibilidade?`
    window.open(wa(txt), '_blank')
  }

  return (
    <div className="folha">
      <header className="cabeca">
        <a className="marca" href="#inicio">Três&nbsp;Turnos</a>
        <nav>
          <a href="#turnos">Os turnos</a><a href="#incluso">Incluso</a><a href="#preparo">Preparo</a>
          <a href="#estacoes">Estações</a><a href="#perguntas">Perguntas</a>
        </nav>
        <a className="btn pequeno" href="#reserva">Reservar</a>
      </header>

      <main id="inicio">
        <section className="capa">
          <p className="sobrelinha">Guia de campo · Parque Nacional dos Lençóis Maranhenses</p>
          <h1>Três Turnos</h1>
          <p className="conceito">O mesmo parque, três luzes: amanhecer, meio-dia e entardecer.</p>
          <div className="regua"><span>✦</span></div>
          <figure className="prancha" onClick={() => setLightbox(TURNOS[0])}>
            <img src="/images/amanhecer.webp" alt="Gravura de dunas e lagoa ao amanhecer, com buriti em primeiro plano" />
            <figcaption>{TURNOS[0].legenda} <em>Toque para ampliar.</em></figcaption>
          </figure>
          <div className="capa-acoes">
            <a className="btn destaque" href="#turnos">Ver os três turnos</a>
            <a className="btn" href={wa('Olá! Quero saber mais sobre os passeios da Três Turnos.')} target="_blank" rel="noreferrer">Falar no WhatsApp</a>
          </div>
          <p className="miudo">Saídas de Barreirinhas · grupos pequenos · valor sob consulta</p>
        </section>

        <section id="turnos" className="secao">
          <h2><span className="num">§ 1</span> Os três turnos</h2>
          <p className="intro">Escolha pela luz que você quer ver. Cada turno é um passeio completo, com busca na hospedagem e guia local do início ao fim.</p>
          <div className="abas" role="tablist" aria-label="Turnos do dia">
            {TURNOS.map((t) => (
              <button key={t.id} role="tab" aria-selected={turno.id === t.id}
                className={'aba' + (turno.id === t.id ? ' ativa' : '')} onClick={() => setTurno(t)}>
                <span className="romano">{t.romano}</span>{t.nome}<small>{t.hora}</small>
              </button>
            ))}
          </div>
          <article className="turno" key={turno.id}>
            <figure className="prancha" onClick={() => setLightbox(turno)}>
              <img src={turno.img} alt={'Gravura do turno ' + turno.nome} />
              <figcaption>{turno.legenda}</figcaption>
            </figure>
            <div className="turno-txt">
              <h3>Turno {turno.romano} — {turno.nome}</h3>
              <p>{turno.resumo}</p>
              <table className="roteiro"><tbody>
                {turno.roteiro.map(([h, d]) => <tr key={h}><th>{h}</th><td>{d}</td></tr>)}
              </tbody></table>
              <p className="ficha"><span>Duração: {turno.duracao}</span><span>Esforço: {turno.esforco}</span><span>Valor: sob consulta</span></p>
              <p className="nota"><em>Nota de campo —</em> {turno.nota}</p>
              <a className="btn destaque" href="#reserva">Quero o turno {turno.nome.toLowerCase()}</a>
            </div>
          </article>
        </section>

        <section id="incluso" className="secao">
          <h2><span className="num">§ 2</span> Como funciona</h2>
          <ol className="passos">
            <li><strong>Você escolhe o turno</strong> e manda a data pelo formulário ou direto no WhatsApp.</li>
            <li><strong>Confirmamos valor e disponibilidade</strong> na conversa, sem compromisso.</li>
            <li><strong>Buscamos você na hospedagem</strong> no horário do turno e devolvemos no mesmo lugar.</li>
          </ol>
          <h3 className="sub">Quadro do que está incluso</h3>
          <table className="quadro"><tbody>
            {INCLUSO.map(([a, b]) => <tr key={a}><th>{a}</th><td>{b}</td></tr>)}
          </tbody></table>
          <p className="miudo">Não incluso: refeições (salvo o café simples do amanhecer), taxas eventuais do parque e gastos pessoais. Tudo é dito antes da confirmação — sem surpresa no caminho.</p>
        </section>

        <section id="preparo" className="secao duas">
          <figure className="prancha" onClick={() => setLightbox({ img: '/images/especimes.webp', legenda: 'Fig. 4 — Prancha de espécimes: buriti, guará e peixes do mangue.' })}>
            <img src="/images/especimes.webp" alt="Gravura de espécimes: buriti, guará e peixes" />
            <figcaption>Fig. 4 — Espécimes do caminho: buriti (<em>Mauritia flexuosa</em>), guará (<em>Eudocimus ruber</em>) e peixes do mangue.</figcaption>
          </figure>
          <div>
            <h2><span className="num">§ 3</span> Segurança e preparo</h2>
            <p>Guia local credenciado em todos os turnos, coletes no rio, lanternas na descida do entardecer e ritmo ajustado ao grupo — ninguém fica para trás na areia. Avise antes sobre mobilidade reduzida, gestação ou qualquer condição de saúde: adaptamos o roteiro ou indicamos o turno mais leve.</p>
            <h3 className="sub">Lista de preparo — marque ao arrumar a mochila</h3>
            <ul className="check">
              {PREPARO.map((item) => (
                <li key={item}>
                  <label>
                    <input type="checkbox" checked={marcados.includes(item)}
                      onChange={() => setMarcados(marcados.includes(item) ? marcados.filter((m) => m !== item) : [...marcados, item])} />
                    <span className={marcados.includes(item) ? 'feito' : ''}>{item}</span>
                  </label>
                </li>
              ))}
            </ul>
            <p className="miudo">{marcados.length} de {PREPARO.length} itens prontos{marcados.length === PREPARO.length ? ' — mochila fechada, pode vir.' : '.'}</p>
          </div>
        </section>

        <section id="estacoes" className="secao">
          <h2><span className="num">§ 4</span> As estações do parque</h2>
          <p className="intro">As lagoas são de chuva: enchem no primeiro semestre e baixam no segundo. O parque é bonito o ano inteiro — o que muda é o turno que mais brilha.</p>
          <table className="quadro"><tbody>
            {ESTACOES.map(([m, n, d]) => <tr key={m}><th>{m}<small>{n}</small></th><td>{d}</td></tr>)}
          </tbody></table>
        </section>

        <section id="perguntas" className="secao">
          <h2><span className="num">§ 5</span> Perguntas frequentes</h2>
          {PERGUNTAS.map(([q, a], i) => (
            <div className="pergunta" key={q}>
              <button aria-expanded={pergunta === i} onClick={() => setPergunta(pergunta === i ? -1 : i)}>
                <span>{i + 1}. {q}</span><span aria-hidden="true">{pergunta === i ? '—' : '+'}</span>
              </button>
              {pergunta === i && <p>{a}</p>}
            </div>
          ))}
        </section>

        <section id="reserva" className="secao reserva">
          <div className="reserva-cabeca"><Selo /><div>
            <h2><span className="num">§ 6</span> Ficha de reserva</h2>
            <p>Preencha e enviamos a ficha montada para o nosso WhatsApp <strong>(98) 97001-2213</strong>. Valor sob consulta, confirmado na conversa.</p>
          </div></div>
          <form onSubmit={enviar} noValidate>
            <label>Seu nome<input value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} placeholder="Como podemos te chamar?" /></label>
            <label>Data pretendida<input type="date" value={form.data} onChange={(e) => setForm({ ...form, data: e.target.value })} /></label>
            <fieldset><legend>Turno</legend>
              <div className="abas mini">
                {TURNOS.map((t) => (
                  <button type="button" key={t.id} className={'aba' + (turno.id === t.id ? ' ativa' : '')} onClick={() => setTurno(t)}>
                    <span className="romano">{t.romano}</span>{t.nome}
                  </button>
                ))}
              </div>
            </fieldset>
            <div className="pessoas">
              <span>Pessoas</span>
              <button type="button" aria-label="Menos uma pessoa" onClick={() => setForm({ ...form, pessoas: Math.max(1, form.pessoas - 1) })}>−</button>
              <strong>{form.pessoas}</strong>
              <button type="button" aria-label="Mais uma pessoa" onClick={() => setForm({ ...form, pessoas: Math.min(20, form.pessoas + 1) })}>+</button>
            </div>
            <label>Observações (opcional)<textarea rows="3" value={form.obs} onChange={(e) => setForm({ ...form, obs: e.target.value })} placeholder="Idades das crianças, hospedagem, pedidos especiais…" /></label>
            {erro && <p className="erro" role="alert">{erro}</p>}
            <button className="btn destaque grande" type="submit">Enviar ficha pelo WhatsApp</button>
            <p className="miudo">Resumo: turno {turno.nome} ({turno.hora}) · {form.pessoas} {form.pessoas > 1 ? 'pessoas' : 'pessoa'} · valor sob consulta.</p>
          </form>
        </section>
      </main>

      <footer>
        <Selo />
        <p><strong>Três Turnos</strong> — passeios guiados a partir de Barreirinhas, Lençóis Maranhenses.</p>
        <p>WhatsApp <a href={wa('Olá! Quero saber mais sobre os passeios da Três Turnos.')} target="_blank" rel="noreferrer">(98) 97001-2213</a> · valor sob consulta</p>
        <p className="miudo">Pranchas desenhadas para esta edição. Conceito fictício de portfólio.</p>
      </footer>

      <a className="bolinha" href={wa('Olá! Quero saber mais sobre os passeios da Três Turnos.')} target="_blank" rel="noreferrer" aria-label="Conversar no WhatsApp">
        <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3Zm0 23.6a10.6 10.6 0 0 1-5.4-1.5l-.4-.2-4 .9 1-3.9-.3-.4A10.6 10.6 0 1 1 16 26.6Zm5.8-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2l-1 1.2c-.2.2-.4.2-.7.1a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.8a.7.7 0 0 0 0-.7l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.1 1.3 3.3c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4Z" /></svg>
      </a>

      {lightbox && (
        <div className="lightbox" onClick={() => setLightbox(null)} role="dialog" aria-label="Gravura ampliada">
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={lightbox.img} alt="Gravura ampliada" />
            <figcaption>{lightbox.legenda}</figcaption>
            <button className="btn pequeno" onClick={() => setLightbox(null)}>Fechar ✕</button>
          </figure>
        </div>
      )}
    </div>
  )
}
