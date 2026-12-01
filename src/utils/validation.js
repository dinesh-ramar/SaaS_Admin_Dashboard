export const sanitizeInput = (input) => {
    if (typeof input !== 'string') return input;
    // Replace < and > to prevent basic HTML injection
    return input.replace(/[<>]/g, '');
};

export const validateSearchTerm = (term) => {
    return /^[\p{L}\p{M}\p{N}\s.,_'’-]*$/u.test(term);
};
