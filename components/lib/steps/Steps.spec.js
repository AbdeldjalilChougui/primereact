import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import { PrimeReactProvider } from '../api/Api';
import Tailwind from '../passthrough/tailwind';
import { Steps } from './Steps';

const model = [
    { label: 'Personal', icon: 'pi pi-user' },
    { label: 'Seat', icon: 'pi pi-ticket' },
    { label: 'Payment', icon: 'pi pi-wallet', disabled: true }
];

describe('Steps', () => {
    test('renders with the Tailwind preset when unstyled', () => {
        const { getByText } = render(
            <PrimeReactProvider value={{ unstyled: true, pt: Tailwind }}>
                <Steps model={model} activeIndex={1} />
            </PrimeReactProvider>
        );

        expect(getByText('Seat')).toHaveClass('font-bold');
        expect(getByText('Personal')).toHaveClass('font-normal');
        expect(getByText('Personal')).not.toHaveClass('font-bold');
        expect(getByText('2')).toHaveClass('bg-blue-500');
        expect(getByText('1')).not.toHaveClass('bg-blue-500');
    });

    test('passes parent and context to the step sections', () => {
        const label = jest.fn(() => ({ className: 'custom-label' }));
        const { getByText } = render(<Steps model={model} activeIndex={0} pt={{ label, step: { className: 'custom-step' }, action: { className: 'custom-action' }, icon: { className: 'custom-icon' } }} />);

        expect(getByText('Payment')).toHaveClass('p-steps-title', 'custom-label');
        expect(getByText('1')).toHaveClass('p-steps-number', 'custom-step');
        expect(getByText('Seat').closest('a')).toHaveClass('custom-action');
        expect(getByText('Seat').previousSibling).toHaveClass('custom-icon');

        for (const [options] of label.mock.calls) {
            expect(options.parent.state.activeIndex).toBe(0);
        }

        const contexts = label.mock.calls.map(([options]) => options.context);

        expect(contexts).toContainEqual({ index: 0, count: 3, first: true, last: false, active: true, disabled: undefined });
        expect(contexts).toContainEqual({ index: 2, count: 3, first: false, last: true, active: false, disabled: true });
    });

    test('applies the passthrough of a single item', () => {
        const items = [{ label: 'One', pt: { label: { className: 'item-label' } } }, { label: 'Two' }];
        const { getByText } = render(<Steps model={items} />);

        expect(getByText('One')).toHaveClass('item-label');
        expect(getByText('Two')).not.toHaveClass('item-label');
    });
});
