const { addColor } = require('../public/js/code.js');

describe('addColor function', () => {

    test('sends the entered color to the API', () => {

        global.document = {
            getElementById: jest.fn((id) => {
                if (id === 'color-text') {
                    return { value: 'blue' };
                }
                return { innerHTML: '' };
            })
        };

        const mockSend = jest.fn();

        global.XMLHttpRequest = jest.fn(() => ({
            open: jest.fn(),
            setRequestHeader: jest.fn(),
            send: mockSend
        }));

        addColor();

        expect(mockSend).toHaveBeenCalledWith(
            JSON.stringify({ color: 'blue', userId: 0 })
        );
    });

});
