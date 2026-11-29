import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import Projetos from '../../pages/Projetos'
import Servicos from '../../pages/Servicos'
import Contato from '../../pages/Contato'
import Header from '../../components/Header'

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

// TESTES DA GALERIA DE PROJETOS
describe('Página de Projetos', () => {
  it('deve exibir todos os projetos inicialmente', () => {
    render(<Projetos />)

    expect(screen.getByText('Visual exclusivo & acabamento')).toBeInTheDocument()
    expect(screen.getByText('Conjunto esportivo & fitment')).toBeInTheDocument()
    expect(screen.getByText('Resposta ao volante & acerto')).toBeInTheDocument()
  })

  it('deve filtrar os projetos pela categoria Rodas', async () => {
    const user = userEvent.setup()
    render(<Projetos />)

    await user.click(screen.getByRole('tab', { name: 'Rodas' }))

    expect(screen.getByText('Conjunto esportivo & fitment')).toBeInTheDocument()
    expect(screen.queryByText('Visual exclusivo & acabamento')).not.toBeInTheDocument()
  })
})

// TESTES DAS PERGUNTAS FREQUENTES
describe('Página de Serviços', () => {
  it('deve exibir a primeira pergunta aberta inicialmente', () => {
    render(<Servicos />)

    expect(
      screen.getByText(/Preciso agendar antes de levar o carro/i)
    ).toBeInTheDocument()
  })

  it('deve abrir outra pergunta ao clicar nela', async () => {
    const user = userEvent.setup()
    render(<Servicos />)

    const pergunta = screen.getByRole('button', {
      name: /Quanto tempo demora um detalhamento completo/i,
    })

    await user.click(pergunta)

    expect(pergunta).toHaveAttribute('aria-expanded', 'true')
  })
})

// TESTES DO FORMULÁRIO
describe('Página de Contato', () => {
  it('deve exibir os campos do formulário', () => {
    render(<Contato />)

    expect(screen.getByPlaceholderText('Como podemos te chamar?')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('voce@email.com')).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/Descreva o que você gostaria/i)).toBeInTheDocument()
  })

  it('deve exibir mensagem de sucesso após envio', async () => {
    const user = userEvent.setup()

    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
      })
    )

    render(<Contato />)

    await user.type(
      screen.getByPlaceholderText('Como podemos te chamar?'),
      'Camila'
    )

    await user.type(
      screen.getByPlaceholderText('voce@email.com'),
      'camila@email.com'
    )

    await user.selectOptions(
      screen.getByRole('combobox', { name: /Serviço desejado/i }),
      'detalhamento'
    )

    await user.type(
      screen.getByPlaceholderText(/Descreva o que você gostaria/i),
      'Gostaria de solicitar um orçamento.'
    )

    await user.click(
      screen.getByRole('button', { name: 'Enviar mensagem' })
    )

    expect(await screen.findByText(/Mensagem enviada!/i)).toBeInTheDocument()
    expect(fetch).toHaveBeenCalledTimes(1)
  })

  it('deve exibir mensagem de erro quando o envio falhar', async () => {
    const user = userEvent.setup()

    vi.stubGlobal(
      'fetch',
      vi.fn().mockRejectedValue(new Error('Falha de conexão'))
    )

    render(<Contato />)

    await user.type(
      screen.getByPlaceholderText('Como podemos te chamar?'),
      'Camila'
    )

    await user.type(
      screen.getByPlaceholderText('voce@email.com'),
      'camila@email.com'
    )

    await user.selectOptions(
      screen.getByRole('combobox', { name: /Serviço desejado/i }),
      'detalhamento'
    )

    await user.type(
      screen.getByPlaceholderText(/Descreva o que você gostaria/i),
      'Preciso de um orçamento.'
    )

    await user.click(
      screen.getByRole('button', { name: 'Enviar mensagem' })
    )

    expect(
      await screen.findByText(/Não foi possível enviar agora/i)
    ).toBeInTheDocument()
  })
})

// TESTE DA NAVEGAÇÃO
describe('Navegação do site', () => {
  it('deve apresentar os links das cinco páginas', () => {
    render(<Header />)

    expect(screen.getByRole('link', { name: 'Início' })).toHaveAttribute('href', '/')
    expect(screen.getByRole('link', { name: 'Projetos' })).toHaveAttribute('href', '/projetos')
    expect(screen.getByRole('link', { name: 'Serviços' })).toHaveAttribute('href', '/servicos')
    expect(screen.getByRole('link', { name: 'Sobre' })).toHaveAttribute('href', '/sobre')
    expect(screen.getByRole('link', { name: 'Contato' })).toHaveAttribute('href', '/contato')
  })
})
