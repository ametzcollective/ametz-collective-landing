import React from 'react'
import { render, screen } from '@testing-library/react'
import Layout from './Layout'

jest.mock('../Nav/Nav', () => () => <nav data-testid="nav" />)
jest.mock('../Footer/Footer', () => () => <footer data-testid="footer" />)

describe('Layout', () => {
  it('renders nav, children, and footer', () => {
    render(<Layout><p>hello</p></Layout>)
    expect(screen.getByTestId('nav')).toBeInTheDocument()
    expect(screen.getByTestId('footer')).toBeInTheDocument()
    expect(screen.getByText('hello')).toBeInTheDocument()
  })
})
