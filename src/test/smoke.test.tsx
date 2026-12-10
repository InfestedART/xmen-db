// delete this file when real test are written

import { describe, it, expect } from "vitest";
import { render, screen } from '@testing-library/react'

describe('test setup', () => {
  it('renders the simplest component', () => {
    render(<div>hello world</div>);
    expect(screen.getByText('hello world')).toBeInTheDocument();
  }
)})