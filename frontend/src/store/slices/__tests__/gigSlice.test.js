import { describe, it, expect } from 'vitest';
import gigReducer, {
    fetchGigsStart,
    fetchGigsSuccess,
    createGigSuccess,
    addBidSuccess,
    hireFreelancerSuccess
} from '../gigSlice';

describe('gigSlice Reducer', () => {
    const initialState = {
        gigs: [],
        currentGig: null,
        loading: false,
        error: null,
    };

    it('should handle fetchGigsSuccess', () => {
        const gigsList = [
            { _id: 'g1', title: 'Gig 1', budget: 500 },
            { _id: 'g2', title: 'Gig 2', budget: 1000 }
        ];
        const actual = gigReducer(initialState, fetchGigsSuccess(gigsList));
        expect(actual.loading).toBe(false);
        expect(actual.gigs).toHaveLength(2);
    });

    it('should prepend new gig on createGigSuccess', () => {
        const existingState = { ...initialState, gigs: [{ _id: 'old', title: 'Old Gig' }] };
        const newGig = { _id: 'new', title: 'New Gig' };
        const actual = gigReducer(existingState, createGigSuccess(newGig));
        expect(actual.gigs[0]).toEqual(newGig);
        expect(actual.gigs).toHaveLength(2);
    });

    it('should append bid to currentGig on addBidSuccess', () => {
        const stateWithGig = {
            ...initialState,
            currentGig: { _id: 'g1', title: 'Gig 1', bids: [] }
        };
        const newBid = { _id: 'b1', price: 200, message: 'I can do this' };
        const actual = gigReducer(stateWithGig, addBidSuccess(newBid));
        expect(actual.currentGig.bids).toContainEqual(newBid);
    });
});
