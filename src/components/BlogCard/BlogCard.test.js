import React from 'react'
import { render, screen } from '@testing-library/react'
import BlogCard from './BlogCard'

const defaultProps = {
  title: 'The Art of Business Logic',
  date: 'April 15, 2026',
  excerpt: 'Why we named our company after the craft of turning complex business rules into elegant software.',
  slug: 'the-art-of-business-logic',
}

describe('BlogCard', () => {
  it('renders the post title', () => {
    render(<BlogCard {...defaultProps} />)
    expect(screen.getByText('The Art of Business Logic')).toBeInTheDocument()
  })

  it('renders the post date', () => {
    render(<BlogCard {...defaultProps} />)
    expect(screen.getByText('April 15, 2026')).toBeInTheDocument()
  })

  it('renders the excerpt', () => {
    render(<BlogCard {...defaultProps} />)
    expect(screen.getByText(defaultProps.excerpt)).toBeInTheDocument()
  })

  it('links to the correct article URL', () => {
    render(<BlogCard {...defaultProps} />)
    const link = screen.getByRole('link', { name: /read more/i })
    expect(link).toHaveAttribute('href', '/blog/the-art-of-business-logic/')
  })

  it('forwards additional props to the root article element', () => {
    render(<BlogCard {...defaultProps} data-reveal="" data-delay="1" />)
    const article = screen.getByRole('article')
    expect(article).toHaveAttribute('data-reveal')
    expect(article).toHaveAttribute('data-delay', '1')
  })
})
