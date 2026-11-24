import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    gigs: [],
    myGigs: [],
    currentGig: null,
    loading: false,
    error: null,
};

const gigSlice = createSlice({
    name: 'gigs',
    initialState,
    reducers: {
        fetchGigsStart: (state) => {
            state.loading = true;
            state.error = null;
        },
        fetchGigsSuccess: (state, action) => {
            state.loading = false;
            state.gigs = action.payload;
        },
        fetchGigsFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
        fetchGigStart: (state) => {
            state.loading = true;
            state.error = null;
        },
        fetchGigSuccess: (state, action) => {
            state.loading = false;
            state.currentGig = action.payload;
        },
        fetchGigFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
        createGigStart: (state) => {
            state.loading = true;
            state.error = null;
        },
        createGigSuccess: (state, action) => {
            state.loading = false;
            state.gigs.unshift(action.payload); // Add new gig to the beginning
            if (state.myGigs) {
                state.myGigs.unshift(action.payload);
            }
        },
        createGigFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
        addBidStart: (state) => {
            state.loading = true;
            state.error = null;
        },
        addBidSuccess: (state, action) => {
            state.loading = false;
            // Assuming the API returns the updated gig or the new bid. 
            // If it returns the new bid, we might need to append it to currentGig.bids
            if (state.currentGig) {
                if (!state.currentGig.bids) state.currentGig.bids = [];
                state.currentGig.bids.push(action.payload);
            }
        },
        addBidFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
        fetchMyGigsStart: (state) => {
            state.loading = true;
            state.error = null;
        },
        fetchMyGigsSuccess: (state, action) => {
            state.loading = false;
            state.myGigs = action.payload;
        },
        fetchMyGigsFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
        hireFreelancerStart: (state) => {
            state.loading = true;
            state.error = null;
        },
        hireFreelancerSuccess: (state, action) => {
            state.loading = false;
            // Update the current gig to show it's assigned
            state.currentGig = action.payload;
        },
        hireFreelancerFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
    },
});

export const {
    fetchGigsStart,
    fetchGigsSuccess,
    fetchGigsFailure,
    fetchGigStart,
    fetchGigSuccess,
    fetchGigFailure,
    createGigStart,
    createGigSuccess,
    createGigFailure,
    addBidStart,
    addBidSuccess,
    addBidFailure,
    fetchMyGigsStart,
    fetchMyGigsSuccess,
    fetchMyGigsFailure,
    hireFreelancerStart,
    hireFreelancerSuccess,
    hireFreelancerFailure
} = gigSlice.actions;

export default gigSlice.reducer;
