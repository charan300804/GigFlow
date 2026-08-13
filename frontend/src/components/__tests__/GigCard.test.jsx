import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import GigCard from '../GigCard';

describe('GigCard Component', () => {
    const mockGig = {
        _id: 'gig123',
        title: 'React Dashboard UI',
        description: 'Build a modern dashboard UI using TailwindCSS and React',
        budget: 750,
        ownerId: {
            name: 'Alice Client'
        }
    };

    it('renders gig details correctly', () => {
        render(
            <MemoryRouter>
                <GigCard gig={mockGig} />
            </MemoryRouter>
        );

        expect(screen.getByText('React Dashboard UI')).toBeInTheDocument();
        expect(screen.getByText(/Build a modern dashboard UI/i)).toBeInTheDocument();
        expect(screen.getByText('$750')).toBeInTheDocument();
        expect(screen.getByText('Alice Client')).toBeInTheDocument();
    });
});
