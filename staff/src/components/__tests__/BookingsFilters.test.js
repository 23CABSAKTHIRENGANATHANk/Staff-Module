import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import BookingsFilters from '../BookingsFilters';

describe('BookingsFilters', () => {
  test('updates filters and clears', async () => {
    const setFilters = jest.fn();
    const filters = { search: '', status: 'all', type: 'all' };

    render(<BookingsFilters filters={filters} setFilters={setFilters} />);

    const search = screen.getByRole('textbox', { name: /search/i });
    await userEvent.type(search, 'Robert');
    expect(setFilters).toHaveBeenCalled();

    const status = screen.getByRole('combobox', { name: /status/i });
    await userEvent.selectOptions(status, 'in-transit');
    expect(setFilters).toHaveBeenCalled();

    const clear = screen.getByRole('button', { name: /clear/i });
    await userEvent.click(clear);
    expect(setFilters).toHaveBeenCalledWith({ search: '', status: 'all', type: 'all' });
  });
});
