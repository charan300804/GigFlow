import { describe, it, expect } from 'vitest';
import gigReducer, {
    fetchGigsStart,
    fetchGigsSuccess,
    fetchMyGigsSuccess,
    createGigSuccess,
    addBidSuccess,
    hireFreelancerSuccess
} from '../gigSlice';

describe('gigSlice Reducer', () => {
    const initialState = {
        gigs: [],
        myGigs: [],
        currentGig: null,
        loading: false,
        error: null,
    };

    it('should handle fetchGigsStart', () => {
        const actual = gigReducer(initialState, fetchGigsStart());
        expect(actual.loading).toBe(true);
        expect(actual.error).toBeNull();
    });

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

    it('should update currentGig on hireFreelancerSuccess', () => {
        const stateWithGig = {
            ...initialState,
            currentGig: { _id: 'g1', title: 'Gig 1', status: 'open' }
        };
        const updatedGig = { _id: 'g1', title: 'Gig 1', status: 'assigned' };
        const actual = gigReducer(stateWithGig, hireFreelancerSuccess(updatedGig));
        expect(actual.loading).toBe(false);
        expect(actual.currentGig.status).toBe('assigned');
    });

    it('should separate state.gigs and state.myGigs on fetchMyGigsSuccess', () => {
        const marketplaceGigs = [{ _id: 'm1', title: 'Marketplace Gig' }];
        const stateWithMarketplace = {
            ...initialState,
            gigs: marketplaceGigs,
        };
        const myGigsList = [{ _id: 'my1', title: 'My Client Gig' }];
        const actual = gigReducer(stateWithMarketplace, fetchMyGigsSuccess(myGigsList));
        expect(actual.loading).toBe(false);
        expect(actual.gigs).toEqual(marketplaceGigs);
        expect(actual.myGigs).toEqual(myGigsList);
    });
});
